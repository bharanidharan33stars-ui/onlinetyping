import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/layout/Footer";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/src/lib/seo/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Free Online Typing Test � Check Your WPM & Accuracy | TypeMaster",
    template: "%s | TypeMaster",
  },
  description:
    "Take a free online typing test to check your WPM and accuracy. Practice typing with 1, 3, 5 and 10-minute tests. No signup required.",
  applicationName: SITE_NAME,
  keywords: [
    "free online typing test",
    "typing test",
    "typing speed test",
    "online typing practice",
    "WPM test",
    "free typing test online",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Free Online Typing Test � Check Your WPM & Accuracy | TypeMaster",
    description:
      "Take a free online typing test to check your WPM and accuracy. Practice typing with 1, 3, 5 and 10-minute tests. No signup required.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TypeMaster free online typing test" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Typing Test � Check Your WPM & Accuracy | TypeMaster",
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
  category: "education",
};

const themeInitScript = `
(() => {
  try {
    const stored = localStorage.getItem('typemaster_settings_v1');
    const parsed = stored ? JSON.parse(stored) : null;
    const pref = parsed && parsed.theme ? parsed.theme : 'system';
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = pref === 'dark' || (pref === 'system' && systemDark);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  } catch {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
