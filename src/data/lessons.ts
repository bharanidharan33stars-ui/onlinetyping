import type { Lesson } from "@/src/types";

export const LESSONS: Lesson[] = [
  { id: "b-home-row", level: "beginner", title: "Home row basics", focus: "asdf jkl;", description: "Learn the home row keys where your fingers rest.", text: "asdf jkl; asdf jkl; aa ss dd ff jj kk ll ;; asdf jkl; sad lad fad jak fall" },
  { id: "b-left-hand", level: "beginner", title: "Left hand placement", focus: "Left hand keys", description: "Practice smooth movement with your left hand.", text: "asdf asdf qwer zxcv as we sad lad fast fact wave vase craft" },
  { id: "b-right-hand", level: "beginner", title: "Right hand placement", focus: "Right hand keys", description: "Build confidence with your right hand keys.", text: "jkl; jkl; uiop nm,. jo ki lo ;p hill jill milk look join noon" },
  { id: "b-basic-words", level: "beginner", title: "Basic words", focus: "Common words", description: "Type simple common words with accuracy.", text: "the and you for with this that have from they time work good make know just like your more when" },
  { id: "i-top-row", level: "intermediate", title: "Top row reach", focus: "qwertyuiop", description: "Reach to the top row without losing home position.", text: "quiet power type write quote wire rope your tower query pretty power typewriter" },
  { id: "i-bottom-row", level: "intermediate", title: "Bottom row control", focus: "zxcvbnm", description: "Practice controlled movement to the bottom row.", text: "zinc mix cab van ban man calm zoom extra move carbon common" },
  { id: "i-capitals", level: "intermediate", title: "Capital letters", focus: "Shift key", description: "Use the Shift key smoothly for capital letters.", text: "Alice went to London. David and Maria met on Friday. Practice makes Progress." },
  { id: "i-punctuation", level: "intermediate", title: "Punctuation practice", focus: ".,?!'", description: "Type punctuation clearly and confidently.", text: "Hello, world! Are you ready? Let's practice typing, one step at a time. Keep going." },
  { id: "a-numbers", level: "advanced", title: "Numbers row", focus: "1234567890", description: "Build speed with numbers for real-world tasks.", text: "Call 555 0192 or 555 0134. The code is 2048 and the year is 2026. Add 10 and 25." },
  { id: "a-symbols", level: "advanced", title: "Symbols and data", focus: "Symbols", description: "Practice common symbols used in emails and forms.", text: "Email: hello@example.com (support). Price: $49.99 + 8% tax = $53.99. Use #tag & save 10%!" },
  { id: "a-paragraphs", level: "advanced", title: "Long paragraph flow", focus: "Endurance", description: "Maintain accuracy across a longer passage.", text: "Consistent typing practice builds both speed and confidence. Focus on accuracy first, keep a steady rhythm, and let your skills grow with each session you complete." },
  { id: "a-speed", level: "advanced", title: "Speed improvement drill", focus: "Speed", description: "Push your pace while staying accurate.", text: "Stay relaxed and keep moving forward. Smooth motion beats rushed bursts. Trust your practice and let your speed rise naturally." },
];

export const LESSON_LEVELS = [
  { level: "beginner" as const, title: "Beginner", description: "Start with keyboard basics and home row confidence." },
  { level: "intermediate" as const, title: "Intermediate", description: "Expand to all rows, capitals, and punctuation." },
  { level: "advanced" as const, title: "Advanced", description: "Handle numbers, symbols, and longer real-world text." },
];
