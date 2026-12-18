import { TypingTest } from "@/src/components/typing/TypingTest";
import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Paragraph Typing Test � Practice Typing Long Paragraphs",
  description: "Take a paragraph typing test to build endurance and steady speed. Practice typing longer text with live WPM and accuracy.",
  path: "/paragraph-typing-test",
  keywords: ["paragraph typing test", "paragraph typing practice", "long typing test", "typing endurance"],
});

export default function ParagraphTypingTestPage() {
  return (
    <PageShell
      title="Paragraph Typing Test"
      description="Practice typing longer paragraphs to build endurance, rhythm, and consistent accuracy."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Paragraph Typing Test" }]}
      actions={<Link href="/typing-test" className="btn btn-secondary">Standard typing test</Link>}
    >
      <TypingTest modeLabel="Paragraph typing test" initialDuration={300} category="paragraph" />
      <section className="mt-10 prose max-w-3xl">
        <h2>Why practice with paragraphs?</h2>
        <p>Paragraph typing helps you maintain focus over longer periods. It trains rhythm and consistency�two skills that matter for real work like writing reports, emails, and study notes.</p>
        <p>For a shorter challenge, try the <Link href="/typing-test">1-minute typing test</Link>. For data-entry practice, use the <Link href="/number-typing-test">number typing test</Link>.</p>
      </section>
    </PageShell>
  );
}
