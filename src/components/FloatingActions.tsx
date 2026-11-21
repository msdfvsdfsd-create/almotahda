"use client";

import { useEffect, useState } from "react";
import { site, displayPhone } from "@/content/site";
import { PhoneIcon, WhatsAppIcon, ChevronRightIcon } from "@/components/icons";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-center gap-3">
      {/* Scroll to top */}
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-white text-navy-800 shadow-lg border border-navy-100 flex items-center justify-center hover:bg-zinc-50 transition-all duration-300 hover:scale-105"
          aria-label="الرجوع للأعلى"
        >
          <span className="rotate-90">
            <ChevronRightIcon className="h-5 w-5" />
          </span>
        </button>
      )}

      {/* Direct Call Button (Mobile & Desktop) */}
      <a
        href={`tel:${site.phoneHref}`}
        className="group relative flex items-center justify-center w-13 h-13 rounded-full bg-brand-500 text-white shadow-xl hover:bg-brand-600 transition-all duration-300 hover:scale-105"
        aria-label={`اتصال فوري: ${displayPhone}`}
      >
        <PhoneIcon className="h-6 w-6" />
        <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-navy-950 text-white text-xs font-bold whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block">
          اتصال طوارئ: {displayPhone}
        </span>
      </a>

      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
          "مرحبًا، أود طلب فني صيانة من شركة المتحدة للصيانة."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 text-white shadow-xl hover:bg-emerald-600 transition-all duration-300 hover:scale-105"
        aria-label="تواصل عبر الواتساب"
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-30 animate-ping"></span>
        <WhatsAppIcon className="h-7 w-7 relative z-10" />
        <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-navy-950 text-white text-xs font-bold whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block">
          تواصل واتساب فوري
        </span>
      </a>
    </div>
  );
}
