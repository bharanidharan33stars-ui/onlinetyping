import { TypingTest } from "@/src/components/typing/TypingTest";
import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Number Typing Test � Practice Numbers & Symbols",
  description: "Practice typing numbers, symbols, and real-world data. Improve accuracy for data entry and everyday work with a free online test.",
  path: "/number-typing-test",
  keywords: ["number typing test", "number typing practice", "typing numbers", "data entry typing practice"],
});

export default function NumberTypingTestPage() {
  return (
    <PageShell
      title="Number Typing Test"
      description="Build confidence typing numbers, symbols, and real-world data like prices, dates, and email addresses."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Number Typing Test" }]}
      actions={<Link href="/typing-practice" className="btn btn-secondary">More practice</Link>}
    >
      <TypingTest modeLabel="Number typing test" initialDuration={60} category="numbers" />
      <section className="mt-10 prose max-w-3xl">
        <h2>Why number typing matters</h2>
        <p>Many jobs require accurate number entry for invoices, spreadsheets, and forms. Practicing numbers and symbols helps you work faster without losing accuracy.</p>
        <p>For general speed, take the <Link href="/typing-speed-test">typing speed test</Link>. To build fundamentals, try our <Link href="/typing-lessons">typing lessons</Link>.</p>
      </section>
    </PageShell>
  );
}
