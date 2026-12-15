import Link from "next/link";
import { ArrowLeftIcon, ServiceIcon } from "./icons";
import { accentGradient, accentSoft } from "@/lib/accents";
import type { Post } from "@/content/posts";
import { getServiceBySlug } from "@/content/services";

const dateFormatter = new Intl.DateTimeFormat("ar-EG", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function formatDate(iso: string) {
  return dateFormatter.format(new Date(iso));
}

/** Blog card with a branded gradient cover (icon watermark + category). */
export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const postService = post.relatedService
    ? getServiceBySlug(post.relatedService)
    : undefined;
  const cover = (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${accentGradient[post.accent]} ${
        featured ? "aspect-[16/9]" : "aspect-[16/10]"
      }`}
    >
      {/* oversized watermark icon */}
      <ServiceIcon
        name={post.icon}
        className="absolute -bottom-6 -start-4 h-36 w-36 text-white/15"
        aria-hidden
      />
      <ServiceIcon
        name={post.icon}
        className="absolute end-16 top-8 h-16 w-16 text-white/10"
        aria-hidden
      />
      <span className="absolute start-4 top-4 rounded-lg bg-navy-950/70 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
        {post.category}
      </span>
      <span
        dir="ltr"
        className="absolute bottom-4 end-4 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-extrabold text-navy-800"
      >
        {formatDate(post.date)}
      </span>
    </div>
  );

  return (
    <article className="group card flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-soft">
      <Link prefetch={false}
        href={`/blog/${post.slug}`}
        className="block focus-visible:outline-offset-[-3px]"
        aria-label={post.title}
        tabIndex={-1}
      >
        {cover}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-navy-500">
          <span className={`rounded-md px-2 py-1 ${accentSoft[post.accent]}`}>
            {post.category}
          </span>
          <span>{post.readingMinutes} دقائق قراءة</span>
        </div>

        <h3
          className={`mt-3 font-extrabold leading-snug text-navy-800 transition-colors group-hover:text-brand-600 ${
            featured ? "text-xl" : "text-base"
          }`}
        >
          <Link prefetch={false} href={`/blog/${post.slug}`} className="focus-visible:outline-offset-4">
            {post.title}
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-7 text-navy-600">
          {post.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <Link prefetch={false}
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-600"
          >
            اقرأ المقال
            <ArrowLeftIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </Link>
          {postService && (
            <Link prefetch={false}
              href={`/services/${postService.slug}`}
              className="inline-flex items-center gap-1 rounded-lg bg-navy-50 px-2.5 py-1 text-xs font-bold text-navy-700 transition-colors hover:bg-brand-50 hover:text-brand-600"
            >
              {postService.shortTitle}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
