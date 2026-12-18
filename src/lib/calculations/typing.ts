export function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function calculateGrossWpm(totalChars: number, elapsedSeconds: number) {
  const minutes = elapsedSeconds / 60;
  if (minutes <= 0) return 0;
  return Math.round((totalChars / 5 / minutes) * 10) / 10;
}

export function calculateNetWpm(correctChars: number, elapsedSeconds: number) {
  const minutes = elapsedSeconds / 60;
  if (minutes <= 0) return 0;
  return Math.max(0, Math.round((correctChars / 5 / minutes) * 10) / 10);
}

export function calculateAccuracy(correctChars: number, totalChars: number) {
  if (totalChars <= 0) return 100;
  return Math.max(0, Math.round((correctChars / totalChars) * 1000) / 10);
}

export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
