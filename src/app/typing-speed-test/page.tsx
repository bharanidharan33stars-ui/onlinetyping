import { TypingTest } from "@/src/components/typing/TypingTest";
import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Typing Speed Test � Check Your Speed Online",
  description: "Take a free typing speed test to see how fast you type. Get real-time WPM, accuracy, and error tracking in your browser.",
  path: "/typing-speed-test",
  keywords: ["typing speed test", "typing speed", "check typing speed", "free typing speed test"],
});

export default function TypingSpeedTestPage() {
  return (
    <PageShell
      title="Typing Speed Test"
      description="Find out how fast you type with a free online typing speed test. Get instant WPM and accuracy results."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Typing Speed Test" }]}
      actions={<Link href="/wpm-test" className="btn btn-secondary">Try WPM test</Link>}
    >
      <TypingTest modeLabel="Typing speed test" initialDuration={60} category="all" />
      <section className="mt-10 prose max-w-3xl">
        <h2>What is a typing speed test?</h2>
        <p>A typing speed test measures how many words you can type per minute (WPM) while also tracking accuracy. It gives you a clear snapshot of your current skill and helps you see improvement over time.</p>
        <h2>Tips for a better score</h2>
        <ul>
          <li>Keep your eyes on the text, not the keyboard.</li>
          <li>Relax your hands and shoulders.</li>
          <li>Aim for accuracy first; speed will follow.</li>
          <li>Practice daily with short, focused sessions.</li>
        </ul>
        <p>Next step: <Link href="/typing-lessons">learn proper finger placement</Link> or try a <Link href="/paragraph-typing-test">paragraph typing test</Link> for endurance.</p>
      </section>
    </PageShell>
  );
}
