"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { buildWordPassage, PRACTICE_WORDS } from "@/src/lib/passages";
import { formatDuration, calculateAccuracy, calculateNetWpm } from "@/src/lib/calculations/typing";
import { Timer, RotateCcw, Trophy, Target, Zap } from "lucide-react";

type Game = "word" | "speed" | "accuracy" | "sentence";

const SENTENCES = [
  "Practice makes progress one sentence at a time.",
  "Keep your eyes on the screen and trust your hands.",
  "Small daily habits create big typing improvements.",
  "Accuracy is the foundation of fast typing.",
  "A calm pace helps you type with confidence.",
  "Good posture makes long typing sessions easier.",
];

function pickWord() {
  const all = [...PRACTICE_WORDS.beginner, ...PRACTICE_WORDS.intermediate];
  return all[Math.floor(Math.random() * all.length)];
}

export function TypingGamesClient() {
  const [game, setGame] = useState<Game>("word");
  return (
    <div className="space-y-6">
      <div className="card p-4 flex flex-wrap gap-2">
        {([
          { id: "word", label: "Word Challenge", icon: Trophy },
          { id: "speed", label: "Speed Challenge", icon: Zap },
          { id: "accuracy", label: "Accuracy Challenge", icon: Target },
          { id: "sentence", label: "Sentence Challenge", icon: Timer },
        ] as const).map((g) => {
          const Icon = g.icon;
          return (
            <button key={g.id} type="button" onClick={() => setGame(g.id)} className={`btn ${game === g.id ? "btn-primary" : "btn-secondary"}`}>
              <Icon size={16} /> {g.label}
            </button>
          );
        })}
      </div>

      {game === "word" && <WordChallenge />}
      {game === "speed" && <SpeedChallenge />}
      {game === "accuracy" && <AccuracyChallenge />}
      {game === "sentence" && <SentenceChallenge />}
    </div>
  );
}

function WordChallenge() {
  const [target, setTarget] = useState("practice");
  useEffect(() => { setTarget(pickWord()); }, []);
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [status, setStatus] = useState<"idle" | "running" | "finished">("idle");
  const [missed, setMissed] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => { if (timerRef.current) window.clearInterval(timerRef.current); }, []);

  const start = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setTarget(pickWord()); setInput(""); setScore(0); setMissed(0); setTimeLeft(60); setStatus("running");
    inputRef.current?.focus();
    const end = Date.now() + 60000;
    timerRef.current = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setTimeLeft(left);
      if (left <= 0) { if (timerRef.current) window.clearInterval(timerRef.current); timerRef.current = null; setStatus("finished"); }
    }, 250);
  };

  const onChange = (v: string) => {
    if (status !== "running") return;
    if (v.endsWith(" ")) {
      const word = v.trim();
      if (word === target) setScore((s) => s + 1);
      else if (word.length > 0) setMissed((m) => m + 1);
      setTarget(pickWord());
      setInput("");
      return;
    }
    setInput(v);
  };

  return (
    <div className="card p-6">
      <h2 className="text-xl font-bold">Word Challenge</h2>
      <p className="muted mt-1">Type the word shown and press space. You have 60 seconds.</p>
      <div className="grid grid-cols-3 gap-3 mt-5">
        <Stat label="Time" value={formatDuration(timeLeft)} />
        <Stat label="Score" value={String(score)} accent />
        <Stat label="Missed" value={String(missed)} />
      </div>
      <div className="mt-6 rounded-xl border border-[var(--border)] bg-slate-50 dark:bg-slate-900/40 p-8 text-center">
        <p className="text-sm muted mb-2">Type this word</p>
        <p className="text-4xl font-extrabold tracking-tight text-[var(--foreground)]">{status === "finished" ? "Time!" : target}</p>
      </div>
      <div className="mt-4 flex gap-3">
        <input
          ref={inputRef}
          className="input text-lg"
          value={input}
          onChange={(e) => onChange(e.target.value)}
          placeholder={status === "idle" ? "Press Start to play" : "Type the word and press space"}
          disabled={status !== "running"}
          autoCapitalize="off" autoCorrect="off" spellCheck={false}
          aria-label="Type the word"
        />
        <button type="button" className="btn btn-primary" onClick={start}><RotateCcw size={16} /> {status === "idle" ? "Start" : "Restart"}</button>
      </div>
      {status === "finished" && <p className="mt-4 text-sm font-medium text-[var(--primary)]">Final score: {score} correct word{score === 1 ? "" : "s"} in 60 seconds.</p>}
    </div>
  );
}

