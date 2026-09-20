<?php

namespace App\Http\Controllers;

use App\Models\CourseProgress;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class CourseController extends Controller
{
    public function index(Request $request): Response
    {
        $courses = $this->courses();
        $selectedCourse = $this->selectedCourse($request, $courses);
        $courseId = $this->courseId($selectedCourse['key']);
        $progress = CourseProgress::query()
            ->where('user_id', $request->user()->id)
            ->where('course_id', $courseId)
            ->get()
            ->keyBy('lesson_id');

        $lessons = $this->lessons($selectedCourse)
            ->map(function (array $lesson) use ($progress) {
                $lessonProgress = $progress->get($lesson['id']);

                return [
                    'id' => $lesson['id'],
                    'title' => $lesson['title'],
                    'chapter_title' => $lesson['chapter_title'],
                    'video_url' => route('course.video', [
                        'lesson' => $lesson['id'],
                        'course' => $lesson['course_key'],
                    ]),
                    'progress' => [
                        'position_seconds' => (int) ($lessonProgress?->position_seconds ?? 0),
                        'completed' => (bool) ($lessonProgress?->completed ?? false),
                    ],
                ];
            })
            ->values()
            ->all();

        return Inertia::render('Course/Show', [
            'course' => [
                'id' => $courseId,
                'key' => $selectedCourse['key'],
                'title' => $selectedCourse['title'],
                'courses' => $courses->map(fn (array $course) => [
                    'key' => $course['key'],
                    'title' => $course['title'],
                ])->values()->all(),
                'completion_threshold_seconds' => (int) config('course.completion_threshold_seconds', 5),
                'save_interval_seconds' => max(5, (int) config('course.save_interval_seconds', 10)),
                'lessons' => $lessons,
            ],
        ]);
    }

    public function video(Request $request, int $lesson)
    {
        $selectedCourse = $this->selectedCourse($request, $this->courses());
        $lessonConfig = $this->findLesson($lesson, $selectedCourse);

        abort_unless($lessonConfig, 404);

        $file = $lessonConfig['file'];
        abort_unless($this->isSafeLessonFile($file), 404);

        $relativePath = $this->videoRoot().'/'.$file;
        abort_unless(Storage::disk('local')->exists($relativePath), 404);

        if ((bool) config('course.local_direct_serve', false)) {
            return response()->file(Storage::disk('local')->path($relativePath), [
                'Content-Type' => Storage::disk('local')->mimeType($relativePath) ?: 'application/octet-stream',
                'Content-Disposition' => 'inline; filename="'.addslashes(basename($file)).'"',
                'Cache-Control' => 'private, no-store',
            ]);
        }

        $internalPrefix = rtrim((string) config('course.internal_uri_prefix', '/_protected_course_videos/'), '/').'/';

        return response('', 200, [
            'X-Accel-Redirect' => $internalPrefix.$this->encodeInternalPath($file),
            'Content-Type' => Storage::disk('local')->mimeType($relativePath) ?: 'application/octet-stream',
            'Content-Disposition' => 'inline; filename="'.addslashes(basename($file)).'"',
            'Cache-Control' => 'private, no-store',
        ]);
    }

    public function storeProgress(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'course_key' => ['sometimes', 'string'],
            'lesson_id' => ['required', 'integer', 'min:1'],
            'position_seconds' => ['required', 'numeric', 'min:0', 'max:864000'],
            'completed' => ['sometimes', 'boolean'],
        ]);

        $courses = $this->courses();
        $selectedCourse = isset($validated['course_key'])
            ? $this->courseByKey((string) $validated['course_key'], $courses)
            : $this->selectedCourse($request, $courses);
        $lesson = $selectedCourse ? $this->findLesson((int) $validated['lesson_id'], $selectedCourse) : null;

        if (! $lesson) {
            throw ValidationException::withMessages([
                'lesson_id' => 'La lezione selezionata non esiste.',
            ]);
        }

        $progress = CourseProgress::query()->firstOrNew([
            'user_id' => $request->user()->id,
            'course_id' => $this->courseId($selectedCourse['key']),
            'lesson_id' => (int) $validated['lesson_id'],
        ]);

        $progress->position_seconds = (int) floor((float) $validated['position_seconds']);
        $progress->completed = $progress->completed || (bool) ($validated['completed'] ?? false);
        $progress->save();

        return response()->json([
            'progress' => [
                'lesson_id' => $progress->lesson_id,
                'position_seconds' => $progress->position_seconds,
                'completed' => $progress->completed,
            ],
        ]);
    }

    private function courseId(string $courseKey = 'default'): string
    {
        return (string) config('course.id', 'course-001').':'.$courseKey;
    }

    private function courses()
    {
        if (collect(config('course.lessons', []))->isNotEmpty()) {
            return $this->defaultCourseCollection();
        }

        $root = $this->videoRoot();
        $directories = collect(Storage::disk('local')->directories($root))
            ->map(fn (string $path) => Str::after($path, $root.'/'))
            ->map(fn (string $path) => $this->normalizeLessonFile($path))
            ->filter(fn (string $path) => $path !== '' && $this->isSafeCoursePath($path))
            ->sort(fn (string $first, string $second) => strnatcasecmp($first, $second))
            ->values();

        if ($directories->isEmpty()) {
            return $this->defaultCourseCollection();
        }

        return $directories->map(fn (string $path) => [
            'key' => sha1($path),
            'title' => $path,
            'path' => $path,
        ])->values();
    }

    private function defaultCourseCollection()
    {
        return collect([[
            'key' => 'default',
            'title' => (string) config('course.title', 'Corso privato'),
            'path' => '',
        ]]);
    }

    private function selectedCourse(Request $request, $courses): array
    {
        $requestedKey = (string) $request->query('course', '');

        return $this->courseByKey($requestedKey, $courses) ?? $courses->first();
    }

    private function courseByKey(string $key, $courses): ?array
    {
        if ($key === '') {
            return null;
        }

        return $courses->firstWhere('key', $key);
    }

    private function lessons(array $course)
    {
        $configuredLessons = collect(config('course.lessons', []))
            ->filter(fn ($lesson) => is_array($lesson))
            ->map(fn (array $lesson) => [
                'id' => (int) ($lesson['id'] ?? 0),
                'title' => (string) ($lesson['title'] ?? 'Lezione'),
                'chapter_title' => (string) ($lesson['chapter_title'] ?? 'Lezioni'),
                'course_key' => $course['key'],
                'file' => $this->normalizeLessonFile((string) ($lesson['file'] ?? '')),
            ])
            ->filter(fn (array $lesson) => $lesson['id'] > 0 && $this->isSafeLessonFile($lesson['file']))
            ->values();

        if ($configuredLessons->isNotEmpty() || ! (bool) config('course.auto_discover_lessons', true)) {
            return $configuredLessons;
        }

        $scanRoot = $this->videoRoot().($course['path'] !== '' ? '/'.$course['path'] : '');

        return collect(Storage::disk('local')->allFiles($scanRoot))
            ->map(fn (string $path) => Str::after($path, $this->videoRoot().'/'))
            ->map(fn (string $path) => $this->normalizeLessonFile($path))
            ->filter(fn (string $path) => $this->isSafeLessonFile($path))
            ->sort(fn (string $first, string $second) => strnatcasecmp($first, $second))
            ->values()
            ->map(function (string $file, int $index) use ($course) {
                $lessonLabels = $this->lessonLabelsFromPath($file, $course);

                return [
                    'id' => $index + 1,
                    'title' => $lessonLabels['title'],
                    'chapter_title' => $lessonLabels['chapter_title'],
                    'course_key' => $course['key'],
                    'file' => $file,
                ];
            });
    }

    private function findLesson(int $lessonId, array $course): ?array
    {
        return $this->lessons($course)->firstWhere('id', $lessonId);
    }

    private function isSafeLessonFile(string $file): bool
    {
        $extension = strtolower(pathinfo($file, PATHINFO_EXTENSION));
        $allowedExtensions = collect(config('course.video_extensions', []))
            ->map(fn (string $extension) => strtolower(ltrim($extension, '.')))
            ->all();

        return $file !== ''
            && $file === $this->normalizeLessonFile($file)
            && ! str_starts_with($file, '/')
            && ! str_contains($file, '..')
            && ! str_contains($file, '\\')
            && ! str_contains($file, '//')
            && in_array($extension, $allowedExtensions, true);
    }

    private function isSafeCoursePath(string $path): bool
    {
        return $path !== ''
            && $path === $this->normalizeLessonFile($path)
            && ! str_starts_with($path, '/')
            && ! str_contains($path, '..')
            && ! str_contains($path, '\\')
            && ! str_contains($path, '//');
    }

    private function videoRoot(): string
    {
        return trim((string) config('course.storage_path', 'course-videos'), '/');
    }

    private function normalizeLessonFile(string $file): string
    {
        return trim(str_replace('\\', '/', $file), '/');
    }

    private function encodeInternalPath(string $file): string
    {
        return collect(explode('/', $file))
            ->map(fn (string $segment) => rawurlencode($segment))
            ->implode('/');
    }

    private function lessonLabelsFromPath(string $file, array $course): array
    {
        if ($course['path'] !== '' && str_starts_with($file, $course['path'].'/')) {
            $file = Str::after($file, $course['path'].'/');
        }

        $withoutExtension = preg_replace('/\.[^.]+$/', '', $file) ?: $file;
        $parts = collect(explode('/', $withoutExtension))
            ->map(fn (string $part) => trim($part))
            ->filter()
            ->values();

        return [
            'chapter_title' => $parts->count() > 1
                ? $parts->slice(0, -1)->implode(' / ')
                : 'Lezioni',
            'title' => $parts->last() ?: 'Lezione',
        ];
    }
}
