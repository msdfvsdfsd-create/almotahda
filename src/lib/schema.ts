import { site } from "@/content/site";
import type { Post } from "@/content/posts";
import type { Service } from "@/content/services";
import type { Faq } from "@/content/faqs";
import { absoluteUrl } from "./seo";

type JsonLd = Record<string, unknown>;

/** Organization / LocalBusiness — declared once in the root layout. */
export const organizationSchema: JsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: "Al-Motahda Maintenance & Technical Services",
  slogan: site.tagline,
  description: site.longDescription,
  url: site.url,
  telephone: site.phoneHref,
  email: site.email,
  image: absoluteUrl("/images/brand-signage.png"),
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/icon.svg"),
    width: 512,
    height: 512,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.addressLocality,
    addressRegion: site.address.addressRegion,
    addressCountry: site.address.addressCountry,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 30.5877,
    longitude: 31.502,
  },
  priceRange: site.priceRange,
  areaServed: [
    { "@type": "City", name: "الزقازيق" },
    { "@type": "AdministrativeArea", name: "محافظة الشرقية" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Saturday",
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
};

/** WebSite — declared once in the root layout. */
export const websiteSchema: JsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: "ar",
  description: site.description,
  publisher: { "@id": `${site.url}/#website` },
};

export type Crumb = { label: string; href?: string };

export function breadcrumbSchema(crumbs: Crumb[]): JsonLd {
  const items = [{ label: "الرئيسية", href: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: absoluteUrl(c.href) } : {}),
    })),
  };
}

export function articleSchema(post: Post): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.modified,
    inLanguage: "ar",
    image: absoluteUrl("/opengraph-image"),
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    articleSection: post.category,
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/icon.svg"),
      },
    },
  };
}

export function serviceSchema(service: Service): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seo.description,
    url: absoluteUrl(`/services/${service.slug}`),
    serviceType: service.title,
    category: "صيانة وخدمات فنية",
    provider: { "@id": `${site.url}/#organization` },
    areaServed: [
      { "@type": "City", name: "الزقازيق" },
      { "@type": "AdministrativeArea", name: "محافظة الشرقية" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: {
        "@type": "ContactPoint",
        telephone: site.phoneHref,
        contactType: "customer service",
        areaServed: "EG",
        availableLanguage: ["ar"],
      },
    },
  };
}

export function faqSchema(faqs: Faq[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export function webpageSchema({
  title,
  description,
  path,
  type = "WebPage",
}: {
  title: string;
  description: string;
  path: string;
  type?: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name: title,
    description,
    url: absoluteUrl(path),
    inLanguage: "ar",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
  };
}
