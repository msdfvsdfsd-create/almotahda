import { notFound } from "next/navigation";
import Link from "next/link";
import {
  areaSlugs,
  getAreaBySlug,
  publishedAreas,
  type Area,
  type AreaBlock,
} from "@/content/areas";
import { posts } from "@/content/posts";
import { PostCard } from "@/components/PostCard";
import { services } from "@/content/services";
import { site, displayPhone } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";
import {
  ArrowLeftIcon,
  CheckIcon,
  PhoneIcon,
  ServiceIcon,
  MapPinIcon,
} from "@/components/icons";

export async function generateStaticParams() {
  return areaSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return {};

  return pageMetadata({
    title: area.metaTitle,
    description: area.metaDescription,
    path: `/areas/${slug}`,
    noindex: Boolean(area.pendingConfirmation),
  });
}

function Block({ block }: { block: AreaBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-10 text-xl font-black text-[#102B40] sm:text-2xl">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-6 text-lg font-bold text-[#102B40]">{block.text}</h3>
      );
    case "p":
      return (
        <p className="mt-3 text-[15px] leading-8 text-[#263746]">{block.text}</p>
      );
    case "ul":
      return (
        <ul className="mt-4 space-y-2.5">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-2.5 text-[15px] leading-7 text-[#263746]">
              <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-[#087F9B]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-4 space-y-2.5">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-7 text-[#263746]">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-50 text-xs font-black text-[#087F9B]">
                {i + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );
    case "link":
      return (
        <div className="mt-4 rounded-2xl border border-teal-100 bg-teal-50/60 p-5 text-right">
          <Link
            prefetch={false}
            href={block.href}
            className="text-sm font-black text-[#087F9B] underline-offset-4 hover:underline"
          >
            {block.title}
          </Link>
          <p className="mt-1.5 text-sm leading-7 text-[#263746]">{block.text}</p>
        </div>
      );
    case "note":
      return (
        <div className="mt-6 rounded-2xl border border-teal-100 bg-teal-50/60 p-5">
          <p className="text-sm font-black text-[#102B40]">{block.title}</p>
          <p className="mt-1.5 text-sm leading-7 text-[#263746]">{block.text}</p>
        </div>
      );
    default:
      return null;
  }
}

function areaServiceSchema(area: Area) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `صيانة التكييف والأجهزة المنزلية في ${area.name}`,
    description: area.metaDescription,
    url: `${site.url}/areas/${area.slug}`,
    serviceType: "صيانة وتركيب التكييف والأجهزة المنزلية",
    provider: { "@id": `${site.url}/#organization` },
    areaServed: [
      { "@type": "City", name: area.name },
      { "@type": "AdministrativeArea", name: "محافظة الشرقية" },
    ],
  };
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);

  if (!area) {
    notFound();
  }

  const crumbs = [
    { label: "مناطق الخدمة", href: "/areas" },
    { label: area.name, href: `/areas/${area.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={areaServiceSchema(area)} />
      <JsonLd data={faqSchema(area.faqs)} />

      <PageHeader
        eyebrow={`منطقة خدمة: ${area.name}`}
        title={area.title}
        description={area.intro}
        crumbs={crumbs}
      />

      <section className="py-12 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
              <p className="text-[15px] leading-8 text-[#263746]">
                {area.coverageNote}
              </p>

              {area.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>

            <div className="mt-10">
              <h2 className="text-xl font-black text-[#102B40] sm:text-2xl">
                أسئلة عن الخدمة في {area.name}
              </h2>
              <div className="mt-4">
                <FaqAccordion faqs={area.faqs} />
              </div>
            </div>

            <div className="mt-12">
              <h2 className="text-xl font-black text-[#102B40] sm:text-2xl">
                مقالات بتفيدك قبل ما تحجز
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {posts
                  .filter((post) => post.relatedService === "ac-repair")
                  .slice(0, 3)
                  .map((post) => (
                    <PostCard key={post.slug} post={post} />
                  ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6">
                <h2 className="text-base font-black text-[#102B40]">
                  الخدمات في {area.name}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        prefetch={false}
                        href={`/services/${service.slug}`}
                        className="flex items-center gap-2.5 text-sm font-semibold text-[#263746] transition-colors hover:text-[#087F9B]"
                      >
                        <ServiceIcon name={service.icon} className="h-4 w-4 text-[#087F9B]" />
                        {service.shortTitle} في {area.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  prefetch={false}
                  href="/services"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#087F9B]"
                >
                  كل الخدمات
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-6">
                <h2 className="text-base font-black text-[#102B40]">
                  مناطق خدمة تانية
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {publishedAreas
                    .filter((other) => other.slug !== area.slug)
                    .map((other) => (
                      <li key={other.slug}>
                        <Link
                          prefetch={false}
                          href={`/areas/${other.slug}`}
                          className="flex items-center gap-2.5 text-sm font-semibold text-[#263746] transition-colors hover:text-[#087F9B]"
                        >
                          <MapPinIcon className="h-4 w-4 text-[#087F9B]" />
                          صيانة تكييف وأجهزة منزلية في {other.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#102B40] p-6 text-white">
                <p className="flex items-center gap-2 text-sm font-bold">
                  <MapPinIcon className="h-4 w-4 text-[#13B8B0]" />
                  {area.isBase ? "مقر الشركة" : `المسافة من ${site.address.addressLocality}`}
                </p>
                <p className="mt-2 text-2xl font-black text-white">
                  {area.isBase ? area.nameFull : `حوالي ${area.distanceKm} كم`}
                </p>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="btn mt-5 w-full justify-center bg-[#13B8B0] text-[#0B2233] hover:bg-white"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span dir="ltr">{displayPhone}</span>
                </a>
                <p className="mt-3 text-xs leading-6 text-zinc-300">
                  المواعيد بتتنسّق مسبقًا حسب الجدول والمسافة.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
