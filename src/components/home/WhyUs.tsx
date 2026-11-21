import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";
import { AwardIcon, ClockIcon, PhoneIcon, ShieldCheckIcon } from "../icons";

const reasons = [
  {
    icon: ClockIcon,
    title: "سرعة في التنفيذ",
    text: "نحترم وقتك: مواعيد وصول مؤكدة ومعاينة تنفيذ في نفس يوم البلاغ في أغلب الحالات.",
  },
  {
    icon: ShieldCheckIcon,
    title: "جودة مضمونة ومعتمدة",
    text: "ضمان مكتوب على كل عمل، ومواد وقطع غيار معتمدة لا نتنازل عنها.",
  },
  {
    icon: AwardIcon,
    title: "أسعار تنافسية وشفافة",
    text: "تكلفة تُعرض عليك كتابةً قبل بدء العمل، دون رسوم مفاجئة بعد الانتهاء.",
  },
  {
    icon: PhoneIcon,
    title: "دعم فني على مدار الساعة",
    text: "قناة تواصل مباشرة عبر الهاتف والواتساب لاستقبال بلاغاتك الطارئة.",
  },
];

/** "Why choose us" band. */
export function WhyUs() {
  return (
    <section aria-labelledby="whyus-heading" className="bg-navy-50/70 py-16 sm:py-20">
      <div className="shell">
        <SectionHeading
          eyebrow="لماذا نحن"
          title="لماذا تختار المتحدة؟"
          description="أربعة أسباب تجعلنا الخيار الأمثل لصيانة منزلك أو منشأتك."
          id="whyus-heading"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 90}>
              <div className="group card relative h-full overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-soft">
                <span
                  className="absolute -end-6 -top-6 h-24 w-24 rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-125"
                  aria-hidden
                />
                <span className="relative grid h-13 w-13 place-items-center rounded-2xl bg-navy-800 text-brand-400 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                  <reason.icon className="h-6.5 w-6.5" />
                </span>
                <h3 className="relative mt-5 text-base font-extrabold text-navy-800">
                  {reason.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-7 text-navy-600">
                  {reason.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
