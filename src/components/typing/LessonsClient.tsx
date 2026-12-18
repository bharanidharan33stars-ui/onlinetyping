"use client";

import { useEffect, useMemo, useState } from "react";
import { LESSONS, LESSON_LEVELS } from "@/src/data/lessons";
import { TypingTest } from "@/src/components/typing/TypingTest";
import { getLessonProgress, markLessonComplete, resetLessonProgress } from "@/src/lib/storage";
import type { Lesson } from "@/src/types";
import { CheckCircle2, RotateCcw, BookOpen } from "lucide-react";

export function LessonsClient() {
  const [activeId, setActiveId] = useState(LESSONS[0].id);
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => { setCompleted(getLessonProgress()); }, []);

  const active = useMemo(() => LESSONS.find((l) => l.id === activeId) ?? LESSONS[0], [activeId]);

  const completeLesson = (id: string) => {
    markLessonComplete(id);
    setCompleted(getLessonProgress());
  };

  const reset = () => {
    resetLessonProgress();
    setCompleted([]);
  };

  return (
    <div className="grid lg:grid-cols-[340px_1fr] gap-6 items-start">
      <aside className="card p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-semibold">Lesson plan</h2>
          <button type="button" className="btn-ghost rounded-lg text-sm" onClick={reset} title="Reset lesson progress">
            <RotateCcw size={15} /> Reset
          </button>
        </div>
        <p className="text-sm muted mt-1">{completed.length} of {LESSONS.length} completed</p>
        <div className="mt-4 space-y-5">
          {LESSON_LEVELS.map((level) => (
            <div key={level.level}>
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--muted)] mb-2">{level.title}</p>
              <div className="space-y-2">
                {LESSONS.filter((l) => l.level === level.level).map((lesson) => {
                  const isActive = lesson.id === activeId;
                  const isDone = completed.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => setActiveId(lesson.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors ${isActive ? "border-blue-200 bg-blue-50 dark:bg-blue-950/30 dark:border-blue-900" : "border-[var(--border)] hover:bg-slate-50 dark:hover:bg-slate-800/50"}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className={`text-sm font-medium ${isActive ? "text-[var(--primary)]" : ""}`}>{lesson.title}</span>
                        {isDone && <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />}
                      </div>
                      <span className="text-xs muted block mt-0.5">{lesson.focus}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>

      <div className="space-y-5">
        <div className="card p-6">
          <p className="badge mb-3"><BookOpen size={14} /> {active.level} lesson</p>
          <h2 className="text-2xl font-bold tracking-tight">{active.title}</h2>
          <p className="muted mt-2">{active.description}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[var(--foreground)]"><strong>Focus:</strong> {active.focus}</span>
            {completed.includes(active.id) && <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400"><CheckCircle2 size={15} /> Completed</span>}
          </div>
          <div className="mt-5">
            <button type="button" className="btn btn-secondary" onClick={() => completeLesson(active.id)}>
              <CheckCircle2 size={16} /> Mark lesson as complete
            </button>
          </div>
        </div>

        <TypingTest
          key={active.id}
          modeLabel={`Lesson: ${active.title}`}
          category="lesson"
          initialDuration={60}
          initialPassage={{ id: active.id, category: "lesson", text: active.text, label: active.title, difficulty: active.level }}
          showDurationSelector={true}
          allowPassageRefresh={false}
        />
      </div>
    </div>
  );
}
