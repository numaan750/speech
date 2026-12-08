const localSiteUrl = "http://localhost:3000";

export function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelHostname =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  const candidate =
    configuredUrl || (vercelHostname ? `https://${vercelHostname}` : localSiteUrl);

  try {
    return new URL(candidate).origin;
  } catch {
    return localSiteUrl;
  }
}
