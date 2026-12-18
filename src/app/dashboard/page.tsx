import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";
import { DashboardClient } from "@/src/components/typing/DashboardClient";

export const metadata = buildMetadata({
  title: "Your Typing Progress",
  description: "View your local typing statistics, including average WPM, best speed, accuracy, and recent test history.",
  path: "/dashboard",
  keywords: ["typing progress", "typing statistics", "WPM history"],
});

export default function DashboardPage() {
  return (
    <PageShell
      title="Your Typing Progress"
      description="Track your recent results and see how your typing speed and accuracy improve over time. All data stays on your device."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Progress" }]}
    >
      <DashboardClient />
    </PageShell>
  );
}
