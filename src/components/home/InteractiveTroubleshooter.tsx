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
    id: "ac-not-cold",
    category: "تكييف وتبريد",
    label: "المكيف يعمل ويخرج هواءً عادياً بدون برودة",
    cause: "نقص وسيط التبريد (الفريون)، انسداد فلاتر المبخر، أو عطل بكابستور أو مروحة الوحدة الخارجية.",
    solution: "قياس ضغوط وسيط التبريد، كشف ومعالجة التسريب، تنظيف المبادل، واختبار استقرار الضاغط.",
    timeframe: "يُحدد الموعد بالتنسيق المسبق",
  },
  {
    id: "ac-water-leak",
    category: "تكييف وتبريد",
    label: "تساقط قطرات ماء من الوحدة الداخلية داخل الغرفة",
    cause: "انسداد في حوض أو خرطوم صرف مياه التكثيف، أو عدم ضبط ميول التثبيت الصحيحة.",
    solution: "تسليك مجرى الصرف وتنظيف حوض التكثيف وضبط زوايا التثبيت الهندسية للوحدة.",
    timeframe: "فحص ومعالجة مسار الصرف",
  },
  {
    id: "fridge-cooling",
    category: "ثلاجات وديب فريزر",
    label: "الثلاجة لا تبرد في الكابينة السفلية مع تراكم ثلج بالفريزر",
    cause: "عطل بمنظومة إذابة الثلج التلقائية (سخان النوفروست، التايمر، أو الثرموديسك والحساسات).",
    solution: "فحص أوم السخان واختبار دائرة التايمر واستبدال القطع التالفة بقطع مطابقة لمواصفات المصنع.",
    timeframe: "فحص بالمنزل بحسب التنسيق",
  },
  {
    id: "washer-drain",
    category: "غسالات أوتوماتيك",
    label: "الغسالة لا تعصر أو لا تطرد المياه مع صوت طنين",
    cause: "انسداد فلتر الطرد أو احتراق ملف طلمبة الصرف أو مشكلة في كارتة التحكم أو حساس مستوى المياه.",
    solution: "تنظيف الفلتر، اختبار مضخة الطرد، وقياس إشارة البوردة للتأكد من انتظام دورة العصر.",
    timeframe: "تشخيص دقيق وفق حالة العطل",
  },
  {
    id: "washer-vibration",
    category: "غسالات أوتوماتيك",
    label: "صوت ضوضاء شديد واهتزاز عنيف أثناء مرحلة العصر",
    cause: "تلف رولمان بلي الحلة الداخلية، تآكل المساعدين، أو عدم اتزان أرجل التثبيت.",
    solution: "تغيير مساعدين الحلة التالفين وضبط اتزان القواعد باحترافية لحماية هيكل الغسالة.",
    timeframe: "فحص ميكانيكي ومعاينة",
  },
  {
    id: "washer-top-load",
    category: "غسالات فوق أوتوماتيك",
    label: "الغسالة الفوق أوتوماتيك لا تدور أو تصدر صوت احتكاك بالتروس",
    cause: "تآكل تروس الجيربوكس، انقطاع أو ارتخاء سير الموتور، أو تلف كلتش العصر ومروحة التقليب.",
    solution: "فحص وضبط الجيربوكس واستبداله بقطعة أصلية معتمدة، وضبط شد السير واختبار التقليب المتوازن.",
    timeframe: "فحص ميكانيكي بالمنزل",
  },
  {
    id: "dishwasher-wash",
    category: "غسالات أطباق",
    label: "غسالة الأطباق تترك رواسب ولا تسخن المياه أو لا تطرد",
    cause: "انسداد ثقوب رشاشات المياه، تلف هيتر التسخين والتعقيم، أو انسداد فلتر وطلمبة سحب المياه.",
    solution: "تسليك مجاري الرشاشات، قياس كفاءة الهيتر الحراري واستبداله، واختبار ضغط دورة الغسيل.",
    timeframe: "معاينة واختبار دورة التشغيل",
  },
  {
    id: "dryer-heat",
    category: "المجفف (الدراير)",
    label: "المجفف يدور ولكن الملابس تخرج رطبة دون تسخين كافٍ",
    cause: "احتراق ملف هيتر التجفيف، انسداد فلتر وبر الأقمشة، أو تعطل حساسات الحرارة والرطوبة.",
    solution: "تنظيف مجرى التهوية، قياس مقاومة الهيتر وتركيب بديل مطابق، وضبط ثرموستات الفصل الآمن.",
    timeframe: "فحص حراري واختبار تجفيف",
  },
  {
    id: "oven-flame",
    category: "أفران ومسطحات",
    label: "الشعلة تنطفئ بمجرد ترك مفتاح التشغيل أو اللهب ضعيف",
    cause: "عطل بحساس الأمان الحراري (الثرموكابل) أو انسداد فواني الغاز بمخلفات الطهي والزيوت.",
    solution: "معايرة أو استبدال الثرموكابل، تسليك الفواني وضبط خليط الهواء لضمان لهب أزرق قوي وآمن.",
    timeframe: "فحص أمان واختبار تشغيل",
  },
];

