import { TypingTest } from "@/src/components/typing/TypingTest";
import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "WPM Test � Words Per Minute Calculator",
  description: "Take a free WPM test to calculate your words per minute and typing accuracy. Simple, accurate, and works in your browser.",
  path: "/wpm-test",
  keywords: ["WPM test", "words per minute test", "words per minute calculator", "typing WPM"],
});

export default function WpmTestPage() {
  return (
    <PageShell
      title="WPM Test (Words Per Minute)"
      description="Calculate your typing speed in words per minute. See gross WPM, net WPM, and accuracy with a transparent formula."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "WPM Test" }]}
      actions={<Link href="/typing-test" className="btn btn-secondary">Full typing test</Link>}
    >
      <TypingTest modeLabel="WPM test" initialDuration={60} category="all" />
      <section className="mt-10 prose max-w-3xl">
        <h2>How WPM is calculated</h2>
        <p>We use the standard typing formula where one word equals 5 characters:</p>
        <ul>
          <li><strong>Gross WPM</strong> = (Total characters typed � 5) � Minutes</li>
          <li><strong>Net WPM</strong> = (Correct characters � 5) � Minutes</li>
          <li><strong>Accuracy</strong> = (Correct characters � Total characters typed) � 100</li>
        </ul>
        <p>Net WPM is the most useful number for everyday work because it reflects speed you can actually rely on. Learn more in our <Link href="/typing-speed-test">typing speed test guide</Link>.</p>
      </section>
    </PageShell>
  );
}
