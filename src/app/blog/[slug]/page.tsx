import { Fragment } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  posts,
  postSlugs,
  getPostBySlug,
  sortedPosts,
  type Post,
} from "@/content/posts";
import { getServiceBySlug } from "@/content/services";
import { publishedAreas } from "@/content/areas";
import { site, displayPhone, whatsappLink } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import {
  ClockIcon,
  ArrowLeftIcon,
  PhoneIcon,
  WhatsAppIcon,
  ShieldCheckIcon,
  CheckIcon,
} from "@/components/icons";

export async function generateStaticParams() {
  return postSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return pageMetadata({
    title: `${post.title} | ${site.shortName}`,
    description: post.description,
    path: `/blog/${slug}`,
    ogType: "article",
    publishedTime: post.date,
    modifiedTime: post.modified,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const breadcrumbs = breadcrumbSchema([
    { label: "المدونة", href: "/blog" },
    { label: post.title, href: `/blog/${post.slug}` },
  ]);
  const schema = articleSchema(post);
  const faqLd =
    post.faqs && post.faqs.length > 0 ? faqSchema(post.faqs) : null;

  const relatedService = post.relatedService
    ? getServiceBySlug(post.relatedService)
    : null;

  // Related reading: same service first, then same category, then newest.
  const candidates = [
    ...sortedPosts.filter(
      (p) => p.slug !== post.slug && p.relatedService === post.relatedService,
    ),
    ...sortedPosts.filter(
      (p) =>
        p.slug !== post.slug &&
        p.relatedService !== post.relatedService &&
        p.category === post.category,
    ),
    ...sortedPosts.filter((p) => p.slug !== post.slug),
  ];
  const morePosts = candidates
    .filter((p, i) => candidates.findIndex((x) => x.slug === p.slug) === i)
    .slice(0, 2);

  const renderBlock = (block: Post["blocks"][number], idx: number) => {
            switch (block.type) {
              case "p":
                return (
                  <p key={idx} className="text-base leading-relaxed text-[#263746]">
                    {block.text}
                  </p>
                );
              case "h2":
                return (
                  <h2
                    key={idx}
                    className="text-xl sm:text-2xl font-black text-[#102B40] pt-4 border-b border-zinc-100 pb-2"
                  >
                    {block.text}
                  </h2>
                );
              case "h3":
                return (
                  <h3 key={idx} className="text-lg font-black text-[#102B40] pt-2">
                    {block.text}
                  </h3>
                );
              case "ul":
                return (
                  <ul key={idx} className="space-y-2 pr-4 text-sm sm:text-base text-[#263746] list-disc list-inside">
                    {block.items.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              case "ol":
                return (
                  <ol key={idx} className="space-y-2.5 pr-4 text-sm sm:text-base text-[#263746] list-decimal list-inside">
                    {block.items.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ol>
                );
              case "link":
                return (
                  <div
                    key={idx}
                    className="my-4 rounded-2xl border border-teal-100 bg-teal-50/60 p-5 text-right"
                  >
                    <Link
                      prefetch={false}
                      href={block.href}
                      className="text-sm font-black text-[#087F9B] underline-offset-4 hover:underline"
                    >
                      {block.title}
                    </Link>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#263746]">
                      {block.text}
                    </p>
                  </div>
                );
              case "table":
                return (
                  <div
                    key={idx}
                    className="my-4 overflow-x-auto rounded-2xl border border-zinc-200"
                  >
                    <table className="w-full text-right text-xs sm:text-sm border-collapse">
                      <thead className="bg-[#F3F5F4] text-[#102B40]">
                        <tr>
                          {block.head.map((h, i) => (
                            <th
                              key={i}
                              className="px-3 sm:px-4 py-3 font-black border-b border-zinc-200"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row, ri) => (
                          <tr key={ri} className="border-b border-zinc-100 last:border-0 align-top">
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className="px-3 sm:px-4 py-3 text-[#263746] leading-relaxed"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              case "note":
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-teal-50/80 border-r-4 border-[#087F9B] text-[#263746] my-4 space-y-1"
                  >
                    <div className="font-black text-sm text-[#087F9B]">
                      {block.title}
                    </div>
                    <div className="text-sm text-[#263746] leading-relaxed">
                      {block.text}
                    </div>
                  </div>
                );
              default:
                return null;
            }
  };

  // CTA بعد قسم الأسباب (تالت h2) عشان يقع في وسط المقال
  const h2Indexes = post.blocks
    .map((b, i) => (b.type === "h2" ? i : -1))
    .filter((i) => i !== -1);
  const ctaAt = h2Indexes.length >= 3 ? h2Indexes[2] : post.blocks.length;

  const inlineCta = (
    <div className="my-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-right space-y-3">
      <div className="text-sm sm:text-base font-black text-[#102B40]">
        عايز حد يبص على العطل؟
      </div>
      <p className="text-xs sm:text-sm text-[#263746] leading-relaxed">
        كلّم الفني على الواتس، وقول لنا نوع الجهاز والعَرَض، وهنرد عليك بالخطوة اللي بعدها.
      </p>
      <div className="flex flex-wrap gap-2">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-4 inline-flex items-center gap-1.5"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>كلّم الفني على واتساب</span>
        </a>
        <a
          href={`tel:${site.phoneHref}`}
          className="btn btn-primary text-xs font-bold py-2.5 px-4 inline-flex items-center gap-1.5"
        >
          <PhoneIcon className="h-4 w-4" />
          <span>اتصل: {displayPhone}</span>
        </a>
      </div>
      <div className="text-[11px] text-[#475569] leading-relaxed">
        {relatedService && (
          <>
            <Link
              prefetch={false}
              href={`/services/${relatedService.slug}`}
              className="font-bold text-[#087F9B] hover:underline"
            >
              {relatedService.title}
            </Link>
            {" · "}
          </>
        )}
        <Link
          prefetch={false}
          href="/areas/zagazig"
          className="font-bold text-[#087F9B] hover:underline"
        >
          صيانة في الزقازيق
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={schema} />
      {faqLd && <JsonLd data={faqLd} />}

      {/* Header */}
      <section className="bg-gradient-to-b from-[#102B40] to-navy-950 text-white py-14 md:py-20 relative">
        <div className="shell max-w-4xl space-y-4 text-right">
          <div className="flex items-center gap-2 text-xs text-zinc-300">
            <Link prefetch={false} href="/" className="hover:text-white transition">
              الرئيسية
            </Link>
            <span>/</span>
            <Link prefetch={false} href="/blog" className="hover:text-white transition">
              المدونة
            </Link>
            <span>/</span>
            <span className="text-[#13B8B0] font-bold">{post.category}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-300 pt-1">
            <span className="px-3 py-1 rounded-full bg-white/10 text-[#13B8B0] font-bold border border-white/15">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <ClockIcon className="h-3.5 w-3.5 text-zinc-300" />
              {post.readingMinutes} دقائق قراءة
            </span>
            <span>•</span>
            <span>
              {new Date(post.date).toLocaleDateString("ar-EG", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
            {post.title}
          </h1>

          <p className="text-base text-zinc-300 leading-relaxed">
            {post.description}
          </p>

          {/* WhatsApp CTA above the fold */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-black py-3 px-5 inline-flex items-center gap-2"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>كلّم الفني على واتساب</span>
            </a>
            <a
              href={`tel:${site.phoneHref}`}
              className="btn btn-ghost-light text-xs font-bold py-3 px-4 inline-flex items-center gap-2"
              dir="ltr"
            >
              <PhoneIcon className="h-4 w-4 text-[#13B8B0]" />
              <span>{displayPhone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Content Area */}
      <section className="py-16 md:py-20 bg-white">
        <div className="shell max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Article body */}
            <div className="lg:col-span-8 space-y-6 text-[#263746] leading-relaxed text-right">
              {post.blocks.map((block, idx) => (
                <Fragment key={idx}>
                  {idx === ctaAt && inlineCta}
                  {renderBlock(block, idx)}
                </Fragment>
              ))}

              {/* Service + city block */}
              <div className="mt-8 rounded-2xl border border-zinc-200 bg-[#F3F5F4] p-5 text-right space-y-2.5">
                <div className="text-[11px] font-bold text-[#087F9B]">
                  الخدمة اللي المقال ده بيتكلم عنها
                </div>
                {relatedService && (
                  <Link
                    prefetch={false}
                    href={`/services/${relatedService.slug}`}
                    className="block text-sm sm:text-base font-black text-[#102B40] hover:text-[#087F9B] transition"
                  >
                    {relatedService.title}: تفاصيل الخدمة وخطوات التنفيذ ←
                  </Link>
                )}
                <Link
                  prefetch={false}
                  href="/areas/zagazig"
                  className="block text-sm font-bold text-[#263746] hover:text-[#087F9B] transition"
                >
                  صيانة تكييف وأجهزة منزلية في الزقازيق ←
                </Link>
              </div>

              {post.faqs && post.faqs.length > 0 && (
                <div className="pt-6 space-y-4">
                  <h2 className="text-xl sm:text-2xl font-black text-[#102B40] pt-4 border-b border-zinc-100 pb-2">
                    أسئلة بتتسأل كتير
                  </h2>
                  <dl className="space-y-3">
                    {post.faqs.map((faq, i) => (
                      <div
                        key={i}
                        className="rounded-2xl border border-zinc-200 bg-[#F8FAF9] p-5"
                      >
                        <dt className="text-sm sm:text-base font-black text-[#102B40]">
                          {faq.q}
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[#263746]">
                          {faq.a}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* In-article CTA */}
              <div className="card-corporate p-6 sm:p-7 bg-[#F3F5F4] border-zinc-200 mt-10 space-y-4 text-right">
                <div className="flex items-center gap-2 text-[#087F9B] font-black text-base">
                  <ShieldCheckIcon className="h-5 w-5" />
                  <span>تحتاج فني صيانة متخصص لحل هذه المشكلة؟</span>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  فريق شركة المتحدة للصيانة للتبريد والتكييف وصيانة الأجهزة المنزلية بالزقازيق والشرقية تحت إدارة م. محمد علي متاح لخدمتك فوراً.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="btn btn-primary text-xs font-bold py-2.5 px-5"
                  >
                    <PhoneIcon className="h-4 w-4" />
                    <span>اتصل: {displayPhone}</span>
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-5 inline-flex items-center gap-1.5"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>كلّم الفني على واتساب</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6 text-right">
              {/* Related Service Card */}
              {relatedService && (
                <div className="card-corporate p-6 bg-[#102B40] text-white space-y-3">
                  <span className="text-[11px] font-bold text-[#13B8B0]">
                    الخدمة الفنية المرتبطة بالمقال
                  </span>
                  <h3 className="text-lg font-black text-white">
                    {relatedService.title}
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {relatedService.summary}
                  </p>
                  <Link prefetch={false}
                    href={`/services/${relatedService.slug}`}
                    className="btn btn-turquoise w-full text-xs font-bold py-2.5 text-center mt-2 justify-center"
                  >
                    <span>تفاصيل الخدمة والخطوات</span>
                  </Link>
                </div>
              )}

              {/* Service areas */}
              <div className="card-corporate p-6 space-y-3">
                <h4 className="font-black text-sm text-[#102B40] pb-2 border-b border-zinc-100">
                  بنشتغل فين؟
                </h4>
                <ul className="space-y-2">
                  {publishedAreas.map((area) => (
                    <li key={area.slug}>
                      <Link
                        prefetch={false}
                        href={`/areas/${area.slug}`}
                        className="text-xs sm:text-sm font-bold text-[#263746] transition-colors hover:text-[#087F9B]"
                      >
                        صيانة تكييف وأجهزة منزلية في {area.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* More posts */}
              <div className="card-corporate p-6 space-y-4">
                <h4 className="font-black text-sm text-[#102B40] pb-2 border-b border-zinc-100">
                  إرشادات أخرى قد تهمك:
                </h4>
                <div className="space-y-3">
                  {morePosts.map((p) => (
                    <Link prefetch={false}
                      key={p.slug}
                      href={`/blog/${p.slug}`}
                      className="block group"
                    >
                      <div className="text-[11px] text-[#087F9B] font-bold mb-0.5">
                        {p.category}
                      </div>
                      <h5 className="text-xs sm:text-sm font-bold text-[#102B40] group-hover:text-[#087F9B] transition leading-snug">
                        {p.title}
                      </h5>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
