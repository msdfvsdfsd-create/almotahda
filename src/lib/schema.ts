import { site } from "@/content/site";
import { publishedAreas } from "@/content/areas";
import type { Post } from "@/content/posts";
import type { Service } from "@/content/services";
import { services } from "@/content/services";
import type { Faq } from "@/content/faqs";
import { absoluteUrl } from "./seo";

type JsonLd = Record<string, unknown>;

/** Organization / LocalBusiness / HomeAndConstructionBusiness */
export const organizationSchema: JsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: [site.brandName, site.nameEn],
  slogan: site.tagline,
  description: site.longDescription,
  url: site.url,
  telephone: [site.phoneHref, site.phone2Href],
  email: site.email,
  image: absoluteUrl("/images/almotahda-symbol-clean.png"),
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/images/almotahda-symbol-clean.png"),
    width: 160,
    height: 160,
  },
  founder: {
    "@type": "Person",
    name: site.engineer.name,
    jobTitle: site.engineer.title,
    image: absoluteUrl("/images/eng-mohamed-ali-circle.png"),
  },
  address: {
    "@type": "PostalAddress",
    // streetAddress is emitted only once the owner confirms the exact address
    // (needed for the Google Business Profile / NAP consistency).
    ...(site.address.streetAddress
      ? { streetAddress: site.address.streetAddress }
      : {}),
    addressLocality: site.address.addressLocality,
    addressRegion: site.address.addressRegion,
    addressCountry: site.address.addressCountry,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 30.5877,
    longitude: 31.5020,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "22:00",
    },
  ],
  priceRange: site.priceRange,
  areaServed: [
    { "@type": "City", name: "الزقازيق" },
    ...publishedAreas.map((area) => ({ "@type": "City", name: area.name })),
    { "@type": "AdministrativeArea", name: "محافظة الشرقية" },
  ],
  ...(site.social.length > 0 ? { sameAs: [...site.social] } : {}),
  // Every service page on the site, so search engines and assistants can see
  // the full offer without reading each page.
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "خدمات صيانة التكييف والأجهزة المنزلية",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        url: absoluteUrl(`/services/${service.slug}`),
      },
    })),
  },
};

/** WebSite */
export const websiteSchema: JsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  alternateName: [site.brandName, site.nameEn],
  inLanguage: "ar",
  description: site.description,
  publisher: { "@id": `${site.url}/#organization` },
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
    image: absoluteUrl("/images/brand-signage.jpg"),
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    articleSection: post.category,
    author: {
      "@type": "Person",
      name: site.engineer.name,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/images/almotahda-symbol-clean.png"),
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
    category: "التبريد والتكييف وصيانة الأجهزة المنزلية",
    image: absoluteUrl(service.image),
    provider: { "@id": `${site.url}/#organization` },
    areaServed: [
      ...publishedAreas.map((area) => ({ "@type": "City", name: area.name })),
      { "@type": "AdministrativeArea", name: "محافظة الشرقية" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: {
        "@type": "ContactPoint",
        telephone: [site.phoneHref, site.phone2Href],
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
