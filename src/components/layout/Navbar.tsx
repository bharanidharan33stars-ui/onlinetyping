"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Keyboard, Menu, X, Moon, Sun } from "lucide-react";
import { NAV_LINKS } from "@/src/lib/seo/site";
import { getSettings, saveSettings } from "@/src/lib/storage";

function applyTheme(theme: "light" | "dark" | "system") {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const dark = theme === "dark" || (theme === "system" && systemDark);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");

  useEffect(() => {
    const s = getSettings();
    setTheme((s.theme as typeof theme) || "system");
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveSettings({ theme: next });
    applyTheme(next);
  };

  const isDark = typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";

  return (
    <header className={`sticky top-0 z-50 border-b transition-all ${scrolled ? "bg-[var(--card)]/95 backdrop-blur border-[var(--border)] shadow-sm" : "bg-[var(--background)]/90 backdrop-blur border-transparent"}`}>
      <div className="container-shell flex items-center justify-between gap-4 h-16">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-lg tracking-tight text-[var(--foreground)]" aria-label="TypeMaster home">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--primary)] text-white">
            <Keyboard size={20} />
          </span>
          <span>Type<span className="text-[var(--primary)]">Master</span></span>
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${active ? "text-[var(--primary)] bg-blue-50 dark:bg-blue-950/30" : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-slate-100 dark:hover:bg-slate-800"}`}>
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <button type="button" onClick={toggleTheme} className="btn-ghost rounded-lg" aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} title="Toggle theme">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link href="/typing-test" className="btn btn-primary">Start Typing Test</Link>
        </div>

        <div className="flex md:hidden items-center gap-1">
          <button type="button" onClick={toggleTheme} className="btn-ghost rounded-lg" aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" className="btn-ghost rounded-lg" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="md:hidden border-t border-[var(--border)] bg-[var(--card)]" aria-label="Mobile">
          <div className="container-shell py-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link key={link.href} href={link.href} className={`px-3 py-2.5 rounded-lg text-sm font-medium ${active ? "text-[var(--primary)] bg-blue-50 dark:bg-blue-950/30" : "text-[var(--foreground)] hover:bg-slate-100 dark:hover:bg-slate-800"}`}>
                  {link.label}
                </Link>
              );
            })}
            <Link href="/typing-test" className="btn btn-primary mt-2 w-full">Start Typing Test</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
