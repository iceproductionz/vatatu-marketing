import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-05");

  return [
    {
      url: "https://vatatu.co",
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://vatatu.co/privacy",
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
