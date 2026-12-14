// The canonical address of the site. Production always uses the custom
// domain. Preview deployments use the URL Vercel assigns to them, and local
// development uses localhost, so those never point social cards or the
// sitemap at the live domain by mistake.
export const PRODUCTION_URL = "https://emryzdigital.com";

export const SITE_URL =
  process.env.VERCEL_ENV === "production"
    ? PRODUCTION_URL
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";
