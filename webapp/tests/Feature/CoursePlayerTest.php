<?php

namespace Tests\Feature;

use App\Models\CourseProgress;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class CoursePlayerTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        config()->set('course.id', 'test-course');
        config()->set('course.title', 'Corso test');
        config()->set('course.storage_path', 'course-videos');
        config()->set('course.internal_uri_prefix', '/_protected_course_videos/');
        config()->set('course.lessons', [
            [
                'id' => 1,
                'title' => 'Introduzione',
                'file' => 'lezione-01.mp4',
            ],
            [
                'id' => 2,
                'title' => 'Seconda lezione',
                'file' => 'lezione-02.mp4',
            ],
        ]);
    }

    public function test_authenticated_user_can_open_course_page(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get('/course')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Course/Show')
                ->where('course.id', 'test-course:default')
                ->where('course.key', 'default')
                ->where('course.title', 'Corso test')
                ->has('course.courses', 1)
                ->has('course.lessons', 2)
                ->where('course.lessons.0.chapter_title', 'Lezioni')
            );
    }

    public function test_guest_is_redirected_to_login_for_course_page(): void
    {
        $this->get('/course')->assertRedirect('/login');
    }

    public function test_progress_can_be_saved_and_retrieved(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->postJson('/course/progress', [
                'course_key' => 'default',
                'lesson_id' => 1,
                'position_seconds' => 194.8,
                'completed' => false,
            ])
            ->assertOk()
            ->assertJsonPath('progress.lesson_id', 1)
            ->assertJsonPath('progress.position_seconds', 194)
            ->assertJsonPath('progress.completed', false);

        $this->assertDatabaseHas('course_progress', [
            'user_id' => $user->id,
            'course_id' => 'test-course:default',
            'lesson_id' => 1,
            'position_seconds' => 194,
            'completed' => false,
        ]);

        $this->actingAs($user)
            ->get('/course')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('course.lessons.0.progress.position_seconds', 194)
                ->where('course.lessons.0.progress.completed', false)
            );
    }

    public function test_invalid_lesson_id_is_rejected_when_saving_progress(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->postJson('/course/progress', [
                'course_key' => 'default',
                'lesson_id' => 999,
                'position_seconds' => 10,
            ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('lesson_id');
    }

    public function test_progress_can_be_saved_without_course_key_for_backward_compatibility(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->postJson('/course/progress', [
                'lesson_id' => 1,
                'position_seconds' => 42,
                'completed' => false,
            ])
            ->assertOk()
            ->assertJsonPath('progress.position_seconds', 42);

        $this->assertDatabaseHas('course_progress', [
            'user_id' => $user->id,
            'course_id' => 'test-course:default',
            'lesson_id' => 1,
            'position_seconds' => 42,
        ]);
    }

    public function test_authenticated_user_receives_x_accel_redirect_for_existing_lesson_video(): void
    {
        Storage::fake('local');
        config()->set('course.local_direct_serve', false);
        Storage::disk('local')->put('course-videos/lezione-01.mp4', 'fake video');

        $user = User::factory()->create();

        $this->actingAs($user)
            ->get('/course/lessons/1/video')
            ->assertOk()
            ->assertHeader('X-Accel-Redirect', '/_protected_course_videos/lezione-01.mp4');
    }

    public function test_lessons_can_be_discovered_from_nested_video_folders(): void
    {
        Storage::fake('local');
        config()->set('course.local_direct_serve', false);
        config()->set('course.lessons', []);
        config()->set('course.auto_discover_lessons', true);

        Storage::disk('local')->put(
            'course-videos/Corso Proxmox/1 - Introduzione/1 - Perche usare Proxmox.mkv',
            'fake video',
        );
        Storage::disk('local')->put(
            'course-videos/Corso Laravel/1 - Setup/1 - Installazione.mp4',
            'fake video',
        );

        $courseKey = sha1('Corso Proxmox');

        $user = User::factory()->create();

        $this->actingAs($user)
            ->get('/course?course='.$courseKey)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('course.key', $courseKey)
                ->where('course.title', 'Corso Proxmox')
                ->has('course.courses', 2)
                ->has('course.lessons', 1)
                ->where('course.lessons.0.chapter_title', '1 - Introduzione')
                ->where('course.lessons.0.title', '1 - Perche usare Proxmox')
            );

        $this->actingAs($user)
            ->get('/course/lessons/1/video?course='.$courseKey)
            ->assertOk()
            ->assertHeader(
                'X-Accel-Redirect',
                '/_protected_course_videos/Corso%20Proxmox/1%20-%20Introduzione/1%20-%20Perche%20usare%20Proxmox.mkv',
            );
    }

    public function test_local_direct_video_response_can_be_enabled_for_development(): void
    {
        Storage::fake('local');
        config()->set('course.local_direct_serve', true);
        Storage::disk('local')->put('course-videos/lezione-01.mp4', 'fake video');

        $user = User::factory()->create();

        $response = $this->actingAs($user)
            ->get('/course/lessons/1/video')
            ->assertOk()
            ->assertHeaderMissing('X-Accel-Redirect');

        $this->assertSame('lezione-01.mp4', $response->baseResponse->getFile()->getFilename());
    }

    public function test_guest_cannot_access_lesson_video_authorization_endpoint(): void
    {
        $this->get('/course/lessons/1/video')->assertRedirect('/login');
    }

    public function test_video_endpoint_does_not_accept_arbitrary_or_unsafe_paths(): void
    {
        config()->set('course.lessons', [
            [
                'id' => 1,
                'title' => 'Unsafe',
                'file' => '../secret.env',
            ],
        ]);
        config()->set('course.auto_discover_lessons', false);

        $user = User::factory()->create();

        $this->actingAs($user)
            ->get('/course/lessons/1/video')
            ->assertNotFound();
    }

    public function test_progress_is_scoped_to_authenticated_user(): void
    {
        $firstUser = User::factory()->create();
        $secondUser = User::factory()->create();

        CourseProgress::query()->create([
            'user_id' => $firstUser->id,
            'course_id' => 'test-course:default',
            'lesson_id' => 1,
            'position_seconds' => 300,
            'completed' => true,
        ]);

        $this->actingAs($secondUser)
            ->get('/course')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('course.lessons.0.progress.position_seconds', 0)
                ->where('course.lessons.0.progress.completed', false)
            );
    }

    public function test_completed_lesson_is_not_marked_incomplete_by_later_progress_save(): void
    {
        $user = User::factory()->create();

        CourseProgress::query()->create([
            'user_id' => $user->id,
            'course_id' => 'test-course:default',
            'lesson_id' => 1,
            'position_seconds' => 900,
            'completed' => true,
        ]);

        $this->actingAs($user)
            ->postJson('/course/progress', [
                'course_key' => 'default',
                'lesson_id' => 1,
                'position_seconds' => 120,
                'completed' => false,
            ])
            ->assertOk()
            ->assertJsonPath('progress.completed', true);

        $this->assertDatabaseHas('course_progress', [
            'user_id' => $user->id,
            'course_id' => 'test-course:default',
            'lesson_id' => 1,
            'position_seconds' => 120,
            'completed' => true,
        ]);
    }
}
