import Link from "next/link";
import { Logo } from "./Logo";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  FacebookIcon,
  ArrowLeftIcon,
} from "./icons";
import { services } from "@/content/services";
import { displayPhone, displayPhone2, site } from "@/content/site";

const whatsappUrl = `https://wa.me/${site.whatsapp}`;
const telUrl = `tel:${site.phoneHref}`;
// Only renders when a company-owned profile exists in site.social.
const facebookUrl = site.social[0];

const companyLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/services", label: "خدماتنا" },
  { href: "/areas", label: "مناطق الخدمة" },
  { href: "/blog", label: "المقالات" },
  { href: "/faq", label: "الأسئلة الشائعة" },
  { href: "/what-we-do", label: "نطاق الخدمة" },
  { href: "/#portfolio", label: "أعمالنا" },
  { href: "/contact", label: "تواصل معنا" },
];

export default function Footer() {
  return (
    <footer className="bg-[#102B40] text-zinc-300 border-t border-navy-800">
      <div className="shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        {/* Brand + Contact Information */}
        <div className="lg:col-span-5 space-y-5 text-right">
          <Logo variant="dark" />
          <p className="max-w-md text-sm leading-7 text-zinc-300">
            {site.description}
          </p>

          <div className="pt-2 space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-[#13B8B0]">
                <PhoneIcon className="h-4 w-4" />
              </span>
              <div className="flex flex-wrap items-center gap-2 font-bold text-white" dir="ltr">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="transition-colors hover:text-[#13B8B0]"
                >
                  {displayPhone}
                </a>
                <span className="text-zinc-500">/</span>
                <a
                  href={`tel:${site.phone2Href}`}
                  className="transition-colors hover:text-[#13B8B0]"
                >
                  {displayPhone2}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-emerald-400">
                <WhatsAppIcon className="h-4 w-4" />
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white transition-colors hover:text-emerald-400"
              >
                محادثة واتساب مباشرة
              </a>
            </div>

            {facebookUrl ? (
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-[#1877F2]">
                  <FacebookIcon className="h-4 w-4" />
                </span>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white transition-colors hover:text-[#1877F2]"
                >
                  صفحتنا على فيسبوك
                </a>
              </div>
            ) : null}

            <div className="flex items-center gap-3 text-zinc-300">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-[#E9AD55]">
                <MapPinIcon className="h-4 w-4" />
              </span>
              <span>{site.address.display}</span>
            </div>

            <div className="flex items-center gap-3 text-zinc-400 text-xs">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-zinc-400">
                <ClockIcon className="h-4 w-4" />
              </span>
              <span>{site.availability} — إدارة: {site.engineer.name}</span>
            </div>
          </div>
        </div>

        {/* Services Navigation */}
        <nav className="lg:col-span-4 text-right" aria-label="روابط الخدمات">
          <h2 className="mb-4 text-base font-bold text-white flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#13B8B0]"></span>
            <span>تخصصات وخدمات الشركة</span>
          </h2>
          <ul className="flex flex-col gap-2.5 text-sm text-zinc-300">
            {services.map((service) => (
              <li key={service.slug}>
                <Link prefetch={false}
                  href={`/services/${service.slug}`}
                  className="transition-colors hover:text-[#13B8B0] flex items-center gap-2"
                >
                  <span className="text-[#13B8B0] text-xs">←</span>
                  <span>{service.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Quick Navigation & Direct Action */}
        <div className="lg:col-span-3 text-right space-y-6">
          <div>
            <h2 className="mb-4 text-base font-bold text-white flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#E9AD55]"></span>
              <span>روابط سريعة</span>
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm text-zinc-300">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link prefetch={false}
                    href={link.href}
                    className="transition-colors hover:text-[#13B8B0] flex items-center gap-2"
                  >
                    <span className="text-zinc-500 text-xs">•</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-right space-y-2">
            <p className="text-xs font-bold text-[#13B8B0]">
              طلب صيانة أو استشارة فنية؟
            </p>
            <p className="text-xs text-zinc-300">
              جاهزون لتلقي طلبات الفحص والتركيب بالزقازيق ومحافظة الشرقية بالتنسيق المسبق.
            </p>
            <a
              href={telUrl}
              className="btn btn-turquoise w-full py-2.5 text-xs font-bold justify-center"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              <span>اتصل الآن: {displayPhone}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-navy-800">
        <div className="shell flex flex-col items-center justify-between gap-3 py-5 text-center text-xs text-zinc-400 sm:flex-row sm:text-start">
          <p>
            © {site.year} {site.name} ({site.nameEn}) — تحت إدارة {site.engineer.name}. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-5">
            <Link prefetch={false}
              href="/privacy"
              className="transition-colors hover:text-[#13B8B0]"
            >
              سياسة الخصوصية
            </Link>
            <Link prefetch={false}
              href="/terms"
              className="transition-colors hover:text-[#13B8B0]"
            >
              شروط الاستخدام
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
