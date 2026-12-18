import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Disclaimer",
  description: "Disclaimer for TypeMaster's free online typing test, WPM calculations, and educational content.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <PageShell
      title="Disclaimer"
      description="Important information about the use of TypeMaster and its typing results."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]}
    >
      <div className="prose max-w-3xl">
        <p><strong>Last updated:</strong> March 1, 2026</p>
        <h2>General information</h2>
        <p>TypeMaster provides typing tests and educational content for general practice and informational purposes only. While we aim to be accurate and helpful, we make no guarantees about completeness, reliability, or suitability for a particular purpose.</p>
        <h2>Typing scores and results</h2>
        <p>WPM and accuracy scores are calculated using standard formulas described on the site. Results can vary based on device, keyboard, passage length, and testing conditions. TypeMaster scores are for practice and self-assessment and may not match results from other platforms or official examinations.</p>
        <h2>No professional advice</h2>
        <p>Content on this site is not professional, legal, hiring, or medical advice. For workplace or exam requirements, refer to the relevant official guidelines.</p>
        <h2>External links</h2>
        <p>If we link to external websites, we do not control their content and are not responsible for it.</p>
        <h2>Contact</h2>
        <p>If you have questions about this disclaimer, contact <a href="mailto:hello@typemaster.online">hello@typemaster.online</a>.</p>
      </div>
    </PageShell>
  );
}
