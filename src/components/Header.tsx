"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { services } from "@/content/services";
import { displayPhone, displayPhone2, navLinks, site } from "@/content/site";
import {
  ArrowLeftIcon,
  ChevronDownIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
  ServiceIcon,
  WhatsAppIcon,
  XIcon,
} from "./icons";

const whatsappUrl = `https://wa.me/${site.whatsapp}`;
const telUrl = `tel:${site.phoneHref}`;

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      closeButtonRef.current?.focus();
    } else {
      menuButtonRef.current?.focus({ preventScroll: true });
    }
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navItemClass = (active: boolean) =>
    [
      "relative rounded-lg px-3.5 py-2 text-[15px] font-bold transition-all duration-200",
      active
        ? "text-[#087F9B] bg-teal-50/60"
        : "text-[#263746] hover:text-[#087F9B] hover:bg-zinc-100/70",
    ].join(" ");

  return (
    <header className="w-full">
      {/* ── Top Utility Bar ─────────────────────────────── */}
      <div className="hidden bg-[#102B40] text-zinc-300 border-b border-navy-800 lg:block">
        <div className="shell flex h-10 items-center justify-between text-[13px]">
          <div className="flex items-center gap-6">
            <a
              href={telUrl}
              className="flex items-center gap-2 font-bold text-white transition-colors hover:text-[#13B8B0]"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-[#13B8B0]" />
              <span dir="ltr">{displayPhone}</span>
            </a>
            <span className="flex items-center gap-2 text-zinc-300">
              <MapPinIcon className="h-3.5 w-3.5 text-[#E9AD55]" />
              {site.address.display}
            </span>
            <span className="text-xs text-zinc-400">
              تحت إدارة: <strong className="text-white font-bold">{site.engineer.name}</strong>
            </span>
          </div>

          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5 font-bold text-zinc-300 text-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block"></span>
              خدمات التبريد والتكييف والأجهزة المنزلية
            </span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تواصل عبر واتساب"
              className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 transition-colors hover:text-emerald-300"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>واتساب مباشر</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── Main Sticky Navigation Bar ──────────────────── */}
      <div
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-all duration-200 ${
          scrolled
            ? "shadow-md border-b border-zinc-200/80"
            : "border-b border-zinc-200/60"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 lg:h-[72px] lg:gap-6">
          <Logo />

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="القائمة الرئيسية"
          >
            {navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="services-dropdown"
                    onClick={() => setServicesOpen((v) => !v)}
                    className={navItemClass(isActive(link.href))}
                  >
                    <span className="flex items-center gap-1.5">
                      {link.label}
                      <ChevronDownIcon
                        className={`h-4 w-4 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180 text-[#087F9B]" : ""
                        }`}
                      />
                    </span>
                    {isActive(link.href) && (
                      <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#087F9B]" />
                    )}
                  </button>

                  {servicesOpen && (
                    <div
                      id="services-dropdown"
                      className="absolute start-0 top-full w-[38rem] pt-2 z-50"
                    >
                      <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-2xl grid grid-cols-2 gap-2">
                        {services.map((service) => (
                          <Link prefetch={false}
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-teal-50/50 group"
                          >
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-[#087F9B] group-hover:bg-[#087F9B] group-hover:text-white transition-colors">
                              <ServiceIcon
                                name={service.icon}
                                className="h-5 w-5"
                              />
                            </span>
                            <span className="flex flex-col text-right">
                              <span className="text-sm font-bold text-[#102B40] group-hover:text-[#087F9B] transition-colors">
                                {service.shortTitle}
                              </span>
                              <span className="mt-0.5 text-xs text-[#475569] line-clamp-1">
                                {service.tagline}
                              </span>
                            </span>
                          </Link>
                        ))}
                        <Link prefetch={false}
                          href="/services"
                          className="btn btn-dark col-span-2 mt-1 w-full py-2.5 text-xs font-bold justify-center"
                        >
                          <span>عرض كافة تخصصات وخدمات الشركة</span>
                          <ArrowLeftIcon className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link prefetch={false}
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={navItemClass(isActive(link.href))}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#087F9B]" />
                  )}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <a
              href={`tel:${site.phoneHref}`}
              className="btn btn-primary text-xs py-2 px-3 font-bold shadow-xs inline-flex items-center gap-1.5"
              dir="ltr"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              <span>{displayPhone}</span>
            </a>
            <a
              href={`tel:${site.phone2Href}`}
              className="btn btn-outline-dark text-xs py-2 px-3 font-bold shadow-xs inline-flex items-center gap-1.5"
              dir="ltr"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-[#087F9B]" />
              <span>{displayPhone2}</span>
            </a>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-zinc-200 text-[#102B40] transition-colors hover:bg-zinc-100 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="فتح القائمة الرئيسية"
            onClick={() => setMobileOpen(true)}
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ─────────────────────────────────── */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="قائمة التنقل"
        >
          <div
            className="absolute inset-0 bg-[#102B40]/70 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-y-0 start-0 flex w-[min(22rem,88vw)] flex-col overflow-y-auto bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-200 p-4">
              <Logo />
              <button
                ref={closeButtonRef}
                type="button"
                className="grid h-10 w-10 place-items-center rounded-xl border border-zinc-200 text-[#102B40] transition-colors hover:bg-zinc-100"
                aria-label="إغلاق القائمة"
                onClick={() => setMobileOpen(false)}
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            <nav
              className="flex flex-col gap-1 p-4"
              aria-label="قائمة الجوال"
            >
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.href} className="rounded-xl">
                    <div className="flex items-center justify-between">
                      <Link prefetch={false}
                        href={link.href}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className={`flex-1 rounded-xl px-3 py-2.5 text-[15px] font-bold ${
                          isActive(link.href)
                            ? "bg-teal-50 text-[#087F9B]"
                            : "text-[#102B40]"
                        }`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-label="عرض قائمة الخدمات"
                        className="grid h-10 w-10 place-items-center rounded-xl text-[#087F9B]"
                        onClick={() => setServicesOpen((v) => !v)}
                      >
                        <ChevronDownIcon
                          className={`h-5 w-5 transition-transform ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {servicesOpen && (
                      <ul className="mb-2 mt-1 flex flex-col gap-1 ps-3 border-r-2 border-teal-200 mr-2">
                        {services.map((service) => (
                          <li key={service.slug}>
                            <Link prefetch={false}
                              href={`/services/${service.slug}`}
                              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-bold text-[#263746] transition-colors hover:bg-teal-50 hover:text-[#087F9B]"
                            >
                              <span className="grid h-7 w-7 place-items-center rounded-md bg-teal-50 text-[#087F9B]">
                                <ServiceIcon
                                  name={service.icon}
                                  className="h-3.5 w-3.5"
                                />
                              </span>
                              {service.shortTitle}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link prefetch={false}
                    key={link.href}
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`rounded-xl px-3 py-2.5 text-[15px] font-bold ${
                      isActive(link.href)
                        ? "bg-teal-50 text-[#087F9B]"
                        : "text-[#102B40]"
                    }`}
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="mt-auto flex flex-col gap-2 border-t border-zinc-200 p-4 bg-zinc-50/70">
              <div className="grid grid-cols-2 gap-2">
                <a href={`tel:${site.phoneHref}`} className="btn btn-primary py-2.5 text-xs font-bold justify-center gap-1" dir="ltr">
                  <PhoneIcon className="h-3.5 w-3.5" />
                  <span>{displayPhone}</span>
                </a>
                <a href={`tel:${site.phone2Href}`} className="btn btn-outline-dark py-2.5 text-xs font-bold justify-center gap-1" dir="ltr">
                  <PhoneIcon className="h-3.5 w-3.5" />
                  <span>{displayPhone2}</span>
                </a>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-emerald-600 hover:bg-emerald-500 text-white w-full py-2.5 text-xs font-bold justify-center"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>محادثة واتساب سريعة</span>
              </a>
              <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#475569] pt-1">
                <MapPinIcon className="h-3.5 w-3.5 text-[#087F9B]" />
                {site.address.display}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export { Header };
