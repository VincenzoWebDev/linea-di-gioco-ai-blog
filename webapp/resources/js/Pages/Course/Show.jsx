import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Head, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import {
    AlertCircle,
    ChevronDown,
    Check,
    Circle,
    Clock,
    Loader2,
    Play,
} from "lucide-react";

export default function Show({ auth, course }) {
    const initialLesson = useMemo(
        () =>
            course.lessons.find((lesson) => !lesson.progress.completed) ??
            course.lessons[0] ??
            null,
        [course.lessons],
    );
    const [selectedLessonId, setSelectedLessonId] = useState(initialLesson?.id);
    const [progressByLesson, setProgressByLesson] = useState(() =>
        Object.fromEntries(
            course.lessons.map((lesson) => [lesson.id, lesson.progress]),
        ),
    );
    const [status, setStatus] = useState("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const videoRef = useRef(null);
    const lastSavedRef = useRef({});
    const selectedLesson = course.lessons.find(
        (lesson) => lesson.id === selectedLessonId,
    );

    useEffect(() => {
        setSelectedLessonId(initialLesson?.id);
        setProgressByLesson(
            Object.fromEntries(
                course.lessons.map((lesson) => [lesson.id, lesson.progress]),
            ),
        );
        setErrorMessage("");
        setStatus("idle");
        lastSavedRef.current = {};
    }, [course.key, course.lessons, initialLesson?.id]);

    const saveProgress = useCallback(
        async (lesson, position, completed = false) => {
            if (!lesson || Number.isNaN(position)) {
                return;
            }

            const roundedPosition = Math.max(0, Math.floor(position));
            const previous = lastSavedRef.current[lesson.id];

            if (
                previous &&
                previous.position_seconds === roundedPosition &&
                previous.completed === completed
            ) {
                return;
            }

            setStatus("saving");
            setErrorMessage("");

            try {
                const response = await fetch(route("course.progress"), {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-TOKEN": getCsrfToken(),
                        "X-Requested-With": "XMLHttpRequest",
                        Accept: "application/json",
                    },
                    credentials: "same-origin",
                    body: JSON.stringify({
                        lesson_id: lesson.id,
                        course_key: course.key,
                        position_seconds: roundedPosition,
                        completed,
                    }),
                });

                if (!response.ok) {
                    throw new Error(await progressErrorMessage(response));
                }

                const payload = await response.json();
                const saved = payload.progress;
                lastSavedRef.current[lesson.id] = saved;
                setProgressByLesson((current) => ({
                    ...current,
                    [lesson.id]: {
                        position_seconds: saved.position_seconds,
                        completed: saved.completed,
                    },
                }));
                setStatus("saved");
            } catch (error) {
                setStatus("error");
                setErrorMessage(error.message || "Non riesco a salvare il progresso adesso.");
            }
        },
        [course.key],
    );

    useEffect(() => {
        if (!selectedLesson) {
            return undefined;
        }

        const interval = window.setInterval(() => {
            const video = videoRef.current;

            if (!video || video.paused || video.ended) {
                return;
            }

            saveProgress(
                selectedLesson,
                video.currentTime,
                isComplete(video, course.completion_threshold_seconds),
            );
        }, course.save_interval_seconds * 1000);

        return () => window.clearInterval(interval);
    }, [course.completion_threshold_seconds, course.save_interval_seconds, saveProgress, selectedLesson]);

    useEffect(() => {
        const handleBeforeUnload = () => {
            const video = videoRef.current;

            if (video && selectedLesson) {
                saveProgress(
                    selectedLesson,
                    video.currentTime,
                    isComplete(video, course.completion_threshold_seconds),
                );
            }
        };

        window.addEventListener("pagehide", handleBeforeUnload);

        return () => window.removeEventListener("pagehide", handleBeforeUnload);
    }, [course.completion_threshold_seconds, saveProgress, selectedLesson]);

    const selectLesson = (lesson) => {
        const video = videoRef.current;

        if (video && selectedLesson) {
            saveProgress(
                selectedLesson,
                video.currentTime,
                isComplete(video, course.completion_threshold_seconds),
            );
        }

        setSelectedLessonId(lesson.id);
        setErrorMessage("");
    };

    const handleLoadedMetadata = () => {
        const video = videoRef.current;
        const position = progressByLesson[selectedLesson.id]?.position_seconds ?? 0;

        if (video && position > 0 && position < video.duration - 2) {
            video.currentTime = position;
        }
    };

    const handlePause = () => {
        const video = videoRef.current;

        if (video && selectedLesson) {
            saveProgress(
                selectedLesson,
                video.currentTime,
                isComplete(video, course.completion_threshold_seconds),
            );
        }
    };

    const handleEnded = () => {
        const video = videoRef.current;

        if (video && selectedLesson) {
            saveProgress(selectedLesson, video.duration, true);
        }
    };

    const handleVideoError = () => {
        setErrorMessage("Video non disponibile o formato non supportato.");
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title={course.title} />

            <div className="mx-auto w-full max-w-6xl space-y-6 overflow-x-hidden">
                <CourseHeader
                    title={course.title}
                    courseKey={course.key}
                    courses={course.courses}
                    lessons={course.lessons}
                    progressByLesson={progressByLesson}
                    status={status}
                />

                {selectedLesson ? (
                    <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
                        <section className="min-w-0 max-w-full space-y-4">
                            <div className="w-full max-w-full overflow-hidden rounded-lg border border-[#1C2333] bg-black">
                                <video
                                    key={selectedLesson.id}
                                    ref={videoRef}
                                    className="block aspect-video h-auto w-full max-w-full bg-black"
                                    src={selectedLesson.video_url}
                                    controls
                                    preload="metadata"
                                    playsInline
                                    onLoadedMetadata={handleLoadedMetadata}
                                    onPause={handlePause}
                                    onEnded={handleEnded}
                                    onError={handleVideoError}
                                >
                                    Il browser non supporta questo formato video.
                                </video>
                            </div>

                            <div className="rounded-lg border border-[#1C2333] bg-[#111622] p-4">
                                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                                    Lezione selezionata
                                </p>
                                <h2 className="mt-2 text-xl font-semibold text-white">
                                    {selectedLesson.title}
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    {selectedLesson.chapter_title}
                                </p>
                                <p className="mt-2 flex items-center gap-2 text-sm text-slate-400">
                                    <Clock className="h-4 w-4" />
                                    {resumeLabel(progressByLesson[selectedLesson.id])}
                                </p>
                                {errorMessage && (
                                    <p className="mt-3 flex items-center gap-2 rounded-md border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
                                        <AlertCircle className="h-4 w-4 shrink-0" />
                                        {errorMessage}
                                    </p>
                                )}
                            </div>
                        </section>

                        <LessonList
                            lessons={course.lessons}
                            selectedLessonId={selectedLessonId}
                            progressByLesson={progressByLesson}
                            onSelect={selectLesson}
                        />
                    </div>
                ) : (
                    <div className="rounded-lg border border-[#1C2333] bg-[#111622] p-6 text-slate-300">
                        Nessuna lezione configurata.
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}

function CourseHeader({ title, courseKey, courses, lessons, progressByLesson, status }) {
    const completed = lessons.filter(
        (lesson) => progressByLesson[lesson.id]?.completed,
    ).length;

    const changeCourse = (event) => {
        router.get(
            route("course.show"),
            { course: event.target.value },
            {
                preserveScroll: true,
                preserveState: false,
                replace: true,
            },
        );
    };

    return (
        <header className="rounded-lg border border-[#1C2333] bg-[#111622] p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                        Player privato
                    </p>
                    <h1 className="mt-2 font-serif text-2xl font-semibold text-white sm:text-3xl">
                        {title}
                    </h1>
                    <p className="mt-2 text-sm text-slate-400">
                        {completed} di {lessons.length} lezioni completate
                    </p>
                </div>
                <div className="flex flex-col gap-3 sm:min-w-72">
                    {courses.length > 1 && (
                        <label className="block">
                            <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                                Corso
                            </span>
                            <select
                                value={courseKey}
                                onChange={changeCourse}
                                className="w-full rounded-md border-[#253047] bg-[#0E1116] text-sm text-white focus:border-indigo-500 focus:ring-indigo-500"
                            >
                                {courses.map((course) => (
                                    <option key={course.key} value={course.key}>
                                        {course.title}
                                    </option>
                                ))}
                            </select>
                        </label>
                    )}
                    <div className="flex items-center gap-2 text-sm text-slate-400 sm:justify-end">
                        {status === "saving" && <Loader2 className="h-4 w-4 animate-spin" />}
                        {status === "saved" && <Check className="h-4 w-4 text-emerald-400" />}
                        <span>{statusText(status)}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}

function LessonList({ lessons, selectedLessonId, progressByLesson, onSelect }) {
    const chapters = useMemo(() => groupLessonsByChapter(lessons), [lessons]);
    const selectedLesson = lessons.find((lesson) => lesson.id === selectedLessonId);
    const [openChapters, setOpenChapters] = useState(() => ({
        [selectedLesson?.chapter_title ?? chapters[0]?.title ?? "Lezioni"]: true,
    }));

    useEffect(() => {
        if (selectedLesson?.chapter_title) {
            setOpenChapters((current) => ({
                ...current,
                [selectedLesson.chapter_title]: true,
            }));
        }
    }, [selectedLesson?.chapter_title]);

    const toggleChapter = (chapterTitle) => {
        setOpenChapters((current) => ({
            ...current,
            [chapterTitle]: !current[chapterTitle],
        }));
    };

    return (
        <aside className="min-w-0 rounded-lg border border-[#1C2333] bg-[#111622] lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)]">
            <div className="flex items-center justify-between gap-3 border-b border-[#1C2333] px-4 py-3">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Lezioni</h2>
                <span className="text-xs text-slate-500">{lessons.length}</span>
            </div>
            <div className="max-h-[55vh] overflow-y-auto lg:max-h-[calc(100vh-10.5rem)]">
                {chapters.map((chapter) => {
                    const isOpen = openChapters[chapter.title] ?? false;
                    const completed = chapter.lessons.filter(
                        (lesson) => progressByLesson[lesson.id]?.completed,
                    ).length;

                    return (
                        <section key={chapter.title} className="border-b border-[#1C2333] last:border-b-0">
                            <button
                                type="button"
                                onClick={() => toggleChapter(chapter.title)}
                                className="flex w-full items-center gap-3 px-4 py-3 text-left text-slate-200 transition hover:bg-[#131823]"
                            >
                                <ChevronDown
                                    className={`h-4 w-4 shrink-0 text-slate-500 transition ${isOpen ? "rotate-0" : "-rotate-90"}`}
                                />
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-semibold">{chapter.title}</span>
                                    <span className="mt-0.5 block text-xs text-slate-500">
                                        {completed}/{chapter.lessons.length} completate
                                    </span>
                                </span>
                            </button>

                            {isOpen && (
                                <div className="divide-y divide-[#1C2333]/70 border-t border-[#1C2333]/70">
                                    {chapter.lessons.map((lesson) => {
                                        const progress = progressByLesson[lesson.id];
                                        const isSelected = lesson.id === selectedLessonId;
                                        const Icon = progress?.completed ? Check : isSelected ? Play : Circle;

                                        return (
                                            <button
                                                key={lesson.id}
                                                type="button"
                                                onClick={() => onSelect(lesson)}
                                                className={`flex w-full items-center gap-3 px-4 py-3 text-left transition ${
                                                    isSelected
                                                        ? "bg-indigo-500/10 text-white"
                                                        : "text-slate-300 hover:bg-[#131823]"
                                                }`}
                                            >
                                                <span
                                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                                                        progress?.completed
                                                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                                                            : isSelected
                                                              ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-300"
                                                              : "border-[#253047] bg-[#131823] text-slate-500"
                                                    }`}
                                                >
                                                    <Icon className="h-4 w-4" />
                                                </span>
                                                <span className="min-w-0 flex-1">
                                                    <span className="block truncate text-sm font-medium">
                                                        {lesson.title}
                                                    </span>
                                                    <span className="mt-1 block text-xs text-slate-500">
                                                        {resumeLabel(progress)}
                                                    </span>
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </section>
                    );
                })}
            </div>
        </aside>
    );
}

function groupLessonsByChapter(lessons) {
    return lessons.reduce((chapters, lesson) => {
        const title = lesson.chapter_title || "Lezioni";
        const existing = chapters.find((chapter) => chapter.title === title);

        if (existing) {
            existing.lessons.push(lesson);
        } else {
            chapters.push({ title, lessons: [lesson] });
        }

        return chapters;
    }, []);
}

function isComplete(video, thresholdSeconds) {
    return Number.isFinite(video.duration) && video.currentTime >= video.duration - thresholdSeconds;
}

function resumeLabel(progress) {
    if (!progress || progress.position_seconds <= 0) {
        return "Non iniziata";
    }

    if (progress.completed) {
        return "Completata";
    }

    return `Riprendi da ${formatTime(progress.position_seconds)}`;
}

function formatTime(totalSeconds) {
    const seconds = Math.max(0, Math.floor(totalSeconds));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) {
        return `${hours}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
    }

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function statusText(status) {
    if (status === "saving") {
        return "Salvataggio...";
    }

    if (status === "saved") {
        return "Progresso salvato";
    }

    if (status === "error") {
        return "Salvataggio non riuscito";
    }

    return "Pronto";
}

function getCsrfToken() {
    return document.querySelector('meta[name="csrf-token"]')?.getAttribute("content") ?? "";
}

async function progressErrorMessage(response) {
    if (response.status === 419) {
        return "Sessione scaduta: ricarica la pagina e accedi di nuovo.";
    }

    if (response.status === 422) {
        try {
            const payload = await response.json();
            const firstError = Object.values(payload.errors ?? {})?.[0]?.[0];

            return firstError || "Dati progresso non validi.";
        } catch (error) {
            return "Dati progresso non validi.";
        }
    }

    return "Non riesco a salvare il progresso adesso.";
}
