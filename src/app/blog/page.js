import { Suspense } from "react";
import { connection } from "next/server";
import BlogListingCards from "@/components/BlogListingCards";
import { getBlogPostSummary, getBlogPosts } from "@/lib/blogs";

export const metadata = {
  title: "Text To Speech Blog | Listening Tips & Guides",
  description:
    "Explore guides and helpful articles about text-to-speech, listening, reading, and audio.",
};

function BlogLoading() {
  return (
    <main
      aria-label="Loading blog articles"
      aria-busy="true"
      className="min-h-[60vh] w-full flex-1 bg-[#FBFFEE] pb-16 pt-28 md:pt-32"
    >
      <div className="mycontainer">
        <header className="max-w-3xl animate-pulse">
          <div className="h-4 w-32 rounded bg-[#F6E8B9]" />
          <div className="mt-4 h-10 w-3/4 rounded bg-[#F6E8B9] md:h-14" />
          <div className="mt-5 h-4 max-w-2xl rounded bg-[#F6E8B9]" />
          <div className="mt-2 h-4 w-2/3 max-w-2xl rounded bg-[#F6E8B9]" />
        </header>

        <section aria-label="Loading article cards" className="mt-10 md:mt-14">
          <div className="mb-5 flex items-center justify-between border-b border-[#F6E8B9] pb-3">
            <div className="h-6 w-36 animate-pulse rounded bg-[#F6E8B9]" />
            <div className="h-4 w-16 animate-pulse rounded bg-[#F6E8B9]" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <article
                key={index}
                className="animate-pulse rounded-3xl border border-[#FDC425]/30 bg-white p-4"
              >
                <div className="aspect-[3/2] w-full rounded-2xl bg-[#FFF3C4]" />
                <div className="px-1 pb-1 pt-5">
                  <div className="h-3 w-32 rounded bg-[#F6E8B9]" />
                  <div className="mt-4 h-3 w-24 rounded bg-[#F6E8B9]" />
                  <div className="mt-3 h-6 w-full rounded bg-[#F6E8B9]" />
                  <div className="mt-2 h-6 w-4/5 rounded bg-[#F6E8B9]" />
                  <div className="mt-4 h-4 w-full rounded bg-[#F6E8B9]" />
                  <div className="mt-2 h-4 w-11/12 rounded bg-[#F6E8B9]" />
                  <div className="mt-5 h-4 w-28 rounded bg-[#F6E8B9]" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function BlogMessage({ children, isError = false }) {
  return (
    <div
      className={`rounded-3xl border bg-white px-6 py-12 text-center shadow-sm sm:px-10 ${
        isError ? "border-red-200" : "border-[#FDC425]/35"
      }`}
      role={isError ? "alert" : undefined}
    >
      <p className="text-xl font-bold text-[#1E1E1E]">
        {isError ? "Articles are temporarily unavailable" : "More to listen to"}
      </p>
      <p className="mx-auto mt-3 max-w-xl leading-7 text-[#454545]">
        {children}
      </p>
    </div>
  );
}

async function BlogListing() {
  await connection();
  let posts;

  try {
    posts = await getBlogPosts();
  } catch (error) {
    console.error("Could not load Text To Speech blog articles:", error);
    return (
      <main className="min-h-[60vh] w-full flex-1 bg-[#FBFFEE] pb-16 pt-28 md:pt-32">
        <div className="mycontainer">
          <BlogMessage isError>
            Please try again later. We are working to restore the blog.
          </BlogMessage>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[60vh] w-full flex-1 bg-[#FBFFEE] pb-16 pt-28 md:pt-32">
      <div className="mycontainer min-w-0">
        <header className="max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8A5A00]">
            Text To Speech Blog
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-[#1E1E1E] md:text-6xl">
            Ideas worth listening to
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#454545] md:text-lg">
            Discover helpful articles, practical listening tips, and fresh
            perspectives on turning written words into audio.
          </p>
        </header>

        <section aria-label="Latest articles" className="mt-10 md:mt-14">
          <div className="mb-5 flex items-center justify-between border-b border-[#FDC425]/40 pb-3">
            <h2 className="text-lg font-bold text-[#1E1E1E]">Latest articles</h2>
            {posts.length > 0 && (
              <span className="text-sm text-[#68645A]">
                {posts.length} {posts.length === 1 ? "article" : "articles"}
              </span>
            )}
          </div>
          {posts.length ? (
            <BlogListingCards posts={posts.map(getBlogPostSummary)} />
          ) : (
            <BlogMessage>
              New articles are coming soon. Please check back for ideas and
              guides from Text To Speech.
            </BlogMessage>
          )}
        </section>
      </div>
    </main>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogLoading />}>
      <BlogListing />
    </Suspense>
  );
}
