import data from "@/data/site.json";

/**
 * Satu sumber kebenaran untuk data SEO.
 *
 * Set `NEXT_PUBLIC_SITE_URL` di Vercel (mis. https://apamgulahangus.com) agar
 * canonical, sitemap, robots, dan structured data memakai domain produksi.
 */
const FALLBACK_SITE_URL = "https://apam-gula-hangus.vercel.app";

function resolveSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return FALLBACK_SITE_URL;
  try {
    // Buang garis miring di akhir supaya tidak muncul "//" saat digabung.
    return new URL(raw).toString().replace(/\/+$/, "");
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Apam Gula Hangus";
export const SITE_LOCALE = "id_ID";
export const SITE_LANGUAGE = "id-ID";

export const SITE_DESCRIPTION =
  "Apam gula hangus rumahan dari Kuala Secapah, Mempawah, Kalimantan Barat. Tekstur lembut, aroma karamel khas, topping melimpah. Varian Original, Cokelat, dan Keju Rp15.000 per kotak. Buka setiap hari 08.00-17.00 WIB.";

export const SITE_KEYWORDS = [
  "apam gula hangus",
  "apam gula hangus Mempawah",
  "kue tradisional Mempawah",
  "apam karamel",
  "apam Brunei",
  "jajanan khas Kalimantan Barat",
  "oleh-oleh Mempawah",
  "apam original",
  "apam cokelat",
  "apam keju",
  "kue rumahan halal",
  "pesan apam gula hangus",
  "hampers apam",
  "arisan dan acara"
];

export const OG_IMAGE = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Apam Gula Hangus - kue tradisional karamel khas dari Mempawah"
};

/** Titik peta dari tautan Google Maps yang dipakai di footer. */
export const GEO = {
  latitude: 0.3277651,
  longitude: 108.9665381
};

/** Nomor WhatsApp dalam format internasional, mis. +628973171075. */
export const PHONE = data.footer.contact.whatsappLabel.replace(/^0/, "+62");

/** Profil sosial resmi (tanpa parameter pelacak). */
export const SAME_AS = data.footer.social.links
  .filter((link) => link.icon !== "whatsapp")
  .map((link) => link.href.split("?")[0]);

export const ADDRESS = {
  street: "Kuala Secapah",
  district: "Kec. Mempawah Hilir",
  city: "Kab. Mempawah",
  region: "Kalimantan Barat",
  postalCode: "78914",
  country: "ID"
};

export const ADDRESS_TEXT = data.footer.address;
export const WHATSAPP_URL = data.footer.contact.whatsappHref;
export const MAP_URL = data.footer.map.href;

export const OPENING_HOURS = {
  days: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
  ],
  opens: "08:00",
  closes: "17:00"
};

export const MENU_ITEMS = data.menu.products.map((product) => ({
  name: `Apam Gula Hangus ${product.name}`,
  price: product.price,
  quantity: product.quantity,
  image: product.image
}));
