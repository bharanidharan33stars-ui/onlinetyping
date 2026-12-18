import { Suspense } from "react";
import { TypingTest } from "@/src/components/typing/TypingTest";
import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";
import Link from "next/link";
import { TypingTestPageClient } from "./TypingTestPageClient";

export const metadata = buildMetadata({
  title: "Free Typing Test – 1, 3, 5 & 10 Minute Tests",
  description: "Take a free typing test online and check your WPM, accuracy, and errors. Choose 1, 3, 5, or 10 minute typing tests. No signup required.",
  path: "/typing-test",
  keywords: ["typing test", "free online typing test", "typing test 1 minute", "typing test 5 minutes", "typing test 10 minutes"],
});

export default function TypingTestPage() {
  return (
    <Suspense fallback={<PageShell title="Free Online Typing Test" description="Measure your typing speed and accuracy with a real-time WPM test. Choose 1, 3, 5, or 10 minutes and start typing." breadcrumbs={[{ label: "Home", href: "/" }, { label: "Typing Test" }]}><div className="card p-8 text-muted">Loading typing test...</div></PageShell>}>
      <TypingTestPageClient />
    </Suspense>
  );
}
