"use client";

import { useState } from "react";
import Image from "next/image";
import { SparklesIcon, CheckIcon, WrenchIcon } from "@/components/icons";

type Category = "all" | "ac" | "appliances";

type PortfolioItem = {
  id: string;
  title: string;
  category: Category;
  categoryLabel: string;
  image: string;
  details: string;
  tag: string;
  feature: string;
  standard: string;
};

const items: PortfolioItem[] = [
  {
    id: "ac-1",
    title: "تركيب واختبار تبريد وحدة تكييف سبليت",
    category: "ac",
    categoryLabel: "التبريد والتكييف",
    image: "/images/work-ac-split.jpg",
    details: "تثبيت دقيق للوحدة الداخلية مع ضبط ميول الصرف والتوصيلات الكهربائية.",
    tag: "تركيب تكييف",
    standard: "وزن ميزان المياه وعزل الصرف",
    feature: "ضبط تبريد هادئ ومستقر",
  },
  {
    id: "ac-2",
    title: "تجهيز وتمديد شبكة مواسير النحاس والعزل",
    category: "ac",
    categoryLabel: "التبريد والتكييف",
    image: "/images/work-ac-compressor.jpg",
    details: "عزل حراري مزدوج وتأمين التوصيلات النحاسية مع كبس النيتروجين المعتمد.",
    tag: "تجهيز وتمديدات",
    standard: "كبس واختبار ضغط النيتروجين",
    feature: "تأسيس دفن محمي ومعزول",
  },
  {
    id: "ac-3",
    title: "صيانة وضبط ضغوط الفريون لوحدة حائطية",
    category: "ac",
    categoryLabel: "التبريد والتكييف",
    image: "/images/work-ac-wall.jpg",
    details: "كشف تسريب دورة الفريون وشحن الغاز المعتمد وفق مواصفات المصنع.",
    tag: "صيانة وتعبئة فريون",
    standard: "كشف تسريب وقراءة مانيفولد",
    feature: "معايرة دورة التبريد",
  },
  {
    id: "app-1",
    title: "فحص دورة التبريد لثلاجة ديجيتال حديثة",
    category: "appliances",
    categoryLabel: "الأجهزة المنزلية",
    image: "/images/work-refrigerator-modern.jpg",
    details: "صيانة منظومة النوفروست وتغيير السخان وحساسات إذابة الثلج التالفة.",
    tag: "صيانة ثلاجات",
    standard: "فحص السخانات وحساس الإذابة",
    feature: "ضبط دورة النوفروست",
  },
  {
    id: "app-2",
    title: "صيانة ميكانيكية وإصلاح كارتة غسالة أوتوماتيك",
    category: "appliances",
    categoryLabel: "الأجهزة المنزلية",
    image: "/images/work-washer-modern.jpg",
    details: "معالجة الاهتزاز وضبط طلمبة الطرد واختبار برامج العصر والشطف.",
    tag: "غسالات أوتوماتيك",
    standard: "معايرة المساعدين ومضخة الصرف",
    feature: "معالجة الاهتزاز والطرد",
  },
  {
    id: "app-top-load",
    title: "صيانة جيربوكس ومساعدين غسالة فوق أوتوماتيك",
    category: "appliances",
    categoryLabel: "الأجهزة المنزلية",
    image: "/images/work-washer-modern.jpg",
    details: "ضبط اتزان الحلة وتغيير كلتش العصر ومروحة التقليب واختبار برامج الغسيل.",
    tag: "غسالات فوق أوتوماتيك",
    standard: "معايرة الجيربوكس ومروحة التقليب",
    feature: "اتزان ودوران متين",
  },
  {
    id: "app-dishwasher",
    title: "صيانة دورة التسخين والرشاشات لغسالة أطباق",
    category: "appliances",
    categoryLabel: "الأجهزة المنزلية",
    image: "/images/work-washer-modern.jpg",
    details: "تسليك مسارات الرشاشات وفحص هيتر التعقيم ومضخة دفع المياه وصمام الصرف.",
    tag: "غسالات الأطباق",
    standard: "فحص الهيتر ومضخة الدفع",
    feature: "تنظيف وتعقيم متكامل",
  },
  {
    id: "app-dryer",
    title: "صيانة هيتر وحساسات مجفف ملابس (دراير)",
    category: "appliances",
    categoryLabel: "الأجهزة المنزلية",
    image: "/images/work-washer-modern.jpg",
    details: "استبدال شمعات التسخين وتنظيف مسار طرد الهواء الساخن واختبار ثرموستات الأمان.",
    tag: "المجفف (الدراير)",
    standard: "فحص الثرموستات ومسار الهواء",
    feature: "تجفيف حراري فعال",
  },
  {
    id: "app-3",
    title: "صيانة ومعايرة مفاتيح أمان فرن بلت إن",
    category: "appliances",
    categoryLabel: "الأجهزة المنزلية",
    image: "/images/work-oven.jpg",
    details: "فحص حساسات الحرارة ومحابس الغاز لضمان أمان التشغيل وكفاءة الاشتعال.",
    tag: "صيانة أفران",
    standard: "اختبار حساس الأمان والثرموكابل",
    feature: "تأمين تدفق واشتعال الغاز",
  },
];

export function WorkPortfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredItems =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section className="py-20 bg-white border-t border-zinc-200/80" id="portfolio">
      <div className="shell space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="eyebrow">
            <WrenchIcon className="h-4 w-4" />
            مجالات العمل ونماذج الأجهزة
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#102B40]">
            أنظمة وأجهزة نغطي صيانتها وتجهيزها
          </h2>
          <p className="text-sm sm:text-base text-[#718096] leading-relaxed">
            نماذج توضيحية للأجهزة والأنظمة التي يتعامل معها الفريق بمهارة، مع الالتزام بالمعايير الفنية السليمة لكل جهاز.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === "all"
                  ? "bg-[#102B40] text-white shadow-md"
                  : "bg-zinc-100 text-[#263746] hover:bg-zinc-200"
              }`}
            >
              جميع الأعمال ({items.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory("ac")}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === "ac"
                  ? "bg-[#087F9B] text-white shadow-md"
                  : "bg-zinc-100 text-[#263746] hover:bg-zinc-200"
              }`}
            >
              التبريد والتكييف ({items.filter((i) => i.category === "ac").length})
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory("appliances")}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === "appliances"
                  ? "bg-[#13B8B0] text-white shadow-md"
                  : "bg-zinc-100 text-[#263746] hover:bg-zinc-200"
              }`}
            >
              الأجهزة المنزلية ({items.filter((i) => i.category === "appliances").length})
            </button>
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="card-corporate overflow-hidden flex flex-col group"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-3 end-3">
                  <span className="px-3 py-1 rounded-full bg-[#102B40]/80 backdrop-blur-md text-white text-[11px] font-bold shadow-xs">
                    {item.tag}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3 text-right">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-extrabold text-[#087F9B]">
                    {item.categoryLabel}
                  </span>
                  <h3 className="text-base font-bold text-[#102B40]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#718096] leading-relaxed">
                    {item.details}
                  </p>
                </div>

                <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-[11px] font-semibold gap-2">
                  <span className="text-zinc-500 truncate" title={item.standard}>
                    {item.standard}
                  </span>
                  <span className="text-[#087F9B] font-bold flex items-center gap-1 shrink-0">
                    <CheckIcon className="h-3.5 w-3.5 text-[#13B8B0]" />
                    {item.feature}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
