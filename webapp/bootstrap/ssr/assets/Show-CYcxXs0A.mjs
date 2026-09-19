import { jsxs, jsx } from "react/jsx-runtime";
import { useMemo, useState, useRef, useCallback, useEffect } from "react";
import { Head } from "@inertiajs/react";
import { A as Authenticated } from "./AuthenticatedLayout-DTDrBR2Y.mjs";
import { Clock, AlertCircle, Loader2, Check, Play, Circle } from "lucide-react";
import "./ApplicationLogo-CQvrqD8g.mjs";
import "./SeoHead-Db0AKnQ7.mjs";
import "@headlessui/react";
function Show({ auth, course }) {
  const initialLesson = useMemo(
    () => course.lessons.find((lesson) => !lesson.progress.completed) ?? course.lessons[0] ?? null,
    [course.lessons]
  );
  const [selectedLessonId, setSelectedLessonId] = useState(initialLesson?.id);
  const [progressByLesson, setProgressByLesson] = useState(
    () => Object.fromEntries(
      course.lessons.map((lesson) => [lesson.id, lesson.progress])
    )
  );
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const videoRef = useRef(null);
  const lastSavedRef = useRef({});
  const selectedLesson = course.lessons.find(
    (lesson) => lesson.id === selectedLessonId
  );
  const saveProgress = useCallback(
    async (lesson, position, completed = false) => {
      if (!lesson || Number.isNaN(position)) {
        return;
      }
      const roundedPosition = Math.max(0, Math.floor(position));
      const previous = lastSavedRef.current[lesson.id];
      if (previous && previous.position_seconds === roundedPosition && previous.completed === completed) {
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
            Accept: "application/json"
          },
          credentials: "same-origin",
          body: JSON.stringify({
            lesson_id: lesson.id,
            position_seconds: roundedPosition,
            completed
          }),
          keepalive: true
        });
        if (!response.ok) {
          throw new Error("Salvataggio non riuscito.");
        }
        const payload = await response.json();
        const saved = payload.progress;
        lastSavedRef.current[lesson.id] = saved;
        setProgressByLesson((current) => ({
          ...current,
          [lesson.id]: {
            position_seconds: saved.position_seconds,
            completed: saved.completed
          }
        }));
        setStatus("saved");
      } catch (error) {
        setStatus("error");
        setErrorMessage("Non riesco a salvare il progresso adesso.");
      }
    },
    []
  );
  useEffect(() => {
    if (!selectedLesson) {
      return void 0;
    }
    const interval = window.setInterval(() => {
      const video = videoRef.current;
      if (!video || video.paused || video.ended) {
        return;
      }
      saveProgress(
        selectedLesson,
        video.currentTime,
        isComplete(video, course.completion_threshold_seconds)
      );
    }, course.save_interval_seconds * 1e3);
    return () => window.clearInterval(interval);
  }, [course.completion_threshold_seconds, course.save_interval_seconds, saveProgress, selectedLesson]);
  useEffect(() => {
    const handleBeforeUnload = () => {
      const video = videoRef.current;
      if (video && selectedLesson) {
        saveProgress(
          selectedLesson,
          video.currentTime,
          isComplete(video, course.completion_threshold_seconds)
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
        isComplete(video, course.completion_threshold_seconds)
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
        isComplete(video, course.completion_threshold_seconds)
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
  return /* @__PURE__ */ jsxs(Authenticated, { user: auth.user, children: [
    /* @__PURE__ */ jsx(Head, { title: course.title }),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl space-y-6", children: [
      /* @__PURE__ */ jsx(
        CourseHeader,
        {
          title: course.title,
          lessons: course.lessons,
          progressByLesson,
          status
        }
      ),
      selectedLesson ? /* @__PURE__ */ jsxs("div", { className: "grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]", children: [
        /* @__PURE__ */ jsxs("section", { className: "min-w-0 space-y-4", children: [
          /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-lg border border-[#1C2333] bg-black", children: /* @__PURE__ */ jsx(
            "video",
            {
              ref: videoRef,
              className: "aspect-video w-full bg-black",
              src: selectedLesson.video_url,
              controls: true,
              preload: "metadata",
              playsInline: true,
              onLoadedMetadata: handleLoadedMetadata,
              onPause: handlePause,
              onEnded: handleEnded,
              onError: handleVideoError,
              children: "Il browser non supporta questo formato video."
            },
            selectedLesson.id
          ) }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-lg border border-[#1C2333] bg-[#111622] p-4", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-indigo-300", children: "Lezione selezionata" }),
            /* @__PURE__ */ jsx("h2", { className: "mt-2 text-xl font-semibold text-white", children: selectedLesson.title }),
            /* @__PURE__ */ jsxs("p", { className: "mt-2 flex items-center gap-2 text-sm text-slate-400", children: [
              /* @__PURE__ */ jsx(Clock, { className: "h-4 w-4" }),
              resumeLabel(progressByLesson[selectedLesson.id])
            ] }),
            errorMessage && /* @__PURE__ */ jsxs("p", { className: "mt-3 flex items-center gap-2 rounded-md border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200", children: [
              /* @__PURE__ */ jsx(AlertCircle, { className: "h-4 w-4 shrink-0" }),
              errorMessage
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx(
          LessonList,
          {
            lessons: course.lessons,
            selectedLessonId,
            progressByLesson,
            onSelect: selectLesson
          }
        )
      ] }) : /* @__PURE__ */ jsx("div", { className: "rounded-lg border border-[#1C2333] bg-[#111622] p-6 text-slate-300", children: "Nessuna lezione configurata." })
    ] })
  ] });
}
function CourseHeader({ title, lessons, progressByLesson, status }) {
  const completed = lessons.filter(
    (lesson) => progressByLesson[lesson.id]?.completed
  ).length;
  return /* @__PURE__ */ jsx("header", { className: "rounded-lg border border-[#1C2333] bg-[#111622] p-5", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-indigo-300", children: "Player privato" }),
      /* @__PURE__ */ jsx("h1", { className: "mt-2 font-serif text-2xl font-semibold text-white sm:text-3xl", children: title }),
      /* @__PURE__ */ jsxs("p", { className: "mt-2 text-sm text-slate-400", children: [
        completed,
        " di ",
        lessons.length,
        " lezioni completate"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-slate-400", children: [
      status === "saving" && /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }),
      status === "saved" && /* @__PURE__ */ jsx(Check, { className: "h-4 w-4 text-emerald-400" }),
      /* @__PURE__ */ jsx("span", { children: statusText(status) })
    ] })
  ] }) });
}
function LessonList({ lessons, selectedLessonId, progressByLesson, onSelect }) {
  return /* @__PURE__ */ jsxs("aside", { className: "rounded-lg border border-[#1C2333] bg-[#111622]", children: [
    /* @__PURE__ */ jsx("div", { className: "border-b border-[#1C2333] px-4 py-3", children: /* @__PURE__ */ jsx("h2", { className: "text-sm font-semibold uppercase tracking-wider text-slate-300", children: "Lezioni" }) }),
    /* @__PURE__ */ jsx("div", { className: "divide-y divide-[#1C2333]", children: lessons.map((lesson) => {
      const progress = progressByLesson[lesson.id];
      const isSelected = lesson.id === selectedLessonId;
      const Icon = progress?.completed ? Check : isSelected ? Play : Circle;
      return /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          onClick: () => onSelect(lesson),
          className: `flex w-full items-center gap-3 px-4 py-3 text-left transition ${isSelected ? "bg-indigo-500/10 text-white" : "text-slate-300 hover:bg-[#131823]"}`,
          children: [
            /* @__PURE__ */ jsx(
              "span",
              {
                className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${progress?.completed ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : isSelected ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-300" : "border-[#253047] bg-[#131823] text-slate-500"}`,
                children: /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxs("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsx("span", { className: "block truncate text-sm font-medium", children: lesson.title }),
              /* @__PURE__ */ jsx("span", { className: "mt-1 block text-xs text-slate-500", children: resumeLabel(progress) })
            ] })
          ]
        },
        lesson.id
      );
    }) })
  ] });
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
  const minutes = Math.floor(seconds % 3600 / 60);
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
export {
  Show as default
};
