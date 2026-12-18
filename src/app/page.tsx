import Link from "next/link";
import {
  Gauge, Timer, Target, BookOpen, Keyboard, Hash, FileText, Type,
  ArrowRight, CheckCircle2, Zap, BarChart3, Clock,
} from "lucide-react";
import { TypingTest } from "@/src/components/typing/TypingTest";
import { SectionHeading } from "@/src/components/ui/Section";
import { FAQAccordion } from "@/src/components/ui/FAQAccordion";
import { SITE_URL } from "@/src/lib/seo/site";

const tools = [
  { href: "/typing-test", title: "Free Typing Test", desc: "Take a timed typing test and see your WPM and accuracy instantly.", icon: Timer },
  { href: "/wpm-test", title: "WPM Calculator", desc: "Measure your words per minute with a clear, consistent formula.", icon: Gauge },
  { href: "/typing-speed-test", title: "Typing Speed Test", desc: "Check how fast you type and track your improvement over time.", icon: Zap },
  { href: "/typing-practice", title: "Typing Accuracy Test", desc: "Slow down, focus on precision, and reduce typing mistakes.", icon: Target },
  { href: "/english-typing-test", title: "English Typing Practice", desc: "Practice with common English words and everyday sentences.", icon: Type },
  { href: "/number-typing-test", title: "Number Typing Practice", desc: "Build confidence typing numbers, symbols, and real-world data.", icon: Hash },
  { href: "/paragraph-typing-test", title: "Paragraph Typing Practice", desc: "Train endurance with longer paragraphs and steady rhythm.", icon: FileText },
  { href: "/typing-test?mode=custom", title: "Custom Text Typing Test", desc: "Paste your own text and practice exactly what matters to you.", icon: Keyboard },
];

const benefits = [
  { title: "Improve typing speed", desc: "Build a faster, smoother typing rhythm with regular practice." },
  { title: "Reduce typing mistakes", desc: "Train accuracy so your messages and documents need fewer corrections." },
  { title: "Improve keyboard familiarity", desc: "Learn key positions and type confidently without looking down." },
  { title: "Practice for office jobs", desc: "Prepare for everyday work like emails, reports, and data entry." },
  { title: "Prepare for typing examinations", desc: "Practice timed tests similar to common typing assessments." },
  { title: "Improve productivity", desc: "Spend less time typing and more time thinking and creating." },
];

const faqs = [
  { question: "Is this online typing test free?", answer: "Yes. TypeMaster is completely free to use. You can take typing tests, practice lessons, and play typing games without paying or creating an account." },
  { question: "How do I calculate WPM?", answer: "WPM (words per minute) is calculated using a standard formula: Gross WPM = (total characters typed � 5) � minutes. Net WPM uses correct characters instead of total characters, so it reflects both speed and accuracy." },
  { question: "What is a good typing speed?", answer: "For most people, 40 WPM is a solid everyday speed. Around 60�70 WPM is comfortable for many office roles, and 80+ WPM is considered fast. Accuracy matters too�aim for 95% or higher." },
  { question: "How can I improve my typing speed?", answer: "Practice a little every day, focus on accuracy before speed, use proper finger placement on the home row, and keep your eyes on the text instead of the keyboard. Gradually increase difficulty as you improve." },
  { question: "Can I practice typing without downloading software?", answer: "Yes. Everything runs directly in your browser. There is nothing to download or install, and it works on desktop, laptop, tablet, and mobile devices." },
  { question: "Does the typing test work on mobile?", answer: "Yes. The site is responsive and works on phones and tablets. For the best experience and highest speeds, a physical keyboard is recommended." },
  { question: "What is typing accuracy?", answer: "Typing accuracy is the percentage of characters you typed correctly out of the total characters you typed. For example, if you typed 100 characters and 95 were correct, your accuracy is 95%." },
  { question: "Is registration required?", answer: "No. You can use all typing tests, lessons, and games without signing up. Your progress and history are saved locally on your device." },
  { question: "Can I practice for 10 minutes?", answer: "Yes. You can choose 1, 3, 5, or 10-minute typing tests. Longer tests are great for building endurance and a steady typing rhythm." },
  { question: "How is typing speed calculated?", answer: "We use a transparent, standard method: Gross WPM = total characters typed / 5 / minutes elapsed. Net WPM = correct characters / 5 / minutes elapsed. Accuracy = correct characters / total characters typed � 100." },
];

