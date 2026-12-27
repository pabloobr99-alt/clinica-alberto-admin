import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://osteopatiaalbertomatamoros.com";
  return ["", "/reservar", "/privacidad"].map((path) => ({ url: `${base}${path}` }));
}
