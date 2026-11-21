import type { Metadata } from "next";
import { site } from "@/content/site";

export const absoluteUrl = (path: string = "/") =>
  path.startsWith("http") ? path : `${site.url}${path === "/" ? "" : path}`;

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
};

/**
 * Builds complete per-page metadata: unique title/description, canonical,
 * Open Graph and Twitter cards. Titles flow through the root layout template.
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
}: PageMetaInput): Metadata {
  const url = absoluteUrl(canonical ?? path);

  return {
    title: absolute ? { absolute: title } : title,
    description,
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
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
