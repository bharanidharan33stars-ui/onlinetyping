"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getResults, clearResults, getLessonProgress, resetLessonProgress } from "@/src/lib/storage";
import { formatDuration } from "@/src/lib/calculations/typing";
import { LESSONS } from "@/src/data/lessons";
import { BarChart3, Clock, Target, Trophy, Trash2, RotateCcw, BookOpen } from "lucide-react";

type Result = ReturnType<typeof getResults>[number];

export function DashboardClient() {
  const [results, setResults] = useState<Result[]>([]);
  const [lessons, setLessons] = useState<string[]>([]);

  const load = () => {
    setResults(getResults());
    setLessons(getLessonProgress());
  };

  useEffect(() => { load(); }, []);

  const stats = useMemo(() => {
    const totalTests = results.length;
    const avgWpm = totalTests ? results.reduce((a, r) => a + r.netWpm, 0) / totalTests : 0;
    const bestWpm = totalTests ? Math.max(...results.map((r) => r.netWpm)) : 0;
    const avgAcc = totalTests ? results.reduce((a, r) => a + r.accuracy, 0) / totalTests : 0;
    const practiceTime = results.reduce((a, r) => a + r.elapsedSeconds, 0);
    return { totalTests, avgWpm, bestWpm, avgAcc, practiceTime };
  }, [results]);

  const onClearHistory = () => {
    if (!window.confirm("Clear all saved typing test history from this device?")) return;
    clearResults();
    load();
  };

  const onResetAll = () => {
    if (!window.confirm("Reset all local statistics and lesson progress on this device?")) return;
    clearResults();
    resetLessonProgress();
    load();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard icon={<BarChart3 size={20} />} label="Tests completed" value={String(stats.totalTests)} />
        <StatCard icon={<Target size={20} />} label="Average WPM" value={stats.avgWpm.toFixed(1)} accent />
        <StatCard icon={<Trophy size={20} />} label="Best WPM" value={stats.bestWpm.toFixed(1)} />
        <StatCard icon={<Target size={20} />} label="Average accuracy" value={`${stats.avgAcc.toFixed(1)}%`} />
        <StatCard icon={<Clock size={20} />} label="Practice time" value={formatDuration(stats.practiceTime)} />
      </div>

      <div className="card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold">Local progress</h2>
            <p className="text-sm muted mt-1">Your history is stored locally on this device using your browser. It is not sent to a server.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-secondary" onClick={onClearHistory}><Trash2 size={16} /> Clear history</button>
            <button type="button" className="btn btn-ghost text-red-600 dark:text-red-400" onClick={onResetAll}><RotateCcw size={16} /> Reset statistics</button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Recent typing tests</h2>
          <p className="text-sm muted mt-1">Your latest results (up to 50 saved).</p>
          {results.length === 0 ? (
            <div className="mt-6 py-10 text-center border border-dashed border-[var(--border)] rounded-xl">
              <p className="font-medium">No tests yet</p>
              <p className="text-sm muted mt-1">Take a typing test and your results will appear here.</p>
              <Link href="/typing-test" className="btn btn-primary mt-4">Start a typing test</Link>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[var(--muted)] border-b border-[var(--border)]">
                    <th className="py-2 pr-3 font-semibold">Date</th>
                    <th className="py-2 pr-3 font-semibold">Mode</th>
                    <th className="py-2 pr-3 font-semibold">Net WPM</th>
                    <th className="py-2 pr-3 font-semibold">Accuracy</th>
                    <th className="py-2 font-semibold">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {results.slice(0, 10).map((r) => (
                    <tr key={r.id} className="border-b border-[var(--border)] last:border-0">
                      <td className="py-2.5 pr-3 text-[var(--muted)] whitespace-nowrap">{new Date(r.date).toLocaleDateString()}</td>
                      <td className="py-2.5 pr-3">{r.mode}</td>
                      <td className="py-2.5 pr-3 font-semibold text-[var(--primary)]">{r.netWpm.toFixed(1)}</td>
                      <td className="py-2.5 pr-3">{r.accuracy.toFixed(1)}%</td>
                      <td className="py-2.5 text-[var(--muted)]">{formatDuration(r.elapsedSeconds)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <BookOpen size={20} className="text-[var(--primary)]" />
            <h2 className="text-lg font-semibold">Lesson progress</h2>
          </div>
          <p className="text-sm muted mt-1">{lessons.length} of {LESSONS.length} lessons marked complete.</p>
          <div className="mt-4 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
            <div className="h-full bg-[var(--primary)]" style={{ width: `${LESSONS.length ? (lessons.length / LESSONS.length) * 100 : 0}%` }} />
          </div>
          <ul className="mt-4 space-y-2">
            {LESSONS.slice(0, 8).map((l) => {
              const done = lessons.includes(l.id);
              return (
                <li key={l.id} className="flex items-center justify-between gap-3 text-sm">
                  <span className={done ? "text-[var(--foreground)]" : "muted"}>{l.title}</span>
                  <span className={done ? "text-emerald-600 font-medium" : "text-[var(--muted)]"}>{done ? "Done" : "Not yet"}</span>
                </li>
              );
            })}
          </ul>
          {LESSONS.length > 8 && <p className="text-xs muted mt-3">And {LESSONS.length - 8} more lessons...</p>}
          <Link href="/typing-lessons" className="btn btn-secondary mt-5">Go to lessons</Link>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: string; accent?: boolean }) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 text-[var(--muted)]">{icon}<span className="text-xs font-semibold uppercase tracking-wide">{label}</span></div>
      <div className={`mt-2 text-2xl font-extrabold ${accent ? "text-[var(--primary)]" : ""}`}>{value}</div>
    </div>
  );
}
