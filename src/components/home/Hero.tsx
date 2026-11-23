import Link from "next/link";
import { LogoMark } from "../Logo";
import { Reveal } from "../Reveal";
import {
  ArrowLeftIcon,
  AwardIcon,
  ClockIcon,
  PhoneIcon,
  ShieldCheckIcon,
  ServiceIcon,
  ZapIcon,
} from "../icons";
import { displayPhone, site } from "@/content/site";
import { services } from "@/content/services";

const trustItems = [
  {
    icon: ShieldCheckIcon,
    title: "ضمان على جميع الأعمال",
    text: "ضمان مكتوب بعد كل عملية تنفيذ",
  },
  {
    icon: ZapIcon,
    title: "استجابة سريعة",
    text: "وصول في نفس يوم البلاغ غالبًا",
  },
  {
    icon: ClockIcon,
    title: "دعم فني على مدار الساعة",
    text: "متاحون طوال أيام الأسبوع",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      {/* layered background */}
      <div
        className="absolute inset-0 bg-gradient-to-l from-navy-950 via-navy-900 to-navy-800"
        aria-hidden
      />
      <div className="brand-pattern absolute inset-0 opacity-70" aria-hidden />
      <div
        className="absolute -top-40 start-1/4 h-[26rem] w-[26rem] rounded-full bg-brand-500/12 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-40 end-0 h-[24rem] w-[24rem] rounded-full bg-sky-500/10 blur-3xl"
        aria-hidden
      />
      {/* diagonal brand slash */}
      <div
        className="absolute -end-16 top-1/3 hidden h-[130%] w-40 -skew-x-12 bg-gradient-to-b from-brand-500/25 via-brand-500/8 to-transparent lg:block"
        aria-hidden
      />

      <div className="shell relative grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        {/* ── Copy ─────────────────────────────────── */}
        <div>
          <Reveal>
            <span className="eyebrow border-brand-500/30 bg-brand-500/10 text-brand-300">
              {site.name}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-5 text-[2.4rem] font-extrabold leading-[1.3] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              صيانة احترافية{" "}
              <span className="relative whitespace-nowrap text-brand-400">
                لحياة أفضل
                <span
                  className="absolute inset-x-0 -bottom-2 h-1.5 rounded-full bg-brand-500/40"
                  aria-hidden
                />
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-9 text-navy-100/90">
              نقدّم لك خدمات الصيانة بأعلى جودة وبأسرع وقت — مع{" "}
              <strong className="font-bold text-white">ضمان على جميع الأعمال</strong>
              . خبرة تتجاوز 10 سنوات في خدمة المنازل والمنشآت في الزقازيق
              ومحافظة الشرقية.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={`tel:${site.phoneHref}`}
                className="btn btn-primary px-7 py-4 text-base"
              >
                <PhoneIcon className="h-5 w-5" />
                اطلب الخدمة الآن
              </a>
              <Link prefetch={false}
                href="/services"
                className="btn btn-ghost-light px-7 py-4 text-base"
              >
                تعرّف على خدماتنا
                <ArrowLeftIcon className="h-5 w-5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <ul className="mt-12 grid max-w-2xl gap-5 sm:grid-cols-3">
              {trustItems.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 border-t border-white/15 pt-5 sm:block"
                >
                  <span className="mb-0 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-400 sm:mb-3">
                    <item.icon className="h-5.5 w-5.5" />
                  </span>
                  <div>
                    <p className="text-sm font-extrabold leading-6 text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-6 text-navy-100/70">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* ── Visual composition ───────────────────── */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          {/* central panel */}
          <Reveal delay={150}>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/8 p-8 shadow-2xl backdrop-blur-sm sm:p-10">
              <div
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-500 via-brand-400 to-brand-500"
                aria-hidden
              />
              <div className="flex items-center gap-4">
                <LogoMark className="h-20 w-20" />
                <div>
                  <p className="text-2xl font-extrabold leading-tight">
                    المتحدة
                  </p>
                  <p className="text-sm font-bold text-brand-400">
                    للصيانة والخدمات الفنية
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-8 text-navy-100/85">
                {site.tagline} — فريق فني متكامل يغطي كل ما يحتاجه منزلك أو
                منشأتك من السباكة والكهرباء والتكييف وحتى الدهانات وصيانة
                الأجهزة.
              </p>

              {/* service icon strip */}
              <ul className="mt-7 grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6">
                {services.map((service) => (
                  <li key={service.slug} className="text-center">
                    <Link prefetch={false}
                      href={`/services/${service.slug}`}
                      className="group flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 transition-colors hover:border-brand-400/60 hover:bg-white/10"
                      title={service.title}
                    >
                      <ServiceIcon
                        name={service.icon}
                        className="h-6 w-6 text-brand-400 transition-transform duration-300 group-hover:scale-110"
                      />
                      <span className="text-[10px] font-bold leading-4 text-navy-100/80">
                        {service.shortTitle}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* floating chips */}
          <div
            className="float-a absolute -end-5 -top-6 hidden rounded-2xl border border-white/15 bg-navy-800/90 p-3 shadow-xl sm:block"
            aria-hidden
          >
            <SnowflakeChip />
          </div>
          <div
            className="float-b absolute -start-6 top-1/3 hidden rounded-2xl border border-white/15 bg-navy-800/90 p-3 shadow-xl sm:block"
            aria-hidden
          >
            <ZapChip />
          </div>

          {/* experience badge */}
          <Reveal delay={300}>
            <div className="absolute -bottom-7 start-4 flex items-center gap-3 rounded-2xl border border-brand-200 bg-white px-5 py-3.5 shadow-2xl sm:start-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 text-white">
                <AwardIcon className="h-6 w-6" />
              </span>
              <span className="flex flex-col">
                <span className="text-lg font-extrabold leading-6 text-navy-800">
                  +10 سنوات
                </span>
                <span className="text-xs font-bold text-navy-500">
                  خبرة في الصيانة والخدمات
                </span>
              </span>
            </div>
          </Reveal>
        </div>
      </div>

      {/* bottom edge */}
      <div
        className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-brand-500 via-brand-400 to-brand-500"
        aria-hidden
      />
    </section>
  );
}

function SnowflakeChip() {
  return (
    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-cyan-500 to-sky-700 text-white">
      <ServiceIcon name="ac" className="h-6 w-6" />
    </span>
  );
}

function ZapChip() {
  return (
    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-white">
      <ServiceIcon name="electrical" className="h-6 w-6" />
    </span>
  );
}
