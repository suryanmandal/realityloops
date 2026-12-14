import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.realityloops.in";
  const lastModified = new Date();

  return [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/tryon`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/furniture`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/restaurant`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/forge`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/forge/library`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/services/login`, lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];
}
