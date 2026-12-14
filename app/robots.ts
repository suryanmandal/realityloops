import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/adminlogin", "/services/dashboard"],
      },
    ],
    sitemap: "https://www.realityloops.in/sitemap.xml",
  };
}
