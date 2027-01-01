"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site, displayPhone, whatsappLink } from "@/content/site";
import { PhoneIcon, WhatsAppIcon, ChevronRightIcon } from "@/components/icons";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const pathname = usePathname();
  const onArticle = Boolean(pathname && pathname.startsWith("/blog/"));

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
      {/* ── Fixed Bottom Bar: WhatsApp + visible phone number ──
          On articles it is shown on every screen size from the first screen;
          elsewhere it stays mobile-only so it does not cover desktop content. */}
      <div
        className={`fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-zinc-200/90 p-2.5 flex items-stretch gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] ${onArticle ? "" : "sm:hidden"}`}
      >
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp"
          className="flex flex-[1.4] items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>كلّم الفني على واتساب</span>
        </a>
        <a
          href={`tel:${site.phoneHref}`}
          data-track="phone"
          aria-label={`اتصل على ${displayPhone}`}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#087F9B] px-2 py-3 text-sm font-black text-white"
        >
          <PhoneIcon className="h-4 w-4" />
          <span dir="ltr" className="tracking-tight">
            {displayPhone}
          </span>
        </a>
      </div>

      {/* ── Floating Buttons (Desktop & Scroll to Top) ── */}
      <div
        className={`fixed left-5 z-40 flex flex-col items-center gap-3 ${onArticle ? "bottom-24" : "bottom-20 sm:bottom-6"}`}
      >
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
          href={whatsappLink}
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
