export type Testimonial = {
  name: string;
  location: string;
  service: string;
  rating: 5 | 4;
  text: string;
};

/**
 * NOTE: Replace these with verified client reviews before launch.
 * They are written to match the tone of the brand's design materials.
 */
export const testimonials: Testimonial[] = [
  {
    name: "أحمد محمد",
    location: "الزقازيق",
    service: "صيانة شاملة",
    rating: 5,
    text: "خدمة ممتازة وفريق محترف. تم إصلاح تسرب مياه وتجديد جزء من التمديدات في نفس اليوم، والسعر كان واضحًا ومطابقًا للمتفق عليه تمامًا.",
  },
  {
    name: "سارة عبد الرحمن",
    location: "الزقازيق",
    service: "صيانة تكييف",
    rating: 5,
    text: "جهزوا مكيفات الشقة قبل الصيف بزيارتين منتظمتين، وولّد واحد منهم كان فيه مشكلة اكتشفوها بدون ما أطلب. تعاملهم نظيف والمواعيد مُحترمة.",
  },
  {
    name: "محمود السيد",
    location: "العاشر من رمضان",
    service: "صيانة أجهزة",
    rating: 5,
    text: "غسالة الأطباق كانت بتقف كل دورة، الفني وصل في نفس اليوم وصلّحها بالبيت ومضى على ضمان الإصلاح. تجربة موفقة وأنصح بهم بشدة.",
  },
];
