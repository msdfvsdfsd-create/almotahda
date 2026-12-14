import { services } from "@/content/services";
import { publishedAreas } from "@/content/areas";
import { sortedPosts } from "@/content/posts";
import { generalFaqs } from "@/content/faqs";
import { site } from "@/content/site";

export const dynamic = "force-static";

const clip = (text: string, max = 180): string =>
  text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;

/**
 * llms.txt: a short, plain-text map of the site for AI answer engines.
 * Generated from the same content the pages use, so it never drifts.
 */
export function GET() {
  const lines: string[] = [
    `# ${site.name} (${site.nameEn})`,
    "",
    `> ${site.longDescription}`,
    "",
    `الموقع: ${site.url}`,
    `النشاط: صيانة وتركيب تكييف وأجهزة منزلية. النطاق: الزقازيق ومحافظة الشرقية، مصر. إشراف: ${site.engineer.name}.`,
    "التكلفة بتتحدد بعد الفحص، وسياسة الضمان بتتوضح حسب العمل وقطعة الغيار.",
    "",
    "## الخدمات",
    ...services.map(
      (service) =>
        `- ${service.title}: ${site.url}/services/${service.slug} — ${clip(service.summary)}`,
    ),
    "",
    "## مناطق الخدمة",
    ...publishedAreas.map(
      (area) => `- ${area.name}: ${site.url}/areas/${area.slug} — ${clip(area.intro)}`,
    ),
    "",
    "## المقالات (الأحدث أولًا)",
    ...sortedPosts
      .slice(0, 20)
      .map((post) => `- ${post.title}: ${site.url}/blog/${post.slug}`),
    "",
    "## الأسئلة الشائعة",
    ...generalFaqs.map((faq) => `- ${faq.q} ${faq.a}`),
    "",
    "## صفحات مهمة",
    `- كل الخدمات: ${site.url}/services`,
    `- كل المناطق: ${site.url}/areas`,
    `- المدونة: ${site.url}/blog`,
    `- نطاق الخدمة وما لا نقدمه: ${site.url}/what-we-do`,
    `- الأسئلة الشائعة: ${site.url}/faq`,
    `- التواصل: ${site.url}/contact`,
    "",
    "## التواصل",
    `هاتف: ${site.phone} / ${site.phone2}`,
    `واتساب: https://wa.me/${site.whatsapp}`,
    `البريد: ${site.email}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