function SpeedChallenge() {
  const [words, setWords] = useState(() => buildWordPassage("intermediate", 40, true));
  const [input, setInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [status, setStatus] = useState<"idle" | "running" | "finished">("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => { if (timerRef.current) window.clearInterval(timerRef.current); }, []);

  const start = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    const w = buildWordPassage("intermediate", 60);
    setWords(w); setInput(""); setTimeLeft(30); setStatus("running");
    inputRef.current?.focus();
    const end = Date.now() + 30000;
    timerRef.current = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setTimeLeft(left);
      if (left <= 0) { if (timerRef.current) window.clearInterval(timerRef.current); timerRef.current = null; setStatus("finished"); }
    }, 250);
  };

  const correctWords = useMemo(() => {
    const typedWords = input.trim().split(/\s+/).filter(Boolean);
    const targetWords = words.split(" ");
    let correct = 0;
    for (let i = 0; i < typedWords.length; i++) {
      if (typedWords[i] === targetWords[i]) correct++;
    }
    return correct;
  }, [input, words]);

  return (
    <div className="card p-6">
      <h2 className="text-xl font-bold">Speed Challenge</h2>
      <p className="muted mt-1">Type as many correct words as you can in 30 seconds.</p>
      <div className="grid grid-cols-3 gap-3 mt-5">
        <Stat label="Time" value={formatDuration(timeLeft)} />
        <Stat label="Correct words" value={String(correctWords)} accent />
        <Stat label="WPM pace" value={status === "running" ? String(Math.round((correctWords / Math.max(1, 30 - timeLeft)) * 60) || 0) : String(correctWords * 2)} />
      </div>
      <div className="mt-5 rounded-xl border border-[var(--border)] bg-slate-50 dark:bg-slate-900/40 p-4 text-base leading-8">
        {words.split(" ").map((w, i) => {
          const typedWords = input.trimEnd().split(/\s+/).filter(Boolean);
          const current = i === typedWords.length && !input.endsWith(" ");
          let cls = "text-slate-400 dark:text-slate-500";
          if (i < typedWords.length) cls = typedWords[i] === w ? "text-emerald-600 dark:text-emerald-400" : "text-red-500";
          if (current) cls += " underline decoration-[var(--primary)]";
          return <span key={i} className={cls}>{w} </span>;
        })}
      </div>
      <div className="mt-4 flex gap-3">
        <input ref={inputRef} className="input" value={input} onChange={(e) => { if (status === "running") setInput(e.target.value); }} disabled={status !== "running"} placeholder={status === "idle" ? "Press Start to play" : "Type here..."} autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label="Type words" />
        <button type="button" className="btn btn-primary" onClick={start}><RotateCcw size={16} /> {status === "idle" ? "Start" : "Restart"}</button>
      </div>
      {status === "finished" && <p className="mt-4 text-sm font-medium text-[var(--primary)]">You typed {correctWords} correct words in 30 seconds ({correctWords * 2} WPM pace).</p>}
    </div>
  );
}

