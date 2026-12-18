import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";
import { TypingGamesClient } from "@/src/components/typing/TypingGamesClient";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Free Typing Games � Practice Speed and Accuracy",
  description: "Play free typing games to build speed and accuracy. Try word, speed, accuracy, and sentence challenges right in your browser.",
  path: "/typing-games",
  keywords: ["typing games", "free typing games", "typing practice games", "typing speed game"],
});

export default function TypingGamesPage() {
  return (
    <PageShell
      title="Typing Games"
      description="Make practice fun. Play quick typing games to build speed, accuracy, and confidence."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Typing Games" }]}
      actions={<Link href="/typing-test" className="btn btn-secondary">Take a typing test</Link>}
    >
      <TypingGamesClient />
      <section className="mt-10 prose max-w-3xl">
        <h2>Practice with purpose</h2>
        <p>Typing games are a fun way to warm up or add variety to your routine. For measurable progress, combine games with a regular <Link href="/typing-test">typing speed test</Link> and structured <Link href="/typing-lessons">typing lessons</Link>.</p>
      </section>
    </PageShell>
  );
}
