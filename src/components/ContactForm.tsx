"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon, SendIcon } from "./icons";
import { services } from "@/content/services";

type Status = "idle" | "loading" | "success" | "error";

const initial = { name: "", phone: "", email: "", service: "", message: "" };

/** Contact form — posts to /api/contact (validated + rate-limited). */
export default function ContactForm({
  defaultService = "",
}: {
  defaultService?: string;
} = {}) {
  const [values, setValues] = useState({
    ...initial,
    service: defaultService,
  });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function update(field: keyof typeof initial, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (status !== "idle") {
      setStatus("idle");
      setError("");
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    // Client-side pre-checks for instant feedback (server re-validates).
    if (values.name.trim().length < 2 || values.message.trim().length < 10) {
      setStatus("error");
      setError("يرجى تعبئة الاسم ورسالة من 10 أحرف على الأقل.");
      return;
    }
    if (!/^1[0125]\d{8}$/.test(values.phone.replace(/[\s()-]/g, ""))) {
      setStatus("error");
      setError("يرجى إدخال رقم هاتف مصري صحيح مثل 01037102101.");
      return;
    }

    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!res.ok || !data?.ok) {
        setStatus("error");
        setError(data?.error ?? "تعذّر إرسال الرسالة. جرّب مرة أخرى.");
        return;
      }
      setStatus("success");
      setValues(initial);
    } catch {
      setStatus("error");
      setError("تعذّر الاتصال بالخادم. تواصل معنا هاتفيًا.");
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-navy-200 bg-white px-4 py-3.5 text-[15px] text-navy-800 placeholder:text-navy-400 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-4 text-lg font-extrabold text-emerald-900">
          وصلتنا رسالتك بنجاح
        </h3>
        <p className="mt-2 text-sm leading-7 text-emerald-800">
          شكرًا لتواصلك مع المتحدة. سيتواصل معك فريقنا خلال ساعات العمل —
          وللطوارئ اتصل مباشرة على 01037102101.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-extrabold text-emerald-700 underline underline-offset-4"
        >
          إرسال رسالة أخرى
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-bold text-navy-700"
          >
            الاسم الكامل <span className="text-brand-500">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={80}
            placeholder="مثال: أحمد محمد"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-sm font-bold text-navy-700"
          >
            رقم الهاتف <span className="text-brand-500">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            dir="ltr"
            maxLength={16}
            placeholder="01037102101"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={`${fieldClass} text-start`}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-bold text-navy-700"
          >
            البريد الإلكتروني <span className="text-brand-500">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={254}
            dir="ltr"
            placeholder="example@email.com"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            className={`${fieldClass} text-start`}
          />
        </div>
        <div>
          <label
            htmlFor="contact-service"
            className="mb-1.5 block text-sm font-bold text-navy-700"
          >
            الخدمة المطلوبة
          </label>
          <select
            id="contact-service"
            name="service"
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            className={fieldClass}
          >
            <option value="">اختر الخدمة (اختياري)</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="أخرى">خدمة أخرى</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-bold text-navy-700"
        >
          وصف المشكلة أو طلبك <span className="text-brand-500">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={2000}
          placeholder="اشرح العطل أو الخدمة المطلوبة بالتفصيل — المكان، منذ متى، وأي تفاصيل تساعدنا على التجهيز…"
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          className={`${fieldClass} resize-y`}
        />
      </div>

      {/* honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        value=""
        onChange={() => undefined}
      />

      <p
        aria-live="polite"
        className={`min-h-5 text-sm font-semibold ${
          status === "error" ? "text-brand-600" : "text-navy-500"
        }`}
      >
        {status === "error" && error}
        {status !== "error" &&
          "نرد عادة خلال ساعات العمل — وللطوارئ اتصل مباشرة."}
      </p>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-primary w-full justify-center px-6 py-4 text-base sm:w-auto"
      >
        {status === "loading" ? (
          "جارٍ الإرسال…"
        ) : (
          <>
            <SendIcon className="h-5 w-5" />
            إرسال الطلب
          </>
        )}
      </button>
    </form>
  );
}

export { ContactForm };
