"use client";

import { useState } from "react";
import type { Faq } from "@/content/faqs";
import { ChevronDownIcon } from "@/components/icons";

export function FaqAccordion({
  faqs,
  defaultOpenIndex = 0,
}: {
  faqs: Faq[];
  defaultOpenIndex?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`card transition-all duration-200 overflow-hidden ${
              isOpen
                ? "border-brand-300 shadow-md ring-1 ring-brand-100"
                : "hover:border-navy-200"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full flex items-center justify-between p-5 text-right font-bold text-base md:text-lg text-navy-950 gap-4"
              aria-expanded={isOpen}
            >
              <span className="leading-snug">{faq.q}</span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                  isOpen
                    ? "rotate-180 bg-brand-500 text-white"
                    : "bg-navy-50 text-navy-700"
                }`}
              >
                <ChevronDownIcon className="h-5 w-5" />
              </span>
            </button>

            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-sm md:text-base leading-relaxed text-zinc-600 border-t border-navy-50">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
