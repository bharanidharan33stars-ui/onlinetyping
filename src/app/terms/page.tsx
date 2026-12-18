import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Terms and Conditions",
  description: "Read the terms and conditions for using TypeMaster's free online typing test and practice tools.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <PageShell
      title="Terms and Conditions"
      description="The rules and guidelines for using TypeMaster."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms and Conditions" }]}
    >
      <div className="prose max-w-3xl">
        <p><strong>Last updated:</strong> March 1, 2026</p>
        <h2>Acceptance of terms</h2>
        <p>By accessing and using TypeMaster, you agree to these Terms and Conditions. If you do not agree, please do not use the site.</p>
        <h2>Use of the service</h2>
        <p>TypeMaster provides free online typing tests, practice tools, lessons, and games for personal and educational use. You may use the site for lawful purposes only.</p>
        <h2>No account required</h2>
        <p>You do not need to create an account to use TypeMaster. Some preferences and progress are stored locally in your browser on your device.</p>
        <h2>Intellectual property</h2>
        <p>The design, content, and code of TypeMaster are owned by TypeMaster unless otherwise stated. You may not copy, reproduce, or redistribute substantial parts of the site without permission.</p>
        <h2>Availability</h2>
        <p>We aim to keep TypeMaster available and reliable, but we do not guarantee uninterrupted access. Features may be updated, changed, or removed at any time.</p>
        <h2>Disclaimer of warranties</h2>
        <p>TypeMaster is provided �as is� and �as available� without warranties of any kind. We do not guarantee that the site will be error-free or that results will meet any specific requirement.</p>
        <h2>Limitation of liability</h2>
        <p>To the fullest extent permitted by law, TypeMaster shall not be liable for any indirect, incidental, or consequential damages arising from your use of the site.</p>
        <h2>Changes to these terms</h2>
        <p>We may update these Terms from time to time. Continued use of the site after changes means you accept the updated terms.</p>
        <h2>Contact</h2>
        <p>Questions about these terms? Email <a href="mailto:hello@typemaster.online">hello@typemaster.online</a>.</p>
      </div>
    </PageShell>
  );
}
