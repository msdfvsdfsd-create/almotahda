"use client";

import { useEffect, useState } from "react";
import { site, displayPhone } from "@/content/site";
import { PhoneIcon, WhatsAppIcon, ChevronRightIcon } from "@/components/icons";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 350);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* ── Fixed Mobile Bottom CTA Bar (High Conversion) ── */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-zinc-200/90 py-2 px-3 sm:hidden flex items-center justify-between gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <a
          href={`tel:${site.phoneHref}`}
          className="flex-1 btn btn-primary py-2 px-1.5 text-xs font-bold justify-center gap-1 shadow-xs whitespace-nowrap"
        >
          <PhoneIcon className="h-3.5 w-3.5 shrink-0" />
          <span dir="ltr">01037102101</span>
        </a>

        <a
          href={`tel:${site.phone2Href}`}
          className="flex-1 btn btn-outline-dark py-2 px-1.5 text-xs font-bold justify-center gap-1 shadow-xs whitespace-nowrap"
        >
          <PhoneIcon className="h-3.5 w-3.5 shrink-0 text-[#087F9B]" />
          <span dir="ltr">01553133494</span>
        </a>

        <a
          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
            "السلام عليكم م. محمد علي، أحتاج حجز صيانة من موقع المتحدة."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs"
          aria-label="تواصل عبر واتساب"
        >
          <WhatsAppIcon className="h-4 w-4" />
        </a>
      </div>

      {/* ── Floating Buttons (Desktop & Scroll to Top) ── */}
      <div className="fixed bottom-20 sm:bottom-6 left-5 z-40 flex flex-col items-center gap-3">
        {/* Scroll to top */}
        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white text-[#102B40] shadow-md border border-zinc-200 flex items-center justify-center hover:bg-zinc-50 transition-all hover:scale-105"
            aria-label="الرجوع للأعلى"
          >
            <span className="rotate-90">
              <ChevronRightIcon className="h-5 w-5" />
            </span>
          </button>
        )}

        {/* WhatsApp Floating Button for Desktop */}
        <a
          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
            "السلام عليكم م. محمد علي، أحتاج استفسار وحجز صيانة من موقع المتحدة."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex group relative items-center justify-center w-13 h-13 rounded-full bg-emerald-500 text-white shadow-xl hover:bg-emerald-600 transition-all hover:scale-105"
          aria-label="تواصل عبر الواتساب"
        >
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-30 animate-ping"></span>
          <WhatsAppIcon className="h-6 w-6 relative z-10" />
          <span className="absolute left-full ml-3 px-3 py-1.5 rounded-xl bg-[#102B40] text-white text-xs font-bold whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            محادثة واتساب مباشرة
          </span>
        </a>
      </div>
    </>
  );
}

export default FloatingActions;
