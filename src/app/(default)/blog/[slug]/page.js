import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import BlogPost from "@/components/BlogPost";
import { getBlogPostPageData } from "@/lib/blogs";

export const instant = false;

const slugPattern = /^[a-z0-9][a-z0-9_-]{0,199}$/i;

export async function generateMetadata({ params }) {
  await connection();
  const { slug } = await params;

  if (!slugPattern.test(slug)) {
    return { title: "Article not found | Text To Speech Blog" };
  }

  try {
    const data = await getBlogPostPageData(slug);
    if (data?.unavailable) {
      return {
        title: "Text To Speech Blog | Listening Tips & Guides",
        description:
          "Explore helpful articles about text-to-speech, listening, reading, and audio.",
      };
    }

    const post = data?.post;

    if (!post) {
      return { title: "Article not found | Text To Speech Blog" };
    }

    return {
      title: `${post.title} | Text To Speech Blog`,
      description: post.excerpt,
    };
  } catch (error) {
    console.error("Could not load Text To Speech article metadata:", error);
    return {
      title: "Text To Speech Blog | Listening Tips & Guides",
      description:
        "Explore helpful articles about text-to-speech, listening, reading, and audio.",
    };
  }
}

function BlogPostLoading() {
  return (
    <main
      aria-label="Loading article"
      aria-busy="true"
      className="min-h-[60vh] w-full flex-1 bg-[#FBFFEE] pb-16 pt-28 md:pt-32"
    >
      <div className="mycontainer">
        <div className="mb-6 flex animate-pulse gap-2">
          <div className="h-4 w-10 rounded bg-[#F6E8B9]" />
          <div className="h-4 w-2 rounded bg-[#F6E8B9]" />
          <div className="h-4 w-12 rounded bg-[#F6E8B9]" />
          <div className="h-4 w-2 rounded bg-[#F6E8B9]" />
          <div className="h-4 w-40 rounded bg-[#F6E8B9]" />
        </div>

        <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          <article className="min-w-0 animate-pulse">
            <div className="h-3 w-24 rounded bg-[#F6E8B9]" />
            <div className="mt-3 h-3 w-48 rounded bg-[#F6E8B9]" />
            <div className="mt-4 h-9 w-4/5 rounded bg-[#F6E8B9] md:h-10" />
            <div className="mt-4 h-4 w-full rounded bg-[#F6E8B9]" />
            <div className="mt-2 h-4 w-3/4 rounded bg-[#F6E8B9]" />
            <div className="mt-6 aspect-[16/9] rounded-2xl bg-white" />
            <section className="mt-6 rounded-2xl border border-[#FDC425]/30 bg-white p-5 md:p-6">
              <div className="h-4 w-40 rounded bg-[#F6E8B9]" />
              <div className="mt-4 h-4 w-full rounded bg-[#F6E8B9]" />
              <div className="mt-2 h-4 w-4/5 rounded bg-[#F6E8B9]" />
              <div className="mt-5 flex gap-3">
                <div className="h-12 w-32 rounded-xl bg-[#F6E8B9]" />
                <div className="h-12 w-28 rounded-xl bg-[#F6E8B9]" />
              </div>
            </section>
            <div className="mt-8 space-y-4">
              <div className="h-6 w-2/3 rounded bg-[#F6E8B9]" />
              <div className="h-4 w-full rounded bg-[#F6E8B9]" />
              <div className="h-4 w-full rounded bg-[#F6E8B9]" />
              <div className="h-4 w-5/6 rounded bg-[#F6E8B9]" />
              <div className="h-6 w-1/2 rounded bg-[#F6E8B9]" />
              <div className="h-4 w-full rounded bg-[#F6E8B9]" />
              <div className="h-4 w-4/5 rounded bg-[#F6E8B9]" />
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28">
            {[0, 1].map((item) => (
              <section
                key={item}
                className="animate-pulse rounded-2xl border border-[#FDC425]/30 bg-white p-5"
              >
                <div className="h-5 w-32 rounded bg-[#F6E8B9]" />
                <div className="mt-4 space-y-3">
                  <div className="h-4 w-full rounded bg-[#F6E8B9]" />
                  <div className="h-4 w-4/5 rounded bg-[#F6E8B9]" />
                  <div className="h-4 w-11/12 rounded bg-[#F6E8B9]" />
                  <div className="h-4 w-2/3 rounded bg-[#F6E8B9]" />
                </div>
              </section>
            ))}
          </aside>
        </div>

        <section className="mt-12 border-t border-[#FDC425]/40 pt-8">
          <div className="animate-pulse">
            <div className="h-3 w-32 rounded bg-[#F6E8B9]" />
            <div className="mt-3 h-7 w-48 rounded bg-[#F6E8B9]" />
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="aspect-[3/2] animate-pulse rounded-2xl border border-[#FDC425]/30 bg-white"
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function BlogUnavailable() {
  return (
    <main className="min-h-[60vh] w-full flex-1 bg-[#FBFFEE] pb-16 pt-28 md:pt-32">
      <div className="mycontainer">
        <p
          role="alert"
          className="rounded-2xl border border-[#FDC425]/35 bg-white p-6 text-center text-[#454545]"
        >
          This article is temporarily unavailable. Please try again later.
        </p>
      </div>
    </main>
  );
}

async function BlogPostContent({ params }) {
  await connection();
  const { slug } = await params;

  if (!slugPattern.test(slug)) {
    notFound();
  }

  let data;
  try {
    data = await getBlogPostPageData(slug);
  } catch (error) {
    console.error("Could not load Text To Speech article:", error);
    return <BlogUnavailable />;
  }

  if (data?.unavailable) {
    return <BlogUnavailable />;
  }

  if (!data) {
    notFound();
  }

  return <BlogPost key={data.post.slug} post={data.post} relatedPosts={data.relatedPosts} />;
}

export default function BlogPostPage({ params }) {
  return (
    <Suspense fallback={<BlogPostLoading />}>
      <BlogPostContent params={params} />
    </Suspense>
  );
}
