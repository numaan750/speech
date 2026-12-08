import { connection } from "next/server";
import { getSiteUrl } from "@/lib/site";
import { localizedHomeLocales } from "@/content/home-locales";
import { getBlogPostsResult } from "@/lib/blogs";

export default async function sitemap() {
  await connection();
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const localePaths = ["/", ...localizedHomeLocales.map((locale) => `/${locale}`)];
  const staticPaths = ["/about", "/blog", "/privacy-policy", "/terms-and-conditions"];

  const corePages = [...localePaths, ...staticPaths].map((path) => ({
    url: new URL(path, `${siteUrl}/`).toString(),
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));

  try {
    const result = await getBlogPostsResult();
    if (!result.available) return corePages;

    const blogPages = result.posts
      .filter((post) => {
        return typeof post.slug === "string" &&
          /^[a-z0-9][a-z0-9_-]{0,199}$/i.test(post.slug);
      })
      .map((post) => {
        const postDate = Date.parse(post.dateTime);

        return {
          url: new URL(`/blog/${encodeURIComponent(post.slug)}`, `${siteUrl}/`).toString(),
          lastModified: Number.isFinite(postDate) ? new Date(postDate) : lastModified,
          changeFrequency: "monthly",
          priority: 0.6,
        };
      });

    return [...corePages, ...blogPages];
  } catch (error) {
    console.error("Could not load blog posts for sitemap:", error);
    return corePages;
  }
}
