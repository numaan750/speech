import { getSiteUrl } from "@/lib/site";

export default function robots() {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "Google-Extended",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "Amazonbot",
          "Applebot-Extended",
          "Cohere-ai",
          "meta-externalagent",
        ],
        allow: "/",
      },
    ],
    sitemap: new URL("/sitemap.xml", `${siteUrl}/`).toString(),
    host: siteUrl,
  };
}
