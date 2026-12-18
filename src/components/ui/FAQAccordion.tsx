"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question} className="card overflow-hidden">
            <button
              type="button"
              className="w-full flex items-center justify-between gap-4 p-5 text-left"
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="font-semibold text-[var(--foreground)]">{item.question}</span>
              <ChevronDown size={18} className={`shrink-0 text-[var(--muted)] transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
            <div id={`faq-${i}`} className={isOpen ? "px-5 pb-5" : "hidden"}>
              <p className="muted leading-7">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
