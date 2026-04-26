import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://arocant.mx";
  const lastModified = new Date();
  return [
    { url: base, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}#catalogo`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}#nosotros`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}#como-funciona`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}#faq`, lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];
}
