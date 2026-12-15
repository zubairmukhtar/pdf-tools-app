const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

if (configuredSiteUrl) {
  const parsedUrl = new URL(configuredSiteUrl);
  if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
    throw new Error("NEXT_PUBLIC_SITE_URL must use HTTP or HTTPS.");
  }
}

export const siteUrl = configuredSiteUrl
  ? new URL(configuredSiteUrl).origin
  : undefined;
