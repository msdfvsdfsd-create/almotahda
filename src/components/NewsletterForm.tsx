"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon, SendIcon } from "./icons";
import { site } from "@/content/site";

type Status = "idle" | "loading" | "success";

/**
 * Newsletter signup. The site is a static export, so there is no server route
 * to post to: the form hands the address to WhatsApp, the same channel the
 * contact form uses, and nothing is stored on the site.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const text = `السلام عليكم، عايز أشترك في نصائح الصيانة والعروض الموسمية من المتحدة.${email ? `\nالبريد: ${email}` : ""}`;
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
    setStatus("success");
    setEmail("");
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="flex overflow-hidden rounded-xl border border-white/15 bg-white/5 focus-within:border-brand-400">
        <label htmlFor="newsletter-email" className="sr-only">
          بريدك الإلكتروني
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="ادخل بريدك الإلكتروني (اختياري)"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-navy-300 focus:outline-none"
        />
        <button
          type="submit"
          className="grid w-14 shrink-0 place-items-center bg-brand-500 text-white transition-colors hover:bg-brand-600"
          aria-label="اشترك في نصائح الصيانة"
        >
          {status === "success" ? (
            <CheckIcon className="h-5 w-5" />
          ) : (
            <SendIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      <p
        aria-live="polite"
        className={`mt-2.5 min-h-5 text-xs ${
          status === "success" ? "text-emerald-400" : "text-navy-300"
        }`}
      >
        {status === "success"
          ? "فتحنا لك واتساب — ابعت الرسالة وهنضيفك."
          : "نصائح صيانة وعروض موسمية على واتساب — بدون رسائل مزعجة."}
      </p>
    </form>
  );
}
