/**
 * Central site configuration.
 * Every value here feeds metadata, structured data, sitemap, and visible UI.
 * Contact values confirmed from client flyers: الزقازيق – الشرقية – 01037102101
 */

export const site = {
  name: "المتحدة للصيانة والخدمات الفنية",
  shortName: "المتحدة",
  tagline: "حلول صيانة ... بأعلى جودة",
  engineer: {
    name: "م. محمد علي حسن",
    title: "مهندس صيانة وإصلاح الأجهزة المنزلية",
    bio: "مهندس متخصص في تشخيص وإصلاح كافة أعطال الأجهزة المنزلية: الغسالات الأوتوماتيك والعادية، الثلاجات والديب فريزر، غسالات الأطباق، والمجففات، بالزقازيق والشرقية.",
  },
  description:
    "صيانة منزلية وخدمات فنية بالزقازيق ومراكز الشرقية والقرى المجاورة بإشراف م. محمد علي حسن: صيانة الغسالات، الثلاجات، الأجهزة المنزلية، السباكة، والكهرباء. اتصل: 01037102101 / 01553133494.",
  longDescription:
    "المتحدة للصيانة والخدمات الفنية بالزقازيق – الشرقية بإشراف م. محمد علي حسن: صيانة وإصلاح الأجهزة المنزلية (غسالات، ثلاجات، ديب فريزر، غسالات أطباق)، سباكة، كهرباء، وتكييف. فحص دقيق للأعطال، جودة إصلاح عالية، وضمان معتمد.",
  url: "https://almotahda.com",
  phone: "01037102101",
  phoneHref: "+201037102101",
  phone2: "01553133494",
  phone2Href: "+201553133494",
  whatsapp: "201037102101",
  email: "info@almotahda.com",
  address: {
    streetAddress: "",
    addressLocality: "الزقازيق",
    addressRegion: "الشرقية",
    addressCountry: "EG",
    display: "الزقازيق – مراكز الشرقية والقرى المجاورة",
  },
  /** Service availability claimed in the brand's own design materials. */
  availability: "خدمة على مدار الساعة طوال أيام الأسبوع",
  hoursSpecification: {
    dayFrom: 0,
    dayTo: 6,
    opens: "00:00",
    closes: "23:59",
  },
  experienceClaim: "خبرة تتجاوز 10 سنوات",
  priceRange: "$$",
  founded: undefined as number | undefined,
  locale: "ar_EG",
  type: "LocalBusiness" as const,
  year: 2026,
} as const;

export type Site = typeof site;

export type NavLink = {
  href: string;
  label: string;
  dropdown?: boolean;
};

export const navLinks: readonly NavLink[] = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/services", label: "الخدمات", dropdown: true },
  { href: "/blog", label: "المدونة" },
  { href: "/faq", label: "الأسئلة الشائعة" },
  { href: "/contact", label: "اتصل بنا" },
];

/** Phone numbers formatted for display */
export const displayPhone = "010 3710 2101";
export const displayPhone2 = "015 5313 3494";
