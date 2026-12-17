import { MetadataRoute } from "next";

const BASE = "https://millecube.com";

// Without this, Next statically generates the sitemap once at build time
// and `lastModified` freezes at that build's date until the next deploy
// (confirmed in the 2026-09 GSC audit — all entries were stuck on
// 2026-06-22, the last deploy date). Revalidate daily instead.
export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: BASE, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/work`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/services/media-advertisement`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/social-media`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/seo`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/marketplace-management`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/website`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/content-creative`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/branding-strategy`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/google-ads`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/digital-marketing-agency-penang`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/web-design-penang`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/blog/digital-marketing-agency-malaysia-guide`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/blog/facebook-ads-malaysia-sme-guide`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
