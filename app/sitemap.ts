import type { MetadataRoute } from "next";
import { OG_IMAGE, SITE_URL } from "@/lib/seo";

/**
 * Sitemap statis untuk dua halaman publik. Halaman chatbot sengaja tidak
 * dimasukkan karena hanya utilitas, bukan konten yang ingin diindeks.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-29");

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${SITE_URL}${OG_IMAGE.url}`,
        `${SITE_URL}/images/menu-original.webp`,
        `${SITE_URL}/images/menu-coklat.webp`,
        `${SITE_URL}/images/menu-keju.webp`
      ]
    }
  ];
}
