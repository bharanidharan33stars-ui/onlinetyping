"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { TypingTest } from "@/src/components/typing/TypingTest";
import { PageShell } from "@/src/components/ui/PageShell";

export function TypingTestPageClient() {
  const searchParams = useSearchParams();
  const custom = searchParams.get("mode") === "custom";

  return (
    <PageShell
      title={custom ? "Custom Text Typing Test" : "Free Online Typing Test"}
      description={
        custom
          ? "Paste your own text and practice typing exactly what you need — emails, notes, or study material."
          : "Measure your typing speed and accuracy with a real-time WPM test. Choose 1, 3, 5, or 10 minutes and start typing."
      }
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: custom ? "Custom Text Typing Test" : "Typing Test" },
      ]}
      actions={<Link href="/typing-practice" className="btn btn-secondary">Practice mode</Link>}
    >
      <TypingTest
        modeLabel={custom ? "Custom text typing test" : "Typing test"}
        initialDuration={60}
        customTextMode={custom}
        category="all"
      />
      <section className="mt-10 prose max-w-3xl">
        <h2>How this typing test works</h2>
        <p>
          Choose a test duration, start typing the passage, and watch your results update in real time. Your net WPM is based on correctly typed characters, so accuracy matters as much as speed.
        </p>
        <p>
          Want to focus on a specific skill? Try <Link href="/paragraph-typing-test">paragraph typing practice</Link>, <Link href="/number-typing-test">number typing practice</Link>, or <Link href="/english-typing-test">English typing practice</Link>.
        </p>
      </section>
    </PageShell>
  );
}
