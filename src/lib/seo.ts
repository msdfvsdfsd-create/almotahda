import type { Metadata } from "next";
import { site } from "@/content/site";

export const absoluteUrl = (path: string = "/") =>
  path.startsWith("http") ? path : `${site.url}${path === "/" ? "" : path}`;

/**
 * Brand tails that the root layout title template already appends.
 * Page titles used to carry the brand too, which produced titles like
 * "… | المتحدة للصيانة | المتحدة للصيانة" (up to 157 characters).
 */
const BRAND_TAILS = [
  site.name,
  `شركة ${site.name}`,
  site.shortName,
  `شركة ${site.shortName}`,
  site.nameEn,
];

const SEPARATORS = ["|", "-", "–", "—"];

/** Removes trailing brand mentions from a page title. */
export function stripBrand(title: string): string {
  let t = title.trim();
  let changed = true;

  while (changed) {
    changed = false;
    for (const brand of BRAND_TAILS) {
      for (const sep of SEPARATORS) {
        for (const tail of [`${sep} ${brand}`, `${sep}${brand}`]) {
          if (t.endsWith(tail)) {
            t = t.slice(0, -tail.length).trim();
            changed = true;
          }
        }
      }
    }
  }

  return t.length > 0 ? t : title.trim();
}

type PageMetaInput = {
  /** Pass `absolute: true` to bypass the root title template (home page). */
  title: string;
  absolute?: boolean;
  description: string;
  /** Path from site root, e.g. "/services/plumbing" */
  path: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Override canonical (rare; e.g. pagination self-canonical) */
  canonical?: string;
  /** Keep the page out of the index (e.g. awaiting owner confirmation). */
  noindex?: boolean;
};

/**
 * Builds complete per-page metadata: unique title/description, canonical,
 * Open Graph and Twitter cards. Titles flow through the root layout template,
 * so any brand already present is stripped first.
 */
export function pageMetadata({
  title,
  absolute = false,
  description,
  path,
  ogType = "website",
  publishedTime,
  modifiedTime,
  canonical,
  noindex = false,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(canonical ?? path);
  const cleanTitle = stripBrand(title);

  return {
    title: absolute ? { absolute: title } : cleanTitle,
    description,
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: canonical ?? path,
    },
    openGraph: {
      ...(ogType === "article"
        ? { type: "article", publishedTime, modifiedTime }
        : { type: "website" }),
      url,
      siteName: site.name,
      locale: site.locale,
      title: cleanTitle,
      description,
      images: [
        {
          url: "/images/brand-signage.jpg",
          width: 1200,
          height: 800,
          alt: site.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
      description,
      images: ["/images/brand-signage.jpg"],
    },
  };
}
