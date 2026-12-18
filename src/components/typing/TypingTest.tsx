"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw, Pause, Play, TimerReset, RefreshCw } from "lucide-react";
import type { TestDuration, TypingPassage, TypingResult } from "@/src/types";
import { calculateAccuracy, calculateGrossWpm, calculateNetWpm, formatDuration } from "@/src/lib/calculations/typing";
import { getRandomPassage, durationLabel } from "@/src/lib/passages";
import { saveResult } from "@/src/lib/storage";

type Status = "idle" | "running" | "paused" | "finished";

type Props = {
  modeLabel?: string;
  category?: TypingPassage["category"] | "all";
  initialDuration?: TestDuration;
  initialPassage?: TypingPassage;
  customTextMode?: boolean;
  showDurationSelector?: boolean;
  allowPassageRefresh?: boolean;
  compact?: boolean;
};

const DURATIONS: TestDuration[] = [60, 180, 300, 600];

export function TypingTest({
  modeLabel = "Typing Test",
  category = "all",
  initialDuration = 60,
  initialPassage,
  customTextMode = false,
  showDurationSelector = true,
  allowPassageRefresh = true,
  compact = false,
}: Props) {
  const [duration, setDuration] = useState<TestDuration>(initialDuration);
  const [passage, setPassage] = useState<TypingPassage>(
    () => initialPassage ?? getRandomPassage(category, undefined, true)
  );

  // Pick a random passage on mount (avoids non-deterministic prerender values).
  useEffect(() => {
    if (!initialPassage && !customTextMode) {
      setPassage(getRandomPassage(category));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [customText, setCustomText] = useState("");
  const [customApplied, setCustomApplied] = useState("");
  const [typed, setTyped] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [timeLeft, setTimeLeft] = useState<number>(initialDuration);
  const [totalErrors, setTotalErrors] = useState(0);
  const [samples, setSamples] = useState<{ t: number; wpm: number; accuracy: number }[]>([]);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endAtRef = useRef<number | null>(null);
  const remainingMsRef = useRef<number>(initialDuration * 1000);
  const rafRef = useRef<number | null>(null);
  const lastSampleSecondRef = useRef<number>(-1);
  const typedRef = useRef("");
  const statusRef = useRef<Status>("idle");
  const totalErrorsRef = useRef(0);
  const finishedRef = useRef(false);

  const activeText = customTextMode ? (customApplied || "Paste or type your custom text below, then press Start Custom Test.") : passage.text;

  useEffect(() => { typedRef.current = typed; }, [typed]);
  useEffect(() => { statusRef.current = status; }, [status]);

  const elapsedSeconds = useMemo(() => {
    if (status === "idle") return 0;
    const elapsed = duration - timeLeft;
    return Math.max(0, Math.min(duration, elapsed));
  }, [duration, timeLeft, status]);

  const stats = useMemo(() => {
    const totalChars = typed.length;
    let correctChars = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === activeText[i]) correctChars++;
    }
    const incorrectChars = Math.max(0, totalChars - correctChars);
    const elapsed = status === "idle" ? 0 : Math.max(0, duration - timeLeft);
    const calcElapsed = elapsed > 0 ? elapsed : 0;
    return {
      grossWpm: calculateGrossWpm(totalChars, calcElapsed),
      netWpm: calculateNetWpm(correctChars, calcElapsed),
      accuracy: calculateAccuracy(correctChars, totalChars),
      totalChars,
      correctChars,
      incorrectChars,
      totalErrors,
      elapsedSeconds: calcElapsed,
      durationSeconds: duration,
    };
  }, [typed, activeText, duration, timeLeft, status, totalErrors]);

  const stopTimer = useCallback(() => {
    if (rafRef.current) { window.clearInterval(rafRef.current); rafRef.current = null; }
  }, []);

  const finishTest = useCallback((finalTyped?: string) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    stopTimer();
    setStatus("finished");
    statusRef.current = "finished";
    endAtRef.current = null;
    setTimeLeft(0);
    const typedVal = finalTyped ?? typedRef.current;
    const totalChars = typedVal.length;
    let correctChars = 0;
    for (let i = 0; i < typedVal.length; i++) {
      if (typedVal[i] === activeText[i]) correctChars++;
    }
    const incorrectChars = Math.max(0, totalChars - correctChars);
    const elapsed = duration; // full duration if timer ended; adjusted below if early finish by completing text
    // If they finished the passage early, use actual elapsed
    const actualElapsed = Math.max(1, duration - Math.max(0, remainingMsRef.current / 1000));
    const usedElapsed = typedVal.length >= activeText.length && activeText.length > 0 ? Math.round(actualElapsed) : duration;
    const result: TypingResult = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date: new Date().toISOString(),
      mode: modeLabel,
      passageLabel: customTextMode ? "Custom text" : (passage.label || "Practice passage"),
      grossWpm: calculateGrossWpm(totalChars, usedElapsed),
      netWpm: calculateNetWpm(correctChars, usedElapsed),
      accuracy: calculateAccuracy(correctChars, totalChars),
      totalChars,
      correctChars,
      incorrectChars,
      totalErrors: totalErrorsRef.current,
      elapsedSeconds: usedElapsed,
      durationSeconds: duration,
    };
    // avoid saving empty tests
    if (totalChars > 0) saveResult(result);
  }, [activeText, duration, modeLabel, passage.label, customTextMode, stopTimer]);

  const startTimer = useCallback(() => {
    stopTimer();
    endAtRef.current = Date.now() + remainingMsRef.current;
    rafRef.current = window.setInterval(() => {
      if (!endAtRef.current) return;
      const ms = endAtRef.current - Date.now();
      const next = Math.max(0, Math.ceil(ms / 1000));
      remainingMsRef.current = Math.max(0, ms);
      setTimeLeft(next);

      const elapsed = duration - next;
      if (elapsed !== lastSampleSecondRef.current && elapsed > 0 && elapsed % 5 === 0) {
        lastSampleSecondRef.current = elapsed;
        const t = typedRef.current;
        let correct = 0;
        for (let i = 0; i < t.length; i++) if (t[i] === activeText[i]) correct++;
        setSamples((prev) => {
          if (prev.some((s) => s.t === elapsed)) return prev;
          return [...prev, { t: elapsed, wpm: calculateNetWpm(correct, elapsed), accuracy: calculateAccuracy(correct, t.length) }];
        });
      }

      if (ms <= 0) {
        finishTest(typedRef.current);
      }
    }, 250);
  }, [activeText, duration, finishTest, stopTimer]);

  useEffect(() => () => stopTimer(), [stopTimer]);

  const reset = useCallback((newPassage?: TypingPassage, newDuration?: TestDuration) => {
    stopTimer();
    finishedRef.current = false;
    endAtRef.current = null;
    const d = newDuration ?? duration;
    setDuration(d);
    remainingMsRef.current = d * 1000;
    setTimeLeft(d);
    setTyped("");
    typedRef.current = "";
    setTotalErrors(0);
    totalErrorsRef.current = 0;
    setSamples([]);
    lastSampleSecondRef.current = -1;
    setStatus("idle");
    statusRef.current = "idle";
    if (!customTextMode) {
      setPassage(newPassage ?? getRandomPassage(category));
    }
    setTimeout(() => inputRef.current?.focus(), 0);
  }, [category, customTextMode, duration, stopTimer]);

  const handleDurationChange = (d: TestDuration) => {
    if (status === "running") return;
    reset(undefined, d);
  };

  const handleChange = (value: string) => {
    if (status === "finished" || status === "paused") return;
    if (customTextMode && !customApplied) return;
    const target = activeText;
    const next = value.slice(0, target.length);
    // count newly added incorrect chars
    if (next.length > typedRef.current.length) {
      const added = next.slice(typedRef.current.length);
      const start = typedRef.current.length;
      for (let i = 0; i < added.length; i++) {
        const idx = start + i;
        if (added[i] !== target[idx]) {
          totalErrorsRef.current += 1;
        }
      }
      setTotalErrors(totalErrorsRef.current);
    }
    setTyped(next);
    typedRef.current = next;

    if (status === "idle" && next.length > 0) {
      setStatus("running");
      statusRef.current = "running";
      remainingMsRef.current = duration * 1000;
      endAtRef.current = Date.now() + remainingMsRef.current;
      // start interval on next tick so state is set
      setTimeout(() => { if (statusRef.current === "running") startTimer(); }, 0);
    }

    // auto-finish when passage completed
    if (next.length >= target.length && target.length > 0) {
      // compute elapsed used
      const msLeft = endAtRef.current ? Math.max(0, endAtRef.current - Date.now()) : remainingMsRef.current;
      remainingMsRef.current = msLeft;
      setTimeLeft(Math.ceil(msLeft / 1000));
      // defer to allow state update
      setTimeout(() => finishTest(next), 0);
    }
  };

  // ensure timer starts when status becomes running (covers first keystroke)
  useEffect(() => {
    if (status === "running" && !rafRef.current) startTimer();
  }, [status, startTimer]);

  const togglePause = () => {
    if (status === "running") {
      // pause
      if (endAtRef.current) {
        remainingMsRef.current = Math.max(0, endAtRef.current - Date.now());
        setTimeLeft(Math.max(0, Math.ceil(remainingMsRef.current / 1000)));
      }
      stopTimer();
      endAtRef.current = null;
      setStatus("paused");
      statusRef.current = "paused";
    } else if (status === "paused") {
      setStatus("running");
      statusRef.current = "running";
      endAtRef.current = Date.now() + remainingMsRef.current;
      startTimer();
      inputRef.current?.focus();
    }
  };

  const applyCustomText = () => {
    const trimmed = customText.trim().replace(/\s+/g, " ");
    if (trimmed.length < 20) return;
    setCustomApplied(trimmed);
    reset(undefined, duration);
    setTimeout(() => {
      // reset clears customApplied? no - reset only resets passage when not custom mode; but we need to keep applied
    }, 0);
  };

  // fix: when resetting in custom mode, keep customApplied
  const resetCustom = () => {
    stopTimer();
    finishedRef.current = false;
    endAtRef.current = null;
    remainingMsRef.current = duration * 1000;
    setTimeLeft(duration);
    setTyped("");
    typedRef.current = "";
    setTotalErrors(0);
    totalErrorsRef.current = 0;
    setSamples([]);
    lastSampleSecondRef.current = -1;
    setStatus("idle");
    statusRef.current = "idle";
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const onApplyCustom = () => {
    const trimmed = customText.trim().replace(/\s+/g, " ");
    if (trimmed.length < 20) return;
    stopTimer();
    finishedRef.current = false;
    endAtRef.current = null;
    remainingMsRef.current = duration * 1000;
    setTimeLeft(duration);
    setTyped("");
    typedRef.current = "";
    setTotalErrors(0);
    totalErrorsRef.current = 0;
    setSamples([]);
    lastSampleSecondRef.current = -1;
    setStatus("idle");
    statusRef.current = "idle";
    setCustomApplied(trimmed);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const progress = activeText.length > 0 ? Math.min(100, (typed.length / activeText.length) * 100) : 0;

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[var(--primary)]">{modeLabel}</p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight mt-1">Test your typing in real time</h2>
            <p className="muted text-sm mt-1">Type the text below. Your WPM, accuracy, and errors update as you go.</p>
          </div>
          {showDurationSelector && (
            <div className="flex flex-wrap gap-2" aria-label="Test duration">
              {DURATIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleDurationChange(d)}
                  disabled={status === "running"}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold border transition-colors ${duration === d ? "bg-[var(--primary)] text-white border-[var(--primary)]" : "bg-transparent text-[var(--muted)] border-[var(--border)] hover:text-[var(--foreground)] hover:border-slate-300"} disabled:opacity-60 disabled:cursor-not-allowed`}
                  aria-pressed={duration === d}
                >
                  {durationLabel(d)}
                </button>
              ))}
            </div>
          )}
        </div>

        {customTextMode && (
          <div className="rounded-xl border border-[var(--border)] bg-slate-50 dark:bg-slate-900/40 p-4">
            <label htmlFor="custom-text" className="block text-sm font-semibold mb-2">Custom text</label>
            <textarea id="custom-text" className="textarea" placeholder="Paste or type the text you want to practice (at least 20 characters)..." value={customText} onChange={(e) => setCustomText(e.target.value)} />
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <button type="button" className="btn btn-primary" onClick={onApplyCustom} disabled={customText.trim().replace(/\s+/g, " ").length < 20}>Use this text</button>
              <span className="text-sm muted">Tip: use your own paragraph, email draft, or study notes.</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatBox label="Time left" value={formatDuration(timeLeft)} />
          <StatBox label="WPM (net)" value={stats.netWpm.toFixed(1)} accent />
          <StatBox label="Accuracy" value={`${stats.accuracy.toFixed(1)}%`} />
          <StatBox label="Errors" value={String(stats.totalErrors)} tone={stats.totalErrors > 0 ? "error" : "neutral"} />
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-slate-50 dark:bg-slate-900/40 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3 mb-3">
            <p className="text-sm font-semibold text-[var(--foreground)]">Passage</p>
            <p className="text-xs muted">{typed.length} / {activeText.length} characters</p>
          </div>
          <div className="leading-8 text-lg sm:text-[1.15rem] font-medium tracking-[0.01em] break-words select-none" aria-label="Typing passage" style={{ wordBreak: "break-word" }}>
            {activeText.split("").map((ch, i) => {
              let cls = "text-slate-400 dark:text-slate-500";
              if (i < typed.length) {
                cls = typed[i] === ch ? "text-emerald-600 dark:text-emerald-400" : "text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-950/30 rounded-[3px]";
              }
              const isCurrent = i === typed.length && status !== "finished";
              return (
                <span key={i} className={`${cls} ${isCurrent ? "border-b-2 border-[var(--primary)]" : ""}`}>
                  {ch}
                </span>
              );
            })}
          </div>
          <div className="mt-4 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden" aria-hidden="true">
            <div className="h-full bg-[var(--primary)] transition-all duration-150" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div>
          <label htmlFor="typing-input" className="block text-sm font-semibold mb-2">Type here</label>
          <textarea
            id="typing-input"
            ref={inputRef}
            className="textarea min-h-[140px] text-base leading-7"
            placeholder={status === "finished" ? "Test finished. Restart to try again." : customTextMode && !customApplied ? "Apply your custom text above to begin." : "Start typing here... the timer begins with your first keystroke."}
            value={typed}
            onChange={(e) => handleChange(e.target.value)}
            disabled={status === "finished" || status === "paused" || (customTextMode && !customApplied)}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            aria-describedby="typing-help"
          />
          <p id="typing-help" className="text-xs muted mt-2">Timer starts on your first keystroke. Backspace is supported. The test ends when time runs out or you complete the passage.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-primary" onClick={() => { if (customTextMode) resetCustom(); else reset(); }}>
            <RotateCcw size={16} /> Restart
          </button>
          <button type="button" className="btn btn-secondary" onClick={togglePause} disabled={status === "idle" || status === "finished"}>
            {status === "paused" ? <><Play size={16} /> Resume</> : <><Pause size={16} /> Pause</>}
          </button>
          {allowPassageRefresh && !customTextMode && (
            <button type="button" className="btn btn-ghost" onClick={() => reset(getRandomPassage(category))} disabled={status === "running"}>
              <RefreshCw size={16} /> New passage
            </button>
          )}
          {status === "running" && <span className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">Test in progress...</span>}
          {status === "paused" && <span className="text-sm text-amber-600 dark:text-amber-400 font-medium">Paused</span>}
          {status === "finished" && <span className="text-sm text-[var(--primary)] font-medium">Test complete � see your results below.</span>}
        </div>

        {status === "finished" && (
          <ResultsPanel stats={stats} samples={samples} />
        )}

        {!compact && status !== "finished" && typed.length > 0 && (
          <div className="rounded-xl border border-[var(--border)] p-4 bg-white dark:bg-slate-900/20">
            <p className="text-sm font-semibold mb-3">Live details</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <Mini label="Gross WPM" value={stats.grossWpm.toFixed(1)} />
              <Mini label="Net WPM" value={stats.netWpm.toFixed(1)} />
              <Mini label="Correct chars" value={String(stats.correctChars)} />
              <Mini label="Incorrect chars" value={String(stats.incorrectChars)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatBox({ label, value, accent, tone }: { label: string; value: string; accent?: boolean; tone?: "error" | "neutral" }) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white dark:bg-slate-900/30 px-4 py-3">
      <div className={`stat-value ${accent ? "text-[var(--primary)]" : ""} ${tone === "error" ? "text-[var(--error)]" : ""}`}>{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="muted text-xs uppercase tracking-wide font-semibold">{label}</div>
      <div className="font-semibold text-[var(--foreground)] mt-1">{value}</div>
    </div>
  );
}

function ResultsPanel({ stats, samples }: { stats: { grossWpm: number; netWpm: number; accuracy: number; totalChars: number; correctChars: number; incorrectChars: number; totalErrors: number; elapsedSeconds: number; durationSeconds: number }; samples: { t: number; wpm: number; accuracy: number }[] }) {
  const maxWpm = Math.max(40, ...samples.map((s) => s.wpm), stats.netWpm);
  const points = samples.length > 0 ? samples : [{ t: Math.max(1, stats.elapsedSeconds), wpm: stats.netWpm, accuracy: stats.accuracy }];
  const w = 560;
  const h = 180;
  const pad = { l: 36, r: 16, t: 16, b: 28 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  const maxT = Math.max(stats.durationSeconds, ...points.map((p) => p.t), 1);
  const toX = (t: number) => pad.l + (t / maxT) * iw;
  const toY = (v: number) => pad.t + ih - (v / maxWpm) * ih;
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"} ${toX(p.t).toFixed(1)} ${toY(p.wpm).toFixed(1)}`).join(" ");

  return (
    <div className="rounded-xl border border-blue-100 dark:border-blue-900/40 bg-blue-50/50 dark:bg-blue-950/10 p-5">
      <h3 className="text-lg font-bold">Your results</h3>
      <p className="muted text-sm mt-1">A summary of your typing performance for this test.</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        <StatBox label="Net WPM" value={stats.netWpm.toFixed(1)} accent />
        <StatBox label="Gross WPM" value={stats.grossWpm.toFixed(1)} />
        <StatBox label="Accuracy" value={`${stats.accuracy.toFixed(1)}%`} />
        <StatBox label="Time" value={formatDuration(stats.elapsedSeconds)} />
        <StatBox label="Total chars" value={String(stats.totalChars)} />
        <StatBox label="Correct chars" value={String(stats.correctChars)} />
        <StatBox label="Incorrect chars" value={String(stats.incorrectChars)} />
        <StatBox label="Total errors" value={String(stats.totalErrors)} />
      </div>

      <div className="mt-5">
        <p className="text-sm font-semibold mb-2">Words per minute during the test</p>
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[320px] h-auto" role="img" aria-label="Line chart showing net words per minute over time">
            <rect x="0" y="0" width={w} height={h} fill="transparent" />
            {[0, 0.25, 0.5, 0.75, 1].map((r) => {
              const y = pad.t + ih * r;
              const val = Math.round(maxWpm * (1 - r));
              return (
                <g key={r}>
                  <line x1={pad.l} y1={y} x2={w - pad.r} y2={y} stroke="currentColor" opacity="0.1" />
                  <text x={pad.l - 8} y={y + 4} textAnchor="end" fontSize="10" fill="currentColor" opacity="0.55">{val}</text>
                </g>
              );
            })}
            <path d={line} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {points.map((p, i) => (
              <circle key={i} cx={toX(p.t)} cy={toY(p.wpm)} r="3" fill="#2563eb" />
            ))}
            <text x={w / 2} y={h - 2} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.55">Seconds</text>
          </svg>
        </div>
        <p className="text-xs muted mt-2">The chart shows net WPM sampled during the test.</p>
      </div>
    </div>
  );
}
