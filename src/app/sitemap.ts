import { publicArticleImage } from "@/lib/article-image";
import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/wordpress";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://truepath406.com";

  // Last significant changes to these pages. Keep CMS dates separate.
  const siteRevision = "2026-12-12";
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: "2026-12-23",
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${baseUrl}/images/true-path-mountain-road.webp`,
        `${baseUrl}/images/trevor-riggs-author.webp`,
      ],
    },
    {
      url: `${baseUrl}/missoula`,
      lastModified: siteRevision,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${baseUrl}/images/missoula-dusk.svg`],
    },
    {
      url: `${baseUrl}/marketing-audit`,
      lastModified: siteRevision,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${baseUrl}/images/true-path-mountain-road.webp`],
    },
    {
      url: `${baseUrl}/services`,
      lastModified: siteRevision,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/google-profile`,
      lastModified: "2026-12-23",
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${baseUrl}/images/google-profile.webp`],
    },
    {
      url: `${baseUrl}/services/website-builds`,
      lastModified: siteRevision,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${baseUrl}/images/website-builds.webp`],
    },
    {
      url: `${baseUrl}/services/lead-response`,
      lastModified: siteRevision,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${baseUrl}/images/lead-response.webp`],
    },
    {
      url: `${baseUrl}/work`,
      lastModified: siteRevision,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        `${baseUrl}/images/benchmark-automotive.webp`,
        `${baseUrl}/images/united-formulas.webp`,
        `${baseUrl}/images/accurate-auto-repair.webp`,
        `${baseUrl}/images/great-falls-heating-air.webp`,
      ],
    },
    {
      url: `${baseUrl}/services/chatgpt-business-profile`,
      lastModified: siteRevision,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/insights`,
      lastModified: "2026-12-23",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    { url: `${baseUrl}/google-review-link-generator`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/google-review-comparison`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/google-business-profile-audit`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${baseUrl}/checkup`,
      lastModified: "2026-12-23",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: "2026-11-17",
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  // Dynamic blog posts from WordPress. Let CMS failures surface so a
  // deployment cannot silently publish an incomplete sitemap.
  const posts = await getAllPosts();
  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/insights/${post.slug}`,
    lastModified: new Date(post.modified || post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
    // Next 16 writes image:loc as literal XML, including query separators.
    images: [publicArticleImage(post.featuredImage?.node?.sourceUrl).replaceAll("&", "&amp;")],
  }));

  return [...staticPages, ...blogPages];
}
