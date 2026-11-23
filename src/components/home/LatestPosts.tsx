import Link from "next/link";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";
import { PostCard } from "../PostCard";
import { ArrowLeftIcon } from "../icons";
import { sortedPosts } from "@/content/posts";

/** Homepage: three most recent articles. */
export function LatestPosts() {
  const latest = sortedPosts.slice(0, 3);

  return (
    <section aria-label="أحدث المقالات" className="py-16 sm:py-20">
      <div className="shell">
        <SectionHeading
          eyebrow="المدونة"
          title="أحدث المقالات"
          description="نصائح صيانة عملية مكتوبة بخبرة الفريق، تساعدك على تجنب الأعطال وتقليل التكاليف."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((post, i) => (
            <Reveal key={post.slug} delay={i * 90} className="h-full">
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link prefetch={false} href="/blog" className="btn btn-dark">
            كل المقالات
            <ArrowLeftIcon className="h-5 w-5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
