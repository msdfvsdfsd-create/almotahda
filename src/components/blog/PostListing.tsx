import Link from "next/link";
import { Reveal } from "../Reveal";
import { PostCard } from "../PostCard";
import { CtaBand } from "../CtaBand";
import { ArrowLeftIcon } from "../icons";
import { POSTS_PER_PAGE, sortedPosts } from "@/content/posts";

/** Blog post grid + pagination, shared by /blog and /blog/page/[page]. */
export function PostListing({ page }: { page: number }) {
  const totalPages = Math.max(
    1,
    Math.ceil(sortedPosts.length / POSTS_PER_PAGE),
  );
  const start = (page - 1) * POSTS_PER_PAGE;
  const pagePosts = sortedPosts.slice(start, start + POSTS_PER_PAGE);

  return (
    <>
      <section aria-label="قائمة المقالات" className="py-16 sm:py-20">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pagePosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 70} className="h-full">
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="صفحات المدونة"
              className="mt-12 flex items-center justify-center gap-2"
            >
              {page > 1 && (
                <Link prefetch={false}
                  href={page === 2 ? "/blog" : `/blog/page/${page - 1}`}
                  className="btn btn-outline-dark"
                  rel="prev"
                >
                  <ArrowLeftIcon className="h-4 w-4 rotate-180" />
                  السابقة
                </Link>
              )}
              {Array.from({ length: totalPages }).map((_, i) => {
                const n = i + 1;
                const href = n === 1 ? "/blog" : `/blog/page/${n}`;
                return (
                  <Link prefetch={false}
                    key={n}
                    href={href}
                    aria-current={n === page ? "page" : undefined}
                    className={`grid h-11 w-11 place-items-center rounded-xl text-sm font-extrabold transition-colors ${
                      n === page
                        ? "bg-navy-800 text-white shadow-md"
                        : "border border-navy-200 bg-white text-navy-700 hover:border-brand-300 hover:text-brand-600"
                    }`}
                  >
                    {n}
                  </Link>
                );
              })}
              {page < totalPages && (
                <Link prefetch={false}
                  href={`/blog/page/${page + 1}`}
                  className="btn btn-outline-dark"
                  rel="next"
                >
                  التالية
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
              )}
            </nav>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
