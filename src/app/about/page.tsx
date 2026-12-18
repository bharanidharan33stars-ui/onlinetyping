import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "About TypeMaster",
  description: "Learn about TypeMaster, a free online typing test and practice platform built to help people type faster and more accurately.",
  path: "/about",
  keywords: ["about TypeMaster", "typing practice website", "free typing test"],
});

export default function AboutPage() {
  return (
    <PageShell
      title="About TypeMaster"
      description="TypeMaster is a free online typing platform built to help you measure your speed, improve accuracy, and practice with confidence."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
    >
      <div className="prose max-w-3xl">
        <h2>Our mission</h2>
        <p>TypeMaster was created to make typing practice simple, accessible, and genuinely useful. Whether you are a student, a job seeker, a professional, or someone who just wants to type more comfortably, you can practice here for free�no account required.</p>

        <h2>What you can do on TypeMaster</h2>
        <ul>
          <li>Take a <Link href="/typing-test">free typing test</Link> in 1, 3, 5, or 10 minutes.</li>
          <li>Check your <Link href="/wpm-test">words per minute (WPM)</Link> and accuracy.</li>
          <li>Practice with <Link href="/typing-practice">targeted drills</Link> for English, paragraphs, and numbers.</li>
          <li>Learn touch typing with step-by-step <Link href="/typing-lessons">typing lessons</Link>.</li>
          <li>Build confidence with fun <Link href="/typing-games">typing games</Link>.</li>
        </ul>

        <h2>How we calculate results</h2>
        <p>We use a standard typing formula: one word equals 5 characters. Gross WPM measures total typing, Net WPM measures correct typing, and accuracy shows how precise you were. You can see the full formula on our <Link href="/wpm-test">WPM test page</Link>.</p>

        <h2>Privacy-first by design</h2>
        <p>TypeMaster runs in your browser. Your typing history and preferences are stored locally on your device using localStorage, not on our servers. You can clear your history at any time from the <Link href="/dashboard">progress dashboard</Link>.</p>

        <h2>Built for a global audience</h2>
        <p>TypeMaster is designed for English-speaking learners around the world, including users in India, the United States, the UK, Canada, Australia, and beyond. The goal is simple: help you type faster and more accurately with tools that just work.</p>
      </div>
    </PageShell>
  );
}
