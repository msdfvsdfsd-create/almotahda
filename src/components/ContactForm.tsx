"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon, SendIcon, WhatsAppIcon, PhoneIcon } from "./icons";
import { services } from "@/content/services";
import { site, displayPhone, displayPhone2 } from "@/content/site";

type Status = "idle" | "loading" | "success" | "error";

const initialValues = {
  name: "",
  phone: "",
  service: "ac-repair",
  area: "الزقازيق",
  message: "",
};

export default function ContactForm({
  defaultService = "ac-repair",
}: {
  defaultService?: string;
} = {}) {
  const [values, setValues] = useState({
    ...initialValues,
    service: defaultService || "ac-repair",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [submittedData, setSubmittedData] = useState<typeof initialValues | null>(null);

  function update(field: keyof typeof initialValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (status !== "idle") {
      setStatus("idle");
      setError("");
    }
  }

  function getWhatsAppUrl(data: typeof initialValues) {
    const selectedService =
      services.find((s) => s.slug === data.service)?.title || data.service;
    const text = `السلام عليكم م. محمد علي، أحتاج طلب صيانة من موقع المتحدة:
• الاسم: ${data.name}
• رقم الهاتف: ${data.phone}
• الخدمة المطلوبة: ${selectedService}
• المنطقة / العنوان: ${data.area}
• تفاصيل المشكلة: ${data.message}`;
    return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    if (values.name.trim().length < 2) {
      setStatus("error");
      setError("يرجى كتابة الاسم بشكل صحيح.");
      return;
    }
    const cleanPhone = values.phone.replace(/[\s()-]/g, "");
    if (!/^01[0125]\d{8}$/.test(cleanPhone) && !/^\+?201[0125]\d{8}$/.test(cleanPhone)) {
      setStatus("error");
      setError("يرجى إدخال رقم هاتف محمول صحيح (مثال: 01037102101).");
      return;
    }
    if (values.message.trim().length < 5) {
      setStatus("error");
      setError("يرجى كتابة وصف موجز للمشكلة أو الجهاز المراد صيانته.");
      return;
    }

    setStatus("loading");
    setError("");

    const waUrl = getWhatsAppUrl(values);
    
    // Automatically launch WhatsApp with the complete order data
    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank");
    }

    setSubmittedData({ ...values });
    setStatus("success");
  }

  const fieldClass =
    "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-[15px] text-[#102B40] placeholder:text-zinc-400 outline-none transition-all focus:border-[#087F9B] focus:ring-2 focus:ring-[#087F9B]/20";

  if (status === "success" && submittedData) {
    const waUrl = getWhatsAppUrl(submittedData);
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-8 text-center space-y-4 shadow-sm"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-md">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="text-xl font-black text-emerald-900">
          تم تجهيز تفاصيل طلب الصيانة
        </h3>
        <p className="text-sm leading-relaxed text-emerald-800 max-w-md mx-auto">
          تم فتح محادثة واتساب الرسمية لنقل بيانات طلبك مباشرة إلى <strong>م. محمد علي</strong>. إذا لم تفتح المحادثة تلقائياً، اضغط على الزر أدناه لإرسال الطلب فوراً.
        </p>

        {/* Action Links */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-emerald-600 hover:bg-emerald-500 text-white text-sm py-3 px-6 font-bold shadow-sm inline-flex items-center gap-2"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>إرسال الطلب لم. محمد علي عبر واتساب</span>
          </a>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${site.phoneHref}`}
              className="btn btn-primary text-xs sm:text-sm py-2.5 px-3.5 font-bold inline-flex items-center gap-1.5"
              dir="ltr"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>{displayPhone}</span>
            </a>
            <a
              href={`tel:${site.phone2Href}`}
              className="btn btn-outline-dark text-xs sm:text-sm py-2.5 px-3.5 font-bold inline-flex items-center gap-1.5"
              dir="ltr"
            >
              <PhoneIcon className="h-4 w-4 text-[#087F9B]" />
              <span>{displayPhone2}</span>
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setValues(initialValues);
          }}
          className="mt-4 text-xs font-bold text-emerald-700 underline underline-offset-4"
        >
          تسجيل طلب آخر
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 text-right" noValidate>
      {status === "error" && error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-bold text-red-700"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div className="space-y-1.5">
          <label htmlFor="name" className="block text-xs font-bold text-[#102B40]">
            الاسم الكريم <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            type="text"
            required
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="مثال: أحمد محمود"
            className={fieldClass}
          />
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label htmlFor="phone" className="block text-xs font-bold text-[#102B40]">
            رقم الهاتف <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            required
            dir="ltr"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="010XXXXXXXX"
            className={`${fieldClass} text-right`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Service Type */}
        <div className="space-y-1.5">
          <label htmlFor="service" className="block text-xs font-bold text-[#102B40]">
            نوع الخدمة المطلوبة <span className="text-red-500">*</span>
          </label>
          <select
            id="service"
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            className={fieldClass}
          >
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        {/* Area */}
        <div className="space-y-1.5">
          <label htmlFor="area" className="block text-xs font-bold text-[#102B40]">
            المنطقة / المركز <span className="text-red-500">*</span>
          </label>
          <input
            id="area"
            type="text"
            required
            value={values.area}
            onChange={(e) => update("area", e.target.value)}
            placeholder="الزقازيق، القنايات، ديرب نجم..."
            className={fieldClass}
          />
        </div>
      </div>

      {/* Problem Description */}
      <div className="space-y-1.5">
        <label htmlFor="message" className="block text-xs font-bold text-[#102B40]">
          وصف العطل أو المطلوب <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          rows={3}
          required
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="اكتب نوع وموديل الجهاز والمشكلة التي تواجهها بالتفصيل..."
          className={fieldClass}
        />
      </div>

      {/* Transmission Notice */}
      <div className="rounded-xl bg-teal-50/70 border border-teal-200/80 p-3 text-xs text-[#087F9B] flex items-center gap-2">
        <WhatsAppIcon className="h-4 w-4 shrink-0 text-emerald-600" />
        <span>عند الضغط على إرسال، سيتم فتح محادثة واتساب الرسمية مع م. محمد علي لنقل تفاصيل طلبك مباشرة وتحديد موعد الزيارة.</span>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="btn bg-emerald-600 hover:bg-emerald-500 text-white w-full py-3.5 text-base font-bold justify-center shadow-md disabled:opacity-60 flex items-center gap-2"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span>{status === "loading" ? "جاري تجهيز الطلب..." : "إرسال وتأكيد الطلب عبر واتساب"}</span>
      </button>

      <div className="flex items-center justify-between pt-1 text-[11px] text-[#718096]">
        <span>تواصل مباشر دون وسطاء مع م. محمد علي</span>
        <span>استجابة ومتابعة سريعة</span>
      </div>
    </form>
  );
}

export { ContactForm };
