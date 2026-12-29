import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { posts, postSlugs, sortedPosts, POSTS_PER_PAGE } from "@/content/posts";
import { publishedAreas } from "@/content/areas";
import { extraServices } from "@/content/services-extra";

export const dynamic = "force-static";

const lastModifiedFor = (slug: string): string => {
  const post = posts.find((p) => p.slug === slug);
  return post?.modified ?? site.updatedAt;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url;
  const updated = new Date(site.updatedAt);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: updated, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/services`, lastModified: updated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/areas`, lastModified: updated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified: updated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: updated, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/spare-parts`, lastModified: updated, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/what-we-do`, lastModified: updated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/faq`, lastModified: updated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/privacy`, lastModified: updated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: updated, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: updated,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const brandCityRoutes: MetadataRoute.Sitemap = extraServices.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: updated,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const areaRoutes: MetadataRoute.Sitemap = publishedAreas.map((area) => ({
    url: `${baseUrl}/areas/${area.slug}`,
    lastModified: updated,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const totalBlogPages = Math.max(
    1,
    Math.ceil(sortedPosts.length / POSTS_PER_PAGE),
  );
  const blogPageRoutes: MetadataRoute.Sitemap = Array.from(
    { length: Math.max(0, totalBlogPages - 1) },
    (_, i) => ({
      url: `${baseUrl}/blog/page/${i + 2}`,
      lastModified: updated,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    }),
  );

  const blogRoutes: MetadataRoute.Sitemap = postSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(lastModifiedFor(slug)),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...brandCityRoutes,
    ...areaRoutes,
    ...blogRoutes,
    ...blogPageRoutes,
  ];
}
