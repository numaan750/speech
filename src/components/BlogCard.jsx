import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function BlogCard({ post }) {
  return (
    <article className="h-full overflow-hidden rounded-3xl border border-[#FDC425]/35 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#D99500] hover:shadow-md">
      <Link
        href={`/blog/${encodeURIComponent(post.slug)}`}
        className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D99500]"
      >
        <div className="p-4 sm:p-4">
          {post.image ? (
            <Image
              src={post.image}
              alt={post.imageAlt}
              width={post.imageWidth}
              height={post.imageHeight}
              unoptimized
              sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 30vw"
              className="aspect-[16/9] w-full rounded-2xl object-contain"
            />
          ) : (
            <div
              role="img"
              aria-label={post.imageAlt}
              className="flex aspect-[3/2] items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFF3C4] to-[#FDC425]/30"
            >
              <span className="px-6 text-center text-xl font-extrabold text-[#8A5A00]">
                Text To Speech
              </span>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col px-5 pb-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#68645A]">
            {post.date && (
              <>
                <time dateTime={post.dateTime || undefined}>{post.date}</time>
                <span aria-hidden="true">&middot;</span>
              </>
            )}
            <span>{post.readTime}</span>
          </div>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[#8A5A00]">
            {post.category}
          </p>
          <h2 className="mt-2 text-xl font-bold leading-snug text-[#1E1E1E] transition-colors group-hover:text-[#8A5A00]">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#454545]">
              {post.excerpt}
            </p>
          )}
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#8A5A00]">
            Read article
            <FaArrowRight aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
