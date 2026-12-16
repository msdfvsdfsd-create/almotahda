/**
 * Central site configuration for المتحدة للصيانة (Al Motahda Maintenance).
 * Every value here feeds metadata, structured data, sitemap, and visible UI.
 * Strictly aligned with official company data and flyer references.
 */

export const site = {
  name: "المتحدة للصيانة",
  /**
   * How customers search for the company. Used in the homepage title, H1,
   * meta description and schema alternateName so the brand query resolves
   * to this site. The display name above stays as it is on the signage.
   */
  brandName: "المتحدة للأجهزة الكهربائية",
  nameEn: "Al Motahda Maintenance",
  shortName: "المتحدة",
  tagline: "راحتك تبدأ من خدمة تثق بها",
  heroSubtitle:
    "حلول متكاملة لصيانة التكييف والأجهزة المنزلية، مع فريق متخصص يقدم خدمات التركيب والإصلاح والصيانة باهتمام بالجودة وراحة العميل.",
  engineer: {
    name: "م. محمد علي",
    title: "مسؤول الصيانة والتبريد والتكييف",
    bio: "إشراف هندسي مباشر على كافة أعمال التبريد والتكييف وصيانة الأجهزة المنزلية، مع التركيز على جودة التنفيذ وراحة العميل.",
  },
  description:
    "المتحدة للأجهزة الكهربائية (المتحدة للصيانة) في الزقازيق: صيانة وتركيب التكييف والثلاجات والغسالات وغسالات الأطباق والأفران في محافظة الشرقية تحت إدارة م. محمد علي. اتصل: 01037102101 / 01553133494.",
  longDescription:
    "المتحدة للصيانة تقدم حلولاً هندسية متكاملة في التبريد والتكييف وصيانة الأجهزة المنزلية تحت إدارة م. محمد علي. خدمات متخصصة في تركيب وتأسيس التكييف، مواسير التكييف المدفونة، فك وإصلاح أجهزة التكييف، صيانة الثلاجات والديب فريزر، الغسالات الأوتوماتيك والفوق أوتوماتيك، غسالات الأطباق، المجففات، والأفران بأعلى معايير الجودة.",
  url: (process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://elmotaheda-co.com"),
  phone: "01037102101",
  phoneHref: "+201037102101",
  phone2: "01553133494",
  phone2Href: "+201553133494",
  whatsapp: "201037102101",
  email: "mohamedali220044@gmail.com",
  address: {
    streetAddress: "",
    addressLocality: "الزقازيق",
    addressRegion: "الشرقية",
    addressCountry: "EG",
    display: "الزقازيق ومحافظة الشرقية",
  },
  availability: "خدمات تركيب وصيانة على مدار الأسبوع",
  hoursSpecification: {
    dayFrom: 0,
    dayTo: 6,
    opens: "08:00",
    closes: "22:00",
  },
  priceRange: "$$",
  locale: "ar_EG",
  type: "HomeAndConstructionBusiness" as const,
  year: 2026,
  /** Bumped whenever page copy changes; feeds sitemap lastmod. */
  updatedAt: "2026-12-17",
  /** Filled by the owner once a Google Business Profile and social pages exist. */
  social: [] as string[],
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
  { href: "/services", label: "خدماتنا", dropdown: true },
  { href: "/areas", label: "مناطق الخدمة" },
  { href: "/blog", label: "المقالات" },
  { href: "/#portfolio", label: "أعمالنا" },
  { href: "/contact", label: "تواصل معنا" },
];

/** Phone formatted for display */
export const displayPhone = "010 3710 2101";
export const displayPhone2 = "015 5313 3494";
