import Link from "next/link";
import { Logo } from "./Logo";
import NewsletterForm from "./NewsletterForm";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./icons";
import { services } from "@/content/services";
import { displayPhone, site } from "@/content/site";

const whatsappUrl = `https://wa.me/${site.whatsapp}`;
const telUrl = `tel:${site.phoneHref}`;

const companyLinks = [
  { href: "/about", label: "من نحن" },
  { href: "/services", label: "الخدمات" },
  { href: "/blog", label: "المدونة" },
  { href: "/faq", label: "الأسئلة الشائعة" },
  { href: "/contact", label: "اتصل بنا" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-100">
      <div className="shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        {/* Brand + contact */}
        <div className="lg:col-span-4">
          <Logo variant="dark" />
          <p className="mt-4 max-w-sm text-sm leading-7 text-navy-300">
            {site.tagline} — فريق فني متكامل يخدم الزقازيق ومحافظة الشرقية في
            جميع أعمال الصيانة والخدمات الفنية بضمان مكتوب.
          </p>

          <ul className="mt-5 flex flex-col gap-3 text-sm">
            <li>
              <a
                href={telUrl}
                className="flex items-center gap-3 transition-colors hover:text-brand-400"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-brand-400">
                  <PhoneIcon className="h-4.5 w-4.5" />
                </span>
                <span dir="ltr" className="font-bold">
                  {displayPhone}
                </span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 transition-colors hover:text-brand-400"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-brand-400">
                  <MailIcon className="h-4.5 w-4.5" />
                </span>
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-brand-400"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-brand-400">
                  <WhatsAppIcon className="h-4.5 w-4.5" />
                </span>
                تواصل عبر واتساب
              </a>
            </li>
            <li className="flex items-start gap-3 text-navy-300">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-brand-400">
                <MapPinIcon className="h-4.5 w-4.5" />
              </span>
              {site.address.display}
            </li>
            <li className="flex items-start gap-3 text-navy-300">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-brand-400">
                <ClockIcon className="h-4.5 w-4.5" />
              </span>
              {site.availability}
            </li>
          </ul>
        </div>

        {/* Services */}
        <nav className="lg:col-span-2" aria-label="روابط الخدمات">
          <h2 className="mb-4 text-base font-extrabold text-white">خدماتنا</h2>
          <ul className="flex flex-col gap-2.5 text-sm text-navy-300">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="transition-colors hover:text-brand-400"
                >
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Company */}
        <nav className="lg:col-span-2" aria-label="روابط الشركة">
          <h2 className="mb-4 text-base font-extrabold text-white">
            الشركة
          </h2>
          <ul className="flex flex-col gap-2.5 text-sm text-navy-300">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-brand-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Newsletter */}
        <div className="lg:col-span-4">
          <h2 className="mb-4 text-base font-extrabold text-white">
            اشترك في النشرة البريدية
          </h2>
          <p className="mb-4 text-sm leading-7 text-navy-300">
            نصائح صيانة موسمية وتنبيهات مبكرة تساعدك على تجنب الأعطال الكبيرة.
          </p>
          <NewsletterForm />
          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-bold text-brand-400">
              تحتاج خدمة عاجلة؟
            </p>
            <a
              href={telUrl}
              className="mt-1 block text-lg font-extrabold text-white transition-colors hover:text-brand-400"
              dir="ltr"
            >
              {displayPhone}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col items-center justify-between gap-3 py-5 text-center text-xs text-navy-300 sm:flex-row sm:text-start">
          <p>
            © {site.year} {site.name}. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="transition-colors hover:text-brand-400"
            >
              سياسة الخصوصية
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-brand-400"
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
