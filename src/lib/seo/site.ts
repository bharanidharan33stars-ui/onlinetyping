export const SITE_NAME = "TypeMaster";
export const SITE_TAGLINE = "Free Online Typing Test & Practice Tool";
export const SITE_DESCRIPTION =
  "TypeMaster is a free online typing test and practice platform to measure WPM, improve accuracy, and build typing confidence with lessons and games.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://typemaster.online";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/typing-test", label: "Typing Test" },
  { href: "/typing-practice", label: "Practice" },
  { href: "/typing-lessons", label: "Typing Lessons" },
  { href: "/typing-games", label: "Typing Games" },
  { href: "/about", label: "About" },
] as const;

export const TOOL_LINKS = [
  { href: "/typing-test", label: "Free Typing Test" },
  { href: "/wpm-test", label: "WPM Calculator" },
  { href: "/typing-speed-test", label: "Typing Speed Test" },
  { href: "/typing-practice", label: "Typing Accuracy Test" },
  { href: "/english-typing-test", label: "English Typing Practice" },
  { href: "/number-typing-test", label: "Number Typing Practice" },
  { href: "/paragraph-typing-test", label: "Paragraph Typing Practice" },
  { href: "/typing-test?mode=custom", label: "Custom Text Typing Test" },
] as const;
