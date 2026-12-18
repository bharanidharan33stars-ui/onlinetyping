export type StoredResult = {
  id: string;
  date: string;
  mode: string;
  passageLabel: string;
  grossWpm: number;
  netWpm: number;
  accuracy: number;
  totalChars: number;
  correctChars: number;
  incorrectChars: number;
  totalErrors: number;
  elapsedSeconds: number;
  durationSeconds: number;
};

const RESULTS_KEY = "typemaster_results_v1";
const LESSONS_KEY = "typemaster_lessons_v1";
const SETTINGS_KEY = "typemaster_settings_v1";

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;
  try { return JSON.parse(value) as T; } catch { return fallback; }
}

export function getResults(): StoredResult[] {
  if (typeof window === "undefined") return [];
  return safeParse<StoredResult[]>(localStorage.getItem(RESULTS_KEY), []);
}

export function saveResult(result: StoredResult) {
  const results = getResults();
  results.unshift(result);
  localStorage.setItem(RESULTS_KEY, JSON.stringify(results.slice(0, 50)));
}

export function clearResults() {
  localStorage.removeItem(RESULTS_KEY);
}

export function getLessonProgress(): string[] {
  if (typeof window === "undefined") return [];
  return safeParse<string[]>(localStorage.getItem(LESSONS_KEY), []);
}

export function markLessonComplete(id: string) {
  const done = new Set(getLessonProgress());
  done.add(id);
  localStorage.setItem(LESSONS_KEY, JSON.stringify([...done]));
}

export function resetLessonProgress() {
  localStorage.removeItem(LESSONS_KEY);
}

export type StoredSettings = { theme?: "light" | "dark" | "system"; defaultDuration?: number; sound?: boolean };
export function getSettings(): StoredSettings {
  if (typeof window === "undefined") return {};
  return safeParse<StoredSettings>(localStorage.getItem(SETTINGS_KEY), {});
}
export function saveSettings(patch: StoredSettings) {
  const next = { ...getSettings(), ...patch };
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
}
