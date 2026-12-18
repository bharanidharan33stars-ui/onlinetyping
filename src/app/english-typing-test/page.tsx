import { TypingTest } from "@/src/components/typing/TypingTest";
import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "English Typing Test � Practice English Typing Online",
  description: "Practice English typing online with real sentences and common words. Improve your typing speed and accuracy for free.",
  path: "/english-typing-test",
  keywords: ["English typing test", "English typing practice", "typing practice English", "online English typing"],
});

export default function EnglishTypingTestPage() {
  return (
    <PageShell
      title="English Typing Test"
      description="Practice typing in English with clear, everyday sentences. Build speed and accuracy with real-time feedback."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "English Typing Test" }]}
      actions={<Link href="/paragraph-typing-test" className="btn btn-secondary">Paragraph practice</Link>}
    >
      <TypingTest modeLabel="English typing test" initialDuration={60} category="english" />
      <section className="mt-10 prose max-w-3xl">
        <h2>Practice English typing the smart way</h2>
        <p>Typing common English words and sentences helps your fingers learn frequent letter patterns. This makes everyday writing�emails, messages, and assignments�faster and more comfortable.</p>
        <p>If you are just starting out, try our <Link href="/typing-lessons">typing lessons</Link> to learn proper finger placement before pushing for speed.</p>
      </section>
    </PageShell>
  );
}
