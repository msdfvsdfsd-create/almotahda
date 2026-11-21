"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon, SendIcon } from "./icons";

type Status = "idle" | "loading" | "success" | "error";

/** Newsletter signup — posts to /api/newsletter (validated + rate-limited). */
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate={false}>
      <div className="flex overflow-hidden rounded-xl border border-white/15 bg-white/5 focus-within:border-brand-400">
        <label htmlFor="newsletter-email" className="sr-only">
          بريدك الإلكتروني
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="ادخل بريدك الإلكتروني"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-navy-300 focus:outline-none"
        />
        {/* honeypot — hidden from humans, tempting for bots */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="grid w-14 shrink-0 place-items-center bg-brand-500 text-white transition-colors hover:bg-brand-600 disabled:opacity-60"
          aria-label="اشترك في النشرة"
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
          status === "error"
            ? "text-brand-300"
            : status === "success"
              ? "text-emerald-400"
              : "text-navy-300"
        }`}
      >
        {status === "success" && "تم الاشتراك بنجاح، شكرًا لك!"}
        {status === "error" && "تعذّر الاشتراك حاليًا، جرّب مرة أخرى لاحقًا."}
        {status === "idle" && "نصائح صيانة وعروض موسمية — بدون رسائل مزعجة."}
        {status === "loading" && "جارٍ الاشتراك…"}
      </p>
    </form>
  );
}
