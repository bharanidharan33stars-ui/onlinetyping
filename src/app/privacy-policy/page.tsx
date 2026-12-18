import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Read TypeMaster's privacy policy to understand how we handle data, local storage, and analytics preferences.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <PageShell
      title="Privacy Policy"
      description="How TypeMaster handles information when you use our free typing tools."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
    >
      <div className="prose max-w-3xl">
        <p><strong>Last updated:</strong> March 1, 2026</p>
        <h2>Overview</h2>
        <p>TypeMaster is a free, browser-based typing practice website. We aim to collect as little personal information as possible. You can use the site without creating an account.</p>
        <h2>Information stored on your device</h2>
        <p>To make the site useful, TypeMaster stores some data locally in your browser using localStorage. This may include:</p>
        <ul>
          <li>Theme preference (light or dark mode).</li>
          <li>Typing test results (WPM, accuracy, date, and duration).</li>
          <li>Lesson completion progress.</li>
        </ul>
        <p>This data stays on your device and is not sent to our servers by TypeMaster. You can clear it at any time from the Progress page or by clearing your browser data.</p>
        <h2>Personal information</h2>
        <p>We do not require registration. If you contact us by email, we will receive the information you choose to send (such as your name, email address, and message) and use it only to respond to your inquiry.</p>
        <h2>Cookies and analytics</h2>
        <p>TypeMaster does not require tracking cookies for core functionality. If analytics or advertising tools (such as Google Analytics or Google AdSense) are added in the future, they will be configured in accordance with applicable consent requirements and this policy will be updated.</p>
        <h2>Third-party links</h2>
        <p>Our site may contain links to external websites. We are not responsible for the privacy practices of those sites.</p>
        <h2>Children's privacy</h2>
        <p>TypeMaster is a general-audience educational tool. We do not knowingly collect personal information from children.</p>
        <h2>Changes to this policy</h2>
        <p>We may update this Privacy Policy from time to time. The �Last updated� date at the top of this page indicates when changes were made.</p>
        <h2>Contact</h2>
        <p>If you have questions about this policy, contact us at <a href="mailto:hello@typemaster.online">hello@typemaster.online</a>.</p>
      </div>
    </PageShell>
  );
}
