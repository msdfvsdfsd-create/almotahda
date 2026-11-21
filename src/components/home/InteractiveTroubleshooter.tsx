"use client";

import { useState } from "react";
import { site, displayPhone, displayPhone2 } from "@/content/site";
import {
  WrenchIcon,
  PhoneIcon,
  WhatsAppIcon,
  CheckIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@/components/icons";

type Issue = {
  id: string;
  category: string;
  label: string;
  cause: string;
  solution: string;
  timeframe: string;
};

const commonIssues: Issue[] = [
  {
    id: "washer-spin",
    category: "غسالات",
    label: "الغسالة لا تعصر أو لا تصرف الماء",
    cause: "انسداد في طلمبة الصرف أو تآكل سير الموتور أو عطل بحساس الباب/الضغط.",
    solution: "فحص طلمبة الطرد والدائرة الإلكترونية واختبار مفتاح الأمان واستبدال التالف فوراً بالمنزل.",
    timeframe: "خلال 45 - 60 دقيقة في نفس اليوم",
  },
  {
    id: "fridge-cooling",
    category: "ثلاجات وديب فريزر",
    label: "الثلاجة لا تبرد أو الفريزر يكوّن ثلجاً كثيفاً",
    cause: "تسريب شحنة الفريون، انسداد فلتر التبريد، أو عطل بتايمر/هيتر إذابة الثلج.",
    solution: "كشف التسريب بأجهزة الضغط وشحن فريون أصلي وفحص دائرة النوفروست والموتور.",
    timeframe: "فحص فوري وإصلاح بالمنزل",
  },
  {
    id: "dishwasher-wash",
    category: "غسالات أطباق",
    label: "غسالة الأطباق تترك بقعاً أو لا تسحب الماء",
    cause: "انسداد رشاشات الماء أو عطل صمام السحب الكهربائي أو كلس بمبادل الأملاح.",
    solution: "تنظيف وتعقيم دورة الرش وفحص الصمام والمضخة وإعادة ضبط برنامج الغسيل.",
    timeframe: "زيارة في نفس اليوم",
  },
  {
    id: "water-leak",
    category: "سباكة",
    label: "تسرب مياه غير مرئي أو ضعف مفاجئ بالضغط",
    cause: "كسر بأحد مواسير التغذية أو تسريب داخلي خلف السيراميك أو كلس بالخلاطات.",
    solution: "كشف مكان الكسر بدقة بأجهزة الموجات بدون تكسير عشوائي وإصلاح الوصلة بضمان.",
    timeframe: "استجابة طارئة خلال ساعتين",
  },
  {
    id: "breaker-trip",
    category: "كهرباء",
    label: "القاطع الكهربائي يفصل باستمرار (شورت كهربائي)",
    cause: "حمل زائد على أحد الخطوط، تلامس أسلاك متهالكة، أو عطل بجهاز متصل بالدائرة.",
    solution: "عزل الدوائر وقياس الأحمال بجهاز الآفوميتر واستبدال القواطع المتهالكة بأخرى معتمدة.",
    timeframe: "طوارئ فورية 24/7",
  },
  {
    id: "ac-not-cold",
    category: "تكييف",
    label: "المكيف يخرج هواءً عادياً بدون برودة",
    cause: "انسداد فلاتر المبخر، نقص فريون، أو توقف الكومبروسر نتيجة ارتفاع الحرارة.",
    solution: "غسيل فلاتر ودورة الكوندنسر وفحص ضغوط الفريون وكابستور الإقلاع.",
    timeframe: "حجز موعد في نفس اليوم",
  },
];

export function InteractiveTroubleshooter() {
  const [selectedId, setSelectedId] = useState<string>("washer-spin");
  const selected = commonIssues.find((i) => i.id === selectedId) || commonIssues[0];

  const handleWhatsAppBooking = () => {
    const text = `السلام عليكم م. محمد علي حسن، اخترت من حاسبة الأعطال بالموقع:
• المشكلة: ${selected.label} (${selected.category})
• المطلوب: تحديد موعد للمعاينة والإصلاح بالزقازيق / الشرقية.`;

    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <div className="bg-gradient-to-br from-zinc-50 via-white to-orange-50/30 rounded-3xl border border-zinc-200/90 shadow-[0_20px_50px_rgba(7,26,61,0.06)] overflow-hidden">
      {/* Header bar */}
      <div className="bg-navy-950 text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold mb-2">
            <WrenchIcon className="h-3.5 w-3.5" />
            <span>مساعد التشخيص الفوري الذكي</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">
            اختر العطل الشائع لمعرفة السبب والحل ووقت الوصول
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-zinc-300 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>فريق الصيانة متاح الآن بالشرقية</span>
        </div>
      </div>

      <div className="p-6 md:p-8">
        {/* Selector pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {commonIssues.map((issue) => {
            const isSelected = issue.id === selectedId;
            return (
              <button
                key={issue.id}
                type="button"
                onClick={() => setSelectedId(issue.id)}
                className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-brand-500 text-white shadow-md shadow-brand-500/25 scale-[1.02]"
                    : "bg-white text-zinc-700 border border-zinc-200 hover:border-brand-300 hover:bg-orange-50/40"
                }`}
              >
                <span className="opacity-75 text-[11px] block">{issue.category}</span>
                <span>{issue.label}</span>
              </button>
            );
          })}
        </div>

        {/* Diagnosis Result Card */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 md:p-7 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-lg bg-navy-950 text-white text-xs font-bold">
                {selected.category}
              </span>
              <h4 className="text-lg md:text-xl font-black text-navy-950">
                {selected.label}
              </h4>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <span className="font-extrabold text-brand-600 shrink-0 mt-0.5">السبب المرجح:</span>
                <span className="text-zinc-600 leading-relaxed">{selected.cause}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-extrabold text-emerald-600 shrink-0 mt-0.5">طريقة الحل:</span>
                <span className="text-zinc-700 font-medium leading-relaxed">{selected.solution}</span>
              </div>
              <div className="flex items-center gap-2.5 text-zinc-500 pt-1">
                <ClockIcon className="h-4 w-4 text-brand-500" />
                <span className="font-bold text-navy-900">زمن الاستجابة:</span>
                <span>{selected.timeframe}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2 text-xs text-zinc-500 font-semibold border-t border-zinc-100">
              <span className="flex items-center gap-1 text-emerald-600 font-bold">
                <ShieldCheckIcon className="h-4 w-4" />
                ضمان كتابي معتمد
              </span>
              <span>•</span>
              <span>قطع غيار أصلية</span>
              <span>•</span>
              <span>فحص بالمنزل</span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2.5 border-t lg:border-t-0 lg:border-r border-zinc-100 pt-4 lg:pt-0 lg:pr-6">
            <div className="text-xs font-bold text-zinc-500 text-center lg:text-right">
              حجز موعد فحص فوري:
            </div>

            <button
              type="button"
              onClick={handleWhatsAppBooking}
              className="btn bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 px-4 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              <span>طلب الفحص عبر الواتساب</span>
            </button>

            <a
              href={`tel:${site.phoneHref}`}
              className="btn btn-primary text-xs font-bold py-3 px-4 shadow-sm flex items-center justify-center gap-2"
              dir="ltr"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>اتصال: {displayPhone}</span>
            </a>

            <div className="text-center text-[11px] text-zinc-400">
              أو اتصل بـ: <span dir="ltr" className="font-bold text-navy-800">{displayPhone2}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
