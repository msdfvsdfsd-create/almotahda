"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { services } from "@/content/services";
import { displayPhone, navLinks, site } from "@/content/site";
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

  // Close every menu when the route changes.
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Subtle shadow once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes menus.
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

  // Lock body scroll behind the mobile drawer.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Move focus into the drawer when it opens; back to the trigger when it closes.
  useEffect(() => {
    if (mobileOpen) {
      closeButtonRef.current?.focus();
    } else {
      menuButtonRef.current?.focus({ preventScroll: true });
    }
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const navItemClass = (active: boolean) =>
    [
      "relative rounded-lg px-3 py-2 text-[15px] font-bold transition-colors",
      active ? "text-brand-600" : "text-navy-800 hover:text-brand-600",
    ].join(" ");

  return (
    <>
      {/* ── Utility bar (desktop) ─────────────────────────────── */}
      <div className="hidden bg-[#0a0c10] text-zinc-300 border-b border-zinc-800/80 lg:block">
        <div className="shell flex h-11 items-center justify-between gap-6 text-[13px]">
          <div className="flex items-center gap-6">
            <a
              href={telUrl}
              className="flex items-center gap-2 transition-colors hover:text-amber-300 font-semibold"
            >
              <PhoneIcon className="h-4 w-4 text-amber-400" />
              <span dir="ltr">{displayPhone}</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 transition-colors hover:text-amber-300"
            >
              <MailIcon className="h-4 w-4 text-amber-400" />
              {site.email}
            </a>
            <span className="flex items-center gap-2 text-zinc-400">
              <MapPinIcon className="h-4 w-4 text-amber-400" />
              {site.address.display}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2 font-bold text-brand-400">
              متاحون على مدار الساعة
            </span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تواصل عبر واتساب"
              className="transition-colors hover:text-brand-300"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* ── Main bar (sticky) ─────────────────────────────────── */}
      <div
        className={`sticky top-0 z-40 bg-white transition-shadow ${
          scrolled ? "shadow-soft" : "border-b border-navy-100"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 lg:h-[74px] lg:gap-6">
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
                    <span className="flex items-center gap-1">
                      {link.label}
                      <ChevronDownIcon
                        className={`h-4 w-4 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                    {isActive(link.href) && (
                      <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-500" />
                    )}
                  </button>

                  {servicesOpen && (
                    <div
                      id="services-dropdown"
                      className="absolute start-0 top-full w-[36rem] pt-3"
                    >
                      <div className="card grid grid-cols-2 gap-1 p-3 shadow-soft">
                        {services.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-navy-50"
                          >
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                              <ServiceIcon
                                name={service.icon}
                                className="h-5 w-5"
                              />
                            </span>
                            <span className="flex flex-col">
                              <span className="text-sm font-bold text-navy-800">
                                {service.title}
                              </span>
                              <span className="mt-0.5 text-xs leading-relaxed text-navy-600">
                                {service.tagline}
                              </span>
                            </span>
                          </Link>
                        ))}
                        <Link
                          href="/services"
                          className="btn btn-dark col-span-2 mt-1 w-full py-2.5 text-sm"
                        >
                          عرض جميع الخدمات
                          <ArrowLeftIcon className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={navItemClass(isActive(link.href))}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-500" />
                  )}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden lg:block">
            <a href={telUrl} className="btn btn-primary">
              <PhoneIcon className="h-5 w-5" />
              تواصل معنا
            </a>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-navy-100 text-navy-800 transition-colors hover:bg-navy-50 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="فتح القائمة"
            onClick={() => setMobileOpen(true)}
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ─────────────────────────────────────── */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="قائمة التنقل"
        >
          <div
            className="absolute inset-0 bg-navy-950/60 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-y-0 start-0 flex w-[min(23rem,90vw)] flex-col overflow-y-auto bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-navy-100 p-4">
              <Logo />
              <button
                ref={closeButtonRef}
                type="button"
                className="grid h-11 w-11 place-items-center rounded-xl border border-navy-100 text-navy-800 transition-colors hover:bg-navy-50"
                aria-label="إغلاق القائمة"
                onClick={() => setMobileOpen(false)}
              >
                <XIcon className="h-6 w-6" />
              </button>
            </div>

            <nav
              className="flex flex-col gap-1 p-4"
              aria-label="قائمة الجوال"
            >
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.href} className="rounded-xl">
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        aria-current={
                          isActive(link.href) ? "page" : undefined
                        }
                        className={`flex-1 rounded-xl px-3 py-3 text-[16px] font-bold ${
                          isActive(link.href)
                            ? "bg-brand-50 text-brand-600"
                            : "text-navy-800"
                        }`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-label="عرض خدمات الشركة"
                        className="grid h-11 w-11 place-items-center rounded-xl text-navy-600"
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
                      <ul className="mb-2 mt-1 flex flex-col gap-1 ps-3">
                        {services.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold text-navy-700 transition-colors hover:bg-navy-50 hover:text-brand-600"
                            >
                              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand-600">
                                <ServiceIcon
                                  name={service.icon}
                                  className="h-4 w-4"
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
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`rounded-xl px-3 py-3 text-[16px] font-bold ${
                      isActive(link.href)
                        ? "bg-brand-50 text-brand-600"
                        : "text-navy-800"
                    }`}
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="mt-auto flex flex-col gap-3 border-t border-navy-100 p-4">
              <a href={telUrl} className="btn btn-primary w-full">
                <PhoneIcon className="h-5 w-5" />
                اتصل بنا الآن
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark w-full"
              >
                <WhatsAppIcon className="h-5 w-5" />
                واتساب
              </a>
              <p className="flex items-center justify-center gap-2 text-center text-sm text-navy-600">
                <MapPinIcon className="h-4 w-4 text-brand-500" />
                {site.address.display}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export { Header };
