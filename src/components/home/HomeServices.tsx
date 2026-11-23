import Link from "next/link";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";
import { ServiceCard } from "../ServiceCard";
import { ArrowLeftIcon } from "../icons";
import { services } from "@/content/services";

/** Homepage services grid — six core categories. */
export function HomeServices() {
  return (
    <section aria-label="خدماتنا الرئيسية" className="relative py-16 sm:py-20">
      <div className="shell">
        <SectionHeading
          eyebrow="خدماتنا الرئيسية"
          title="كل ما يحتاجه منزلك تحت سقف واحد"
          description="ستة تخصصات يغطيها فريق واحد مسؤول، من أول بلاغ حتى تسليم تقرير مكتوب بالعمل."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 70} className="h-full">
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link prefetch={false} href="/services" className="btn btn-outline-dark">
            عرض جميع الخدمات
            <ArrowLeftIcon className="h-5 w-5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