function AccuracyChallenge() {
  const [target, setTarget] = useState(() => buildWordPassage("beginner", 25, true));
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"idle" | "running" | "finished">("idle");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => { if (timerRef.current) window.clearInterval(timerRef.current); }, []);

  const start = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setTarget(buildWordPassage("beginner", 25));
    setInput(""); setElapsed(0); setStartedAt(Date.now()); setStatus("running");
    timerRef.current = window.setInterval(() => {
      setElapsed((e) => e + 1);
    }, 1000);
  };

  const correct = useMemo(() => {
    let c = 0;
    for (let i = 0; i < input.length; i++) if (input[i] === target[i]) c++;
    return c;
  }, [input, target]);
  const accuracy = calculateAccuracy(correct, input.length);
  const netWpm = calculateNetWpm(correct, Math.max(1, elapsed));

  const onChange = (v: string) => {
    if (status !== "running") return;
    const next = v.slice(0, target.length);
    setInput(next);
    if (next.length >= target.length) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
      setStatus("finished");
    }
  };

  return (
    <div className="card p-6">
      <h2 className="text-xl font-bold">Accuracy Challenge</h2>
      <p className="muted mt-1">Type the passage as accurately as possible. Slow and steady wins.</p>
      <div className="grid grid-cols-3 gap-3 mt-5">
        <Stat label="Accuracy" value={`${accuracy.toFixed(1)}%`} accent />
        <Stat label="Errors" value={String(Math.max(0, input.length - correct))} />
        <Stat label="Net WPM" value={netWpm.toFixed(1)} />
      </div>
      <div className="mt-5 rounded-xl border border-[var(--border)] bg-slate-50 dark:bg-slate-900/40 p-4 text-base leading-8 break-words">
        {target.split("").map((ch, i) => {
          let cls = "text-slate-400 dark:text-slate-500";
          if (i < input.length) cls = input[i] === ch ? "text-emerald-600 dark:text-emerald-400" : "text-red-500 bg-red-50 dark:bg-red-950/30";
          return <span key={i} className={cls}>{ch}</span>;
        })}
      </div>
      <div className="mt-4 flex gap-3">
        <textarea className="textarea min-h-[100px]" value={input} onChange={(e) => onChange(e.target.value)} disabled={status !== "running"} placeholder={status === "idle" ? "Press Start to play" : "Type carefully..."} autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label="Type for accuracy" />
      </div>
      <div className="mt-3"><button type="button" className="btn btn-primary" onClick={start}><RotateCcw size={16} /> {status === "idle" ? "Start" : "Restart"}</button></div>
      {status === "finished" && <p className="mt-4 text-sm font-medium text-[var(--primary)]">Finished! Accuracy: {accuracy.toFixed(1)}% with {Math.max(0, input.length - correct)} errors.</p>}
    </div>
  );
}

function SentenceChallenge() {
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<"idle" | "running" | "finished">("idle");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<number | null>(null);
  const target = SENTENCES[index % SENTENCES.length];

  useEffect(() => () => { if (timerRef.current) window.clearInterval(timerRef.current); }, []);

  const start = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setIndex(0); setInput(""); setScore(0); setElapsed(0); setStatus("running"); setStartedAt(Date.now());
    timerRef.current = window.setInterval(() => setElapsed((e) => e + 1), 1000);
  };

  const onChange = (v: string) => {
    if (status !== "running") return;
    setInput(v);
    if (v === target) {
      const nextScore = score + 1;
      setScore(nextScore);
      setInput("");
      if (nextScore >= SENTENCES.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setStatus("finished");
      } else {
        setIndex((i) => i + 1);
      }
    }
  };

  const correct = useMemo(() => { let c = 0; for (let i = 0; i < input.length; i++) if (input[i] === target[i]) c++; return c; }, [input, target]);
  const accuracy = calculateAccuracy(correct, input.length);

  return (
    <div className="card p-6">
      <h2 className="text-xl font-bold">Sentence Challenge</h2>
      <p className="muted mt-1">Type each sentence exactly. Complete all {SENTENCES.length} sentences as quickly and accurately as you can.</p>
      <div className="grid grid-cols-3 gap-3 mt-5">
        <Stat label="Progress" value={`${score}/${SENTENCES.length}`} accent />
        <Stat label="Time" value={formatDuration(elapsed)} />
        <Stat label="Accuracy" value={`${accuracy.toFixed(0)}%`} />
      </div>
      <div className="mt-5 rounded-xl border border-[var(--border)] bg-slate-50 dark:bg-slate-900/40 p-4">
        <p className="text-sm muted mb-2">Sentence {Math.min(score + 1, SENTENCES.length)} of {SENTENCES.length}</p>
        <p className="text-lg leading-8">
          {target.split("").map((ch, i) => {
            let cls = "text-slate-400 dark:text-slate-500";
            if (i < input.length) cls = input[i] === ch ? "text-emerald-600 dark:text-emerald-400" : "text-red-500 bg-red-50 dark:bg-red-950/30";
            return <span key={i} className={cls}>{ch}</span>;
          })}
        </p>
      </div>
      <div className="mt-4 flex gap-3">
        <input className="input" value={input} onChange={(e) => onChange(e.target.value)} disabled={status !== "running"} placeholder={status === "idle" ? "Press Start to play" : "Type the sentence exactly..."} autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label="Type the sentence" />
        <button type="button" className="btn btn-primary" onClick={start}><RotateCcw size={16} /> {status === "idle" ? "Start" : "Restart"}</button>
      </div>
      {status === "finished" && <p className="mt-4 text-sm font-medium text-[var(--primary)]">Nice work! You completed all sentences in {formatDuration(elapsed)}.</p>}
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white dark:bg-slate-900/30 px-4 py-3">
      <div className={`stat-value ${accent ? "text-[var(--primary)]" : ""}`}>{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