function jsonLd() {
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TypeMaster",
    url: SITE_URL,
    description: "Free online typing test and practice tool to measure WPM and improve accuracy.",
    inLanguage: "en",
  };
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TypeMaster",
    url: SITE_URL,
    logo: new URL("/icon.svg", SITE_URL).toString(),
    contactPoint: [{ "@type": "ContactPoint", email: "hello@typemaster.online", contactType: "customer support" }],
  };
  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "TypeMaster Typing Test",
    url: SITE_URL,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "A free online typing test to check your WPM and accuracy with 1, 3, 5, and 10 minute tests.",
    inLanguage: "en",
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return [website, org, app, faq];
}

export default function Home() {
  const structuredData = jsonLd();
  return (
    <>
      {structuredData.map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
      ))}

      {/* Hero */}
      <section className="section-pad pt-10 sm:pt-14 bg-[linear-gradient(180deg,#f8fafc_0%,#eef4ff_100%)] dark:bg-none">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="badge mb-5"><CheckCircle2 size={14} /> Free, fast, and built for practice</p>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-[var(--foreground)]">
                Free Online Typing Test � <span className="text-[var(--primary)]">Improve Your Typing Speed and Accuracy</span>
              </h1>
              <p className="mt-5 text-lg muted max-w-xl">
                Test your typing speed for free, calculate your WPM, improve accuracy, and practice typing with interactive lessons. No registration required.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/typing-test" className="btn btn-primary">Start Free Typing Test</Link>
                <Link href="/typing-practice" className="btn btn-secondary">Practice Typing</Link>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm muted">
                <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-600" /> Free Forever</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-600" /> No Sign-up</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-600" /> Works on All Devices</span>
              </div>
            </div>

            <div className="card p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-sm font-semibold text-[var(--primary)]">Live preview</p>
                  <p className="text-lg font-bold">Quick 1-minute test</p>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-xs muted">
                  <span className="inline-flex items-center gap-1"><BarChart3 size={14} /> WPM</span>
                  <span className="inline-flex items-center gap-1"><Target size={14} /> Accuracy</span>
                  <span className="inline-flex items-center gap-1"><Clock size={14} /> Timer</span>
                </div>
              </div>
              <TypingTest modeLabel="Homepage quick test" initialDuration={60} compact showDurationSelector={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Quick test section */}
      <section className="section-pad" id="quick-test">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Quick typing test"
            title="Start typing right now"
            description="Choose a duration, type the passage, and see your words per minute, accuracy, and errors in real time. No account needed."
          />
          <div className="mt-8">
            <TypingTest modeLabel="Free typing test" initialDuration={60} />
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="section-pad bg-slate-50 dark:bg-slate-900/20 border-y border-[var(--border)]">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Typing tools"
            title="Everything you need to practice typing"
            description="Use focused tools for speed, accuracy, paragraphs, numbers, and custom text � all free and in your browser."
            align="center"
          />
          <div className="grid-3 mt-10">
            {tools.map((t) => {
              const Icon = t.icon;
              return (
                <Link key={t.href} href={t.href} className="card p-6 hover:-translate-y-0.5 transition-transform group">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-[var(--primary)] flex items-center justify-center">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-4 font-semibold text-lg text-[var(--foreground)]">{t.title}</h3>
                  <p className="mt-2 text-sm muted leading-6">{t.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--primary)]">
                    Open tool <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Practice levels */}
      <section className="section-pad">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <SectionHeading
                eyebrow="Typing practice"
                title="Practice at your level"
                description="Build skill step by step with beginner to advanced practice, common English words, real sentences, and number drills."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/typing-practice" className="btn btn-primary">Start practicing</Link>
                <Link href="/typing-lessons" className="btn btn-secondary">View lessons</Link>
              </div>
            </div>
            <div className="grid gap-4">
              {[
                { title: "Beginner practice", desc: "Home row, simple words, and short sentences to build confidence." },
                { title: "Intermediate practice", desc: "Longer sentences, punctuation, and mixed-case typing." },
                { title: "Advanced practice", desc: "Numbers, symbols, and long paragraphs for real-world speed." },
                { title: "Focused drills", desc: "Common English words, frequently used sentences, and number practice." },
              ].map((item) => (
                <div key={item.title} className="card p-5 flex gap-4">
                  <div className="mt-0.5 text-emerald-600"><CheckCircle2 size={20} /></div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm muted mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How WPM is calculated */}
      <section className="section-pad bg-slate-50 dark:bg-slate-900/20 border-y border-[var(--border)]">
        <div className="container-shell">
          <SectionHeading
            eyebrow="How it works"
            title="How typing speed is calculated"
            description="TypeMaster uses a standard, transparent method so you can trust your results and track real progress."
            align="center"
          />
          <div className="grid md:grid-cols-3 gap-5 mt-10">
            <div className="card p-6">
              <p className="text-sm font-semibold text-[var(--primary)]">Gross WPM</p>
              <p className="mt-3 font-mono text-sm bg-slate-50 dark:bg-slate-900/50 border border-[var(--border)] rounded-lg p-3">Gross WPM = (Total characters typed � 5) � Minutes</p>
              <p className="mt-3 text-sm muted">Measures raw typing speed, including any mistakes.</p>
            </div>
            <div className="card p-6">
              <p className="text-sm font-semibold text-[var(--primary)]">Net WPM</p>
              <p className="mt-3 font-mono text-sm bg-slate-50 dark:bg-slate-900/50 border border-[var(--border)] rounded-lg p-3">Net WPM = (Correct characters � 5) � Minutes</p>
              <p className="mt-3 text-sm muted">Reflects useful speed by counting correctly typed characters.</p>
            </div>
            <div className="card p-6">
              <p className="text-sm font-semibold text-[var(--primary)]">Accuracy</p>
              <p className="mt-3 font-mono text-sm bg-slate-50 dark:bg-slate-900/50 border border-[var(--border)] rounded-lg p-3">Accuracy = (Correct characters � Total typed) � 100</p>
              <p className="mt-3 text-sm muted">Shows how precisely you typed the passage.</p>
            </div>
          </div>
          <p className="text-sm muted mt-6 text-center max-w-3xl mx-auto">
            We display the same formula on every test so results are easy to understand. A �word� is standardized as 5 characters, which is the common convention used by typing tests.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Why practice"
            title="Benefits of regular typing practice"
            description="A few minutes a day can make your typing faster, calmer, and more accurate."
            align="center"
          />
          <div className="grid-3 mt-10">
            {benefits.map((b) => (
              <div key={b.title} className="card p-6">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 size={20} />
                </div>
                <h3 className="mt-4 font-semibold text-lg">{b.title}</h3>
                <p className="mt-2 text-sm muted leading-6">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to improve */}
      <section className="section-pad bg-slate-50 dark:bg-slate-900/20 border-y border-[var(--border)]">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <SectionHeading
                eyebrow="Tips that work"
                title="How to improve typing speed"
                description="Speed comes from good habits. Use these practical tips to type faster without sacrificing accuracy."
              />
              <div className="mt-6">
                <Link href="/typing-lessons" className="btn btn-secondary">Explore typing lessons <ArrowRight size={16} /></Link>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { title: "Use correct finger placement", text: "Rest your fingers on the home row (A S D F and J K L ;) and reach each key from its home position." },
                { title: "Learn the home row keys", text: "The home row is your anchor. Returning to it after each key keeps movement efficient and accurate." },
                { title: "Sit with good posture", text: "Keep your back supported, feet flat, and wrists relaxed. Comfort helps you type longer and more consistently." },
                { title: "Practice a little every day", text: "Short daily sessions build muscle memory faster than occasional long sessions." },
                { title: "Focus on accuracy before speed", text: "Slow, correct typing teaches the right patterns. Speed grows naturally once accuracy is steady." },
                { title: "Increase difficulty gradually", text: "Move from simple words to sentences, paragraphs, and numbers as your confidence grows." },
              ].map((tip, i) => (
                <div key={tip.title} className="flex gap-4">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950/50 text-[var(--primary)] flex items-center justify-center text-sm font-bold">{i + 1}</div>
                  <div>
                    <h3 className="font-semibold">{tip.title}</h3>
                    <p className="text-sm muted mt-1 leading-6">{tip.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad">
        <div className="container-shell max-w-4xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Quick answers about typing tests, WPM, accuracy, and how to practice effectively."
            align="center"
          />
          <div className="mt-10">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="pb-16">
        <div className="container-shell">
          <div className="card p-8 sm:p-10 bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)] text-white border-none">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Ready to check your typing speed?</h2>
                <p className="mt-2 text-blue-100 max-w-2xl">Start a free typing test now and see your WPM and accuracy in under a minute.</p>
              </div>
              <Link href="/typing-test" className="btn bg-white text-[var(--primary)] hover:bg-blue-50 shrink-0">Start Free Typing Test</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
