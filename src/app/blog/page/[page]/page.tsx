import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { PostListing } from "@/components/blog/PostListing";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { webpageSchema } from "@/lib/schema";
import { POSTS_PER_PAGE, sortedPosts } from "@/content/posts";

type PageProps = { params: Promise<{ page: string }> };

const totalPages = Math.max(
  1,
  Math.ceil(sortedPosts.length / POSTS_PER_PAGE),
);

export function generateStaticParams() {
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
    page: String(i + 2),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { page } = await params;
  const n = Number(page);
  if (!Number.isInteger(n) || n < 2 || n > totalPages) return {};

  return pageMetadata({
    title: n === 2 ? "المدونة - الصفحة 2" : `المدونة - الصفحة ${n}`,
    description: `مقالات ونصائح الصيانة من فريق المتحدة للصيانة والخدمات الفنية — الصفحة ${n} من ${totalPages}.`,
    path: `/blog/page/${n}`,
  });
}

export default async function BlogPaginationPage({ params }: PageProps) {
  const { page } = await params;
  const n = Number(page);
  if (!Number.isInteger(n) || n < 2 || n > totalPages) notFound();

  return (
    <>
      <PageHeader
        eyebrow="المدونة"
        title={n === 2 ? "أحدث المقالات - الجزء الثاني" : `المقالات - الصفحة ${n}`}
        description={`الصفحة ${n} من ${totalPages} من مدونة المتحدة للصيانة والخدمات الفنية.`}
        crumbs={[{ label: "المدونة", href: "/blog" }, { label: `الصفحة ${n}` }]}
      />
      <JsonLd
        data={webpageSchema({
          title: `المدونة - الصفحة ${n} | المتحدة للصيانة والخدمات الفنية`,
          description: `الصفحة ${n} من مدونة نصائح الصيانة والخدمات الفنية.`,
          path: `/blog/page/${n}`,
          type: "CollectionPage",
        })}
      />
      <PostListing page={n} />
    </>
  );
}
