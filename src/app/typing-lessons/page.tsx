import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";
import { LessonsClient } from "@/src/components/typing/LessonsClient";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Typing Lessons � Learn Touch Typing Step by Step",
  description: "Learn touch typing with structured beginner, intermediate, and advanced lessons. Practice home row, punctuation, numbers, and more.",
  path: "/typing-lessons",
  keywords: ["typing lessons", "learn to type", "touch typing lessons", "typing practice for beginners"],
});

export default function TypingLessonsPage() {
  return (
    <PageShell
      title="Typing Lessons"
      description="Learn touch typing step by step. Start with the home row, then build speed with punctuation, numbers, and longer text."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Typing Lessons" }]}
      actions={<Link href="/typing-practice" className="btn btn-secondary">Free practice</Link>}
    >
      <LessonsClient />
      <section className="mt-10 prose max-w-3xl">
        <h2>How to use these lessons</h2>
        <p>Start at the beginner level and move forward when you feel comfortable. Focus on accuracy first�speed comes naturally once your fingers know where the keys are.</p>
        <p>After a lesson, test yourself with the <Link href="/typing-test">free typing test</Link> or build endurance with a <Link href="/paragraph-typing-test">paragraph typing test</Link>.</p>
      </section>
    </PageShell>
  );
}
