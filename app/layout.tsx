import type { Metadata, Viewport } from "next";
import { Caveat, Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import {
  ADDRESS,
  ADDRESS_TEXT,
  GEO,
  MAP_URL,
  OG_IMAGE,
  OPENING_HOURS,
  PHONE,
  SAME_AS,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_URL
} from "@/lib/seo";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Apam Gula Hangus | Manisnya Bikin Pulang",
    template: "%s | Apam Gula Hangus"
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "food",
  openGraph: {
    type: "website",
    locale: SITE_LOCALE,
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Apam Gula Hangus | Manisnya Bikin Pulang",
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE]
  },
  twitter: {
    card: "summary_large_image",
    title: "Apam Gula Hangus | Manisnya Bikin Pulang",
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  formatDetection: {
    telephone: false,
    address: false,
    email: false
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4a2810",
  colorScheme: "light"
};

/**
 * Structured data untuk Google (rich result bisnis lokal) sekaligus membantu
 * mesin pencari AI memahami entitas, menu, dan jam buka.
 */
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  alternateName: "Apam Gula Hangus Mempawah",
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  logo: `${SITE_URL}/images/logoapam.webp`,
  telephone: PHONE,
  priceRange: "Rp15.000",
  currenciesAccepted: "IDR",
  paymentAccepted: "Tunai, Transfer Bank, QRIS",
  servesCuisine: ["Kue Tradisional", "Jajanan Indonesia"],
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.region,
    postalCode: ADDRESS.postalCode,
    addressCountry: ADDRESS.country
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: GEO.latitude,
    longitude: GEO.longitude
  },
  areaServed: [
    { "@type": "City", name: "Mempawah" },
    { "@type": "City", name: "Pontianak" },
    { "@type": "AdministrativeArea", name: "Kalimantan Barat" }
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: OPENING_HOURS.days,
      opens: OPENING_HOURS.opens,
      closes: OPENING_HOURS.closes
    }
  ],
  sameAs: SAME_AS,
  hasMap: MAP_URL,
  potentialAction: {
    "@type": "OrderAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: WHATSAPP_URL,
      inLanguage: SITE_LANGUAGE
    },
    deliveryMethod: ["http://purl.org/goodrelations/v1#DeliveryModePickUp"]
  },
  hasMenu: {
    "@type": "Menu",
    "@id": `${SITE_URL}/#menu`,
    name: "Menu Apam Gula Hangus",
    inLanguage: SITE_LANGUAGE,
    hasMenuItem: [
      {
        "@type": "MenuItem",
        name: "Apam Gula Hangus Original",
        description: "Apam gula hangus varian original, 10 butir per kotak.",
        offers: {
          "@type": "Offer",
          price: "15000",
          priceCurrency: "IDR",
          availability: "https://schema.org/InStock",
          url: SITE_URL
        }
      },
      {
        "@type": "MenuItem",
        name: "Apam Gula Hangus Cokelat",
        description: "Apam gula hangus varian cokelat, 7 butir per kotak.",
        offers: {
          "@type": "Offer",
          price: "15000",
          priceCurrency: "IDR",
          availability: "https://schema.org/InStock",
          url: SITE_URL
        }
      },
      {
        "@type": "MenuItem",
        name: "Apam Gula Hangus Keju",
        description: "Apam gula hangus varian keju, 7 butir per kotak.",
        offers: {
          "@type": "Offer",
          price: "15000",
          priceCurrency: "IDR",
          availability: "https://schema.org/InStock",
          url: SITE_URL
        }
      }
    ]
  }
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  inLanguage: SITE_LANGUAGE,
  publisher: { "@id": `${SITE_URL}/#business` }
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Apam Gula Hangus buka jam berapa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Apam Gula Hangus buka setiap hari pukul 08.00-17.00 WIB. Untuk pesanan jumlah banyak disarankan pre-order H-1."
      }
    },
    {
      "@type": "Question",
      name: "Berapa harga Apam Gula Hangus per kotak?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Semua varian Rp15.000 per kotak. Varian Original berisi 10 butir, Cokelat dan Keju masing-masing 7 butir."
      }
    },
    {
      "@type": "Question",
      name: "Di mana lokasi Apam Gula Hangus?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Apam Gula Hangus berada di ${ADDRESS_TEXT}.`
      }
    },
    {
      "@type": "Question",
      name: "Bagaimana cara memesan Apam Gula Hangus?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Pemesanan melalui WhatsApp ${PHONE.replace("+62", "0")}. Sebutkan varian, jumlah kotak, nama, dan alamat atau titik pengambilan.`
      }
    },
    {
      "@type": "Question",
      name: "Apakah Apam Gula Hangus halal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ya, setiap bahan yang digunakan sudah tersertifikasi halal."
      }
    }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={SITE_LANGUAGE}>
      <body className={`${poppins.variable} ${caveat.variable}`}>
        {children}
        <Analytics />
        <script
          type="application/ld+json"
          // `<` di-escape supaya JSON tidak bisa menutup tag script (XSS).
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              businessJsonLd,
              websiteJsonLd,
              faqJsonLd
            ]).replace(/</g, "\\u003c")
          }}
        />
      </body>
    </html>
  );
}
