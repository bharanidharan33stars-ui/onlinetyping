import { TypingTest } from "@/src/components/typing/TypingTest";
import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Online Typing Practice � Improve Speed & Accuracy",
  description: "Practice typing online with beginner, intermediate, and advanced exercises. Improve your WPM and accuracy with free browser-based drills.",
  path: "/typing-practice",
  keywords: ["online typing practice", "typing practice", "typing accuracy test", "typing practice for beginners"],
});

export default function TypingPracticePage() {
  return (
    <PageShell
      title="Online Typing Practice"
      description="Build speed and accuracy with focused typing practice. Choose a level, pick a duration, and practice at your own pace."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Typing Practice" }]}
      actions={<Link href="/typing-lessons" className="btn btn-secondary">Structured lessons</Link>}
    >
      <div className="grid gap-6">
        <div className="card p-5">
          <h2 className="text-lg font-semibold">Practice modes</h2>
          <p className="muted text-sm mt-1">Pick a mode that matches your goal.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/english-typing-test" className="btn btn-secondary">English typing</Link>
            <Link href="/paragraph-typing-test" className="btn btn-secondary">Paragraph practice</Link>
            <Link href="/number-typing-test" className="btn btn-secondary">Numbers & symbols</Link>
            <Link href="/typing-test?mode=custom" className="btn btn-secondary">Custom text</Link>
          </div>
        </div>

        <TypingTest modeLabel="Typing practice" initialDuration={180} category="all" />

        <section className="prose max-w-3xl">
          <h2>How to practice effectively</h2>
          <p>Good practice is consistent and focused. Start with a comfortable pace where you can keep accuracy above 95%. As your fingers learn the patterns, your speed will increase naturally.</p>
          <ul>
            <li><strong>Beginner:</strong> short words and simple sentences, focus on home row.</li>
            <li><strong>Intermediate:</strong> longer sentences with punctuation and capitals.</li>
            <li><strong>Advanced:</strong> paragraphs, numbers, and symbols for real-world typing.</li>
          </ul>
          <p>Track your progress on your <Link href="/dashboard">local progress dashboard</Link>.</p>
        </section>
      </div>
    </PageShell>
  );
}
