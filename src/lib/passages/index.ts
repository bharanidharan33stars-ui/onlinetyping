import type { TypingPassage, TestDuration } from "@/src/types";

export const GENERAL_PASSAGES: TypingPassage[] = [
  { id: "g1", category: "general", difficulty: "beginner", label: "Daily practice", text: "Typing is a skill that grows with calm and steady practice. Sit comfortably, keep your eyes on the text, and let your fingers learn the rhythm of each word." },
  { id: "g2", category: "general", difficulty: "beginner", label: "Focus and flow", text: "Good typing starts with accuracy. When you focus on pressing the right keys, your speed improves naturally over time and your confidence grows with every session." },
  { id: "g3", category: "general", difficulty: "intermediate", label: "Workday habits", text: "A clear desk, a relaxed posture, and a simple daily routine can make typing practice more enjoyable. Small improvements each day lead to noticeable progress in a few weeks." },
  { id: "g4", category: "general", difficulty: "intermediate", label: "Steady progress", text: "Many people try to type faster by rushing, but the best results come from smooth and consistent movement. Accuracy builds trust in your fingers, and speed follows close behind." },
  { id: "g5", category: "general", difficulty: "advanced", label: "Professional writing", text: "Professional communication often depends on clear writing and quick responses. When you can type comfortably without looking at the keyboard, you free your mind to focus on ideas, tone, and detail." },
  { id: "g6", category: "general", difficulty: "advanced", label: "Confidence at work", text: "Whether you are writing emails, preparing notes, or taking an online exam, reliable typing skills save time and reduce stress. Practice with real sentences to build speed that lasts." },
];

export const ENGLISH_PASSAGES: TypingPassage[] = [
  { id: "e1", category: "english", label: "Simple English", text: "Learning to type in English is easier when you practice common words every day. Read the sentence, understand it, and then type it with care and attention." },
  { id: "e2", category: "english", label: "Everyday English", text: "The quick brown fox jumps over the lazy dog. This classic sentence uses many letters of the alphabet and is useful for warming up your fingers before a longer test." },
  { id: "e3", category: "english", label: "Clear communication", text: "Clear writing helps people understand your message the first time. Practice typing full sentences so your hands learn common word patterns and punctuation." },
];

export const PARAGRAPH_PASSAGES: TypingPassage[] = [
  { id: "p1", category: "paragraph", label: "Long paragraph", text: "Typing practice works best when it feels purposeful. Choose a quiet place, place your feet flat on the floor, and keep your wrists relaxed above the keyboard. Start with a short test to warm up, then move to a longer paragraph where you can settle into a steady rhythm. If you make a mistake, notice it, correct it when needed, and continue without losing your focus. Over time, your hands will remember common letter patterns and your speed will grow in a natural way." },
  { id: "p2", category: "paragraph", label: "Productivity", text: "Strong typing skills support almost every kind of digital work. Students use them to take notes and complete assignments. Professionals rely on them for emails, reports, and messages. Even a small increase in words per minute can save many hours across a year. The key is consistent practice. A few minutes of focused typing each day is more effective than a long session once in a while." },
];

export const NUMBER_PASSAGES: TypingPassage[] = [
  { id: "n1", category: "numbers", label: "Numbers and symbols", text: "Order 2048 was placed on 15 March 2026. The total was $129.50, including 8% tax. Please call +1 555 013 2048 or email support@example.com before 5:30 PM." },
  { id: "n2", category: "numbers", label: "Data entry", text: "Invoice #A-1042: 36 units at $4.75 each = $171.00. Discount 10% (-$17.10). Final amount: $153.90. Reference code: ZX-90-27-14. Delivery window: 09:00 - 11:30." },
];

export const PRACTICE_WORDS = {
  beginner: [
    "the","and","you","for","with","this","that","have","from","they","time","work","good","make","know","just","like","your","more","when","type","home","hand","left","right","learn","fast","slow","keep","calm"
  ],
  intermediate: [
    "practice","keyboard","accuracy","speed","lesson","focus","steady","rhythm","finger","letter","common","sentence","improve","progress","result","minute","typing","comfort","screen","habit"
  ],
  advanced: [
    "confidence","productivity","performance","consistency","professional","communication","concentration","familiarity","measurement","improvement","efficiency","discipline","precision","technique","development"
  ],
};

export const ALL_PASSAGES = [
  ...GENERAL_PASSAGES,
  ...ENGLISH_PASSAGES,
  ...PARAGRAPH_PASSAGES,
  ...NUMBER_PASSAGES,
];

export function getPassagesByCategory(category: TypingPassage["category"]) {
  return ALL_PASSAGES.filter((p) => p.category === category);
}

export function getRandomPassage(category: TypingPassage["category"] | "all" = "all", difficulty?: "beginner"|"intermediate"|"advanced", deterministic = false) {
  const pool = (category === "all" ? GENERAL_PASSAGES : getPassagesByCategory(category)).filter((p) => !difficulty || p.difficulty === difficulty);
  const list = pool.length ? pool : (category === "all" ? GENERAL_PASSAGES : getPassagesByCategory(category));
  if (deterministic) return list[0] ?? GENERAL_PASSAGES[0];
  return list[Math.floor(Math.random() * list.length)] ?? GENERAL_PASSAGES[0];
}

export function buildWordPassage(level: keyof typeof PRACTICE_WORDS, count = 60, deterministic = false) {
  const words = PRACTICE_WORDS[level];
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const idx = deterministic ? (i * 7 + 3) % words.length : Math.floor(Math.random() * words.length);
    out.push(words[idx]);
  }
  return out.join(" ");
}

export function durationLabel(d: TestDuration) {
  return d === 60 ? "1 minute" : d === 180 ? "3 minutes" : d === 300 ? "5 minutes" : "10 minutes";
}
