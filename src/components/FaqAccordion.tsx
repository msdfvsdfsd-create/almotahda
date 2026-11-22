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
            className={`rounded-2xl bg-white border transition-all duration-200 overflow-hidden ${
              isOpen
                ? "border-[#087F9B] shadow-md ring-1 ring-[#087F9B]/20"
                : "border-zinc-200/90 hover:border-zinc-300"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full flex items-center justify-between p-5 text-right font-bold text-base md:text-lg text-[#102B40] gap-4 cursor-pointer select-none"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${idx}`}
            >
              <span className="leading-snug">{faq.q}</span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                  isOpen
                    ? "rotate-180 bg-[#087F9B] text-white"
                    : "bg-zinc-100 text-[#102B40]"
                }`}
              >
                <ChevronDownIcon className="h-5 w-5" />
              </span>
            </button>

            {isOpen && (
              <div
                id={`faq-answer-${idx}`}
                className="px-5 pb-5 pt-2 text-sm md:text-base leading-relaxed text-[#263746] border-t border-zinc-100 bg-zinc-50/50"
              >
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
