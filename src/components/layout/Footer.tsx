import Link from "next/link";
import { Keyboard, Mail } from "lucide-react";
import { SITE_NAME, SITE_TAGLINE } from "@/src/lib/seo/site";

const toolLinks = [
  { href: "/typing-test", label: "Free Typing Test" },
  { href: "/typing-speed-test", label: "Typing Speed Test" },
  { href: "/wpm-test", label: "WPM Test" },
  { href: "/typing-practice", label: "Typing Practice" },
  { href: "/english-typing-test", label: "English Typing Test" },
  { href: "/number-typing-test", label: "Number Typing Test" },
];

const resourceLinks = [
  { href: "/typing-lessons", label: "Typing Lessons" },
  { href: "/typing-games", label: "Typing Games" },
  { href: "/paragraph-typing-test", label: "Paragraph Typing Test" },
  { href: "/dashboard", label: "Your Progress" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]">
      <div className="container-shell py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 font-extrabold text-lg tracking-tight">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--primary)] text-white">
                <Keyboard size={20} />
              </span>
              <span>Type<span className="text-[var(--primary)]">Master</span></span>
            </Link>
            <p className="mt-4 text-sm muted max-w-xs">
              {SITE_TAGLINE}. Practice typing, measure your WPM, and improve accuracy with free browser-based tools.
            </p>
            <p className="mt-4 text-sm muted flex items-center gap-2">
              <Mail size={15} /> <a className="hover:text-[var(--primary)]" href="mailto:hello@typemaster.online">hello@typemaster.online</a>
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wide text-[var(--foreground)]">Typing tools</h3>
            <ul className="mt-4 space-y-2.5">
              {toolLinks.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-sm muted hover:text-[var(--primary)] transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wide text-[var(--foreground)]">Learn &amp; practice</h3>
            <ul className="mt-4 space-y-2.5">
              {resourceLinks.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-sm muted hover:text-[var(--primary)] transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wide text-[var(--foreground)]">Legal</h3>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-sm muted hover:text-[var(--primary)] transition-colors">{l.label}</Link></li>
              ))}
            </ul>
            <p className="mt-6 text-xs muted">Built for learners, students, and professionals worldwide.</p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-sm muted">&copy; 2026 {SITE_NAME}. All rights reserved.</p>
          <p className="text-sm muted">Free forever. No sign-up required.</p>
        </div>
      </div>
    </footer>
  );
}
