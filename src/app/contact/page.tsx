import { PageShell } from "@/src/components/ui/PageShell";
import { buildMetadata } from "@/src/lib/seo/metadata";
import { Mail, Clock, Globe } from "lucide-react";

export const metadata = buildMetadata({
  title: "Contact TypeMaster",
  description: "Contact TypeMaster with questions, feedback, or suggestions about our free online typing test and practice tools.",
  path: "/contact",
  keywords: ["contact TypeMaster", "typing test support", "feedback"],
});

export default function ContactPage() {
  return (
    <PageShell
      title="Contact Us"
      description="Have a question, suggestion, or found an issue? We�d love to hear from you."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-xl font-semibold">Get in touch</h2>
          <p className="muted mt-2">TypeMaster is a free typing practice website. For feedback, corrections, or general inquiries, reach out by email.</p>
          <div className="mt-6 space-y-4">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-[var(--primary)] flex items-center justify-center shrink-0"><Mail size={18} /></div>
              <div>
                <p className="font-medium">Email</p>
                <a className="text-[var(--primary)] hover:underline" href="mailto:hello@typemaster.online">hello@typemaster.online</a>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-[var(--primary)] flex items-center justify-center shrink-0"><Clock size={18} /></div>
              <div>
                <p className="font-medium">Response time</p>
                <p className="muted text-sm">We typically respond within 2�3 business days.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-[var(--primary)] flex items-center justify-center shrink-0"><Globe size={18} /></div>
              <div>
                <p className="font-medium">Audience</p>
                <p className="muted text-sm">We serve learners worldwide, including India, the USA, UK, Canada, and Australia.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-semibold">Send a message</h2>
          <p className="muted mt-2 text-sm">This form opens your email app with your message pre-filled (no data is stored on our servers).</p>
          <form className="mt-5 space-y-4" action="mailto:hello@typemaster.online" method="post" encType="text/plain">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1.5">Name</label>
              <input id="name" name="name" className="input" placeholder="Your name" autoComplete="name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
              <input id="email" name="email" type="email" className="input" placeholder="you@example.com" autoComplete="email" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1.5">Message</label>
              <textarea id="message" name="message" className="textarea" placeholder="How can we help?" required />
            </div>
            <button type="submit" className="btn btn-primary">Open in email app</button>
          </form>
        </div>
      </div>
    </PageShell>
  );
}