export function InteractiveTroubleshooter() {
  const [selectedId, setSelectedId] = useState<string>("ac-not-cold");
  const selected = commonIssues.find((i) => i.id === selectedId) || commonIssues[0];

  const handleWhatsAppBooking = () => {
    const text = `السلام عليكم م. محمد علي، أحتاج فحص عطل من موقع المتحدة:
• العطل: ${selected.label} (${selected.category})
• المطلوب: تحديد موعد للفحص والصيانة بالمنزل.`;
    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl bg-white border border-zinc-200/90 shadow-md p-6 sm:p-8 space-y-6">
      {/* Category tabs */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-[#102B40] uppercase tracking-wider block text-right">
          اختر نوع العطل أو المشكلة التي تواجهك:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {commonIssues.map((issue) => {
            const isSelected = issue.id === selectedId;
            return (
              <button
                key={issue.id}
                type="button"
                onClick={() => setSelectedId(issue.id)}
                className={`p-3 rounded-2xl text-right text-xs font-bold transition-all border flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? "bg-[#102B40] text-white border-[#102B40] shadow-md"
                    : "bg-zinc-50 hover:bg-zinc-100 text-[#263746] border-zinc-200/80"
                }`}
              >
                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md inline-block w-fit ${
                    isSelected
                      ? "bg-[#13B8B0] text-white"
                      : "bg-teal-100/70 text-[#087F9B]"
                  }`}
                >
                  {issue.category}
                </span>
                <span className="leading-snug">{issue.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Diagnostic display card */}
      <div className="rounded-2xl bg-zinc-50 border border-zinc-200 p-5 sm:p-6 space-y-5 text-right">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-3">
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-[#087F9B]">
              التشخيص الهندسي المرجح:
            </span>
            <h3 className="text-base sm:text-lg font-black text-[#102B40]">
              {selected.label}
            </h3>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#718096] bg-white px-3 py-1.5 rounded-full border border-zinc-200">
            <ClockIcon className="h-4 w-4 text-[#087F9B]" />
            <span>{selected.timeframe}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-white border border-zinc-200/80 space-y-1.5">
            <span className="text-xs font-bold text-amber-700 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500"></span>
              السبب الفني الأكثر احتمالاً (تقديري):
            </span>
            <p className="text-xs text-[#263746] leading-relaxed">
              {selected.cause}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-zinc-200/80 space-y-1.5">
            <span className="text-xs font-bold text-[#087F9B] flex items-center gap-1.5">
              <CheckIcon className="h-4 w-4 text-[#087F9B]" />
              إجراء الصيانة المقترح:
            </span>
            <p className="text-xs text-[#263746] leading-relaxed">
              {selected.solution}
            </p>
          </div>
        </div>

        {/* Advisory Disclaimer */}
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50/90 border border-amber-200 text-amber-900 text-xs">
          <ShieldCheckIcon className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
          <p className="leading-relaxed">
            <strong>تنبيه فني:</strong> هذا التشخيص استرشادي ومبدئي لمساعدتك في فهم المشكلة، ويتطلب تأكيد السبب الفني النهائي والتكلفة الدقيقة إجراء فحص ميداني مباشر للجهاز بواسطة الفني المختص.
          </p>
        </div>

        {/* Action strip */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-200">
          <div className="text-xs text-[#718096] space-y-1 text-center sm:text-right">
            <p className="font-semibold text-[#102B40]">
              فحص مباشر تحت إدارة <strong>{site.engineer.name}</strong>
            </p>
            <p className="text-[11px]">معاينة وتحديد دقيق للتكلفة قبل بدء الإصلاح.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleWhatsAppBooking}
              className="flex-1 sm:flex-initial btn bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm py-2 px-3 font-bold"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>طلب فحص هذا العطل</span>
            </button>
            <a
              href={`tel:${site.phoneHref}`}
              className="btn btn-primary text-xs py-2 px-2.5 font-bold"
              dir="ltr"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              <span>{displayPhone}</span>
            </a>
            <a
              href={`tel:${site.phone2Href}`}
              className="btn btn-outline-dark text-xs py-2 px-2.5 font-bold"
              dir="ltr"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-[#087F9B]" />
              <span>{displayPhone2}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
