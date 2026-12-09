import { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { FaWhatsapp } from "react-icons/fa";
import data from "@/data/site.json";
import GalleryCarousel from "@/components/GalleryCarousel";
import Header from "@/components/Header";
import HeroTransition from "@/components/HeroTransition";
import MenuCarousel from "@/components/MenuCarousel";
import SiteFooter from "@/components/SiteFooter";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import { MENU_ITEMS, SITE_URL } from "@/lib/seo";

const GALLERY_ROTATIONS = [-4.52, -0.89, -2.97, -0.89];

export const metadata: Metadata = {
  alternates: {
    canonical: "/"
  }
};

/**
 * Daftar menu sebagai structured data supaya Google dan mesin pencari AI bisa
 * membaca varian, harga, dan foto tanpa harus merender halaman.
 */
const menuJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Menu Apam Gula Hangus",
  itemListElement: MENU_ITEMS.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Product",
      name: item.name,
      image: `${SITE_URL}${item.image}`,
      description: `${item.name} berisi ${item.quantity}.`,
      offers: {
        "@type": "Offer",
        price: item.price.replace(/[^0-9]/g, ""),
        priceCurrency: "IDR",
        availability: "https://schema.org/InStock"
      }
    }
  }))
};

function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
        part.startsWith("**") ? (
          <strong key={index}>{part.slice(2, -2)}</strong>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  );
}

export default function Home() {
  // Art direction: hanya satu foto hero yang diunduh per breakpoint,
  // supaya mobile tidak ikut mengunduh foto desktop (dan sebaliknya).
  const heroDesktop = getImageProps({
    src: data.hero.image,
    alt: "Apam gula hangus dengan topping keju melimpah tersusun rapi di dalam kotak kardus",
    width: 1600,
    height: 900,
    sizes: "100vw",
    quality: 70
  });
  const heroMobile = getImageProps({
    src: "/images/galeri2.webp",
    alt: "Apam gula hangus baru matang dengan taburan gula",
    width: 944,
    height: 1665,
    sizes: "100vw",
    quality: 70
  });

  return (
    <>
      <Header navigation={data.navigation} logo={data.brand.logo} />

      <main>
        <section className="hero" id="beranda">
          <link
            rel="preload"
            as="image"
            media="(max-width: 900px)"
            imageSrcSet={heroMobile.props.srcSet}
            imageSizes={heroMobile.props.sizes}
          />
          <link
            rel="preload"
            as="image"
            media="(min-width: 901px)"
            imageSrcSet={heroDesktop.props.srcSet}
            imageSizes={heroDesktop.props.sizes}
          />
          <picture>
            <source
              media="(max-width: 900px)"
              srcSet={heroMobile.props.srcSet}
              sizes={heroMobile.props.sizes}
            />
            <img
              {...heroDesktop.props}
              className="hero-bg"
              fetchPriority="high"
              loading="eager"
            />
          </picture>
          <HeroTransition
            images={data.hero.transitions}
            tabletImages={[
              "/images/hero-transition-tablet-1-gap.svg",
              "/images/hero-transition-tablet-2-gap.svg",
              "/images/hero-transition-tablet-3-gap.svg"
            ]}
            mobileImages={[
              "/images/hero-transition-mobile1.webp",
              "/images/hero-transition-mobile2.webp",
              "/images/hero-transition-mobile3.webp"
            ]}
          />
          <div className="hero-content">
            <h1>
              {data.hero.title.split(" ").map((word) => (
                <span key={word}>{word}</span>
              ))}
            </h1>
            <p>{data.hero.description}</p>
          </div>
        </section>

        <section className="story" id="kisah">
          <div className="story-pill">
            <Image
              src={data.story.image}
              alt={data.story.imageAlt}
              fill
              sizes="(max-width: 900px) 210px, 430px"
            />
          </div>
          <h2>{data.story.title}</h2>
          <p>
            <RichText text={data.story.description} />
          </p>
        </section>

        <section className="unique" id="keunikan">
          <Image
            className="unique-bg"
            src={data.unique.background}
            alt=""
            fill
            sizes="100vw"
            /* AVIF membuat tekstur foto ini pecah di layar non-desktop,
               jadi pakai file WebP aslinya. */
            unoptimized
          />
          <h2>
            {data.unique.title.split(" ").map((word) => (
              <span key={word}>{word}</span>
            ))}
          </h2>
          <div className="unique-grid">
            <span className="unique-band" aria-hidden="true" />
            {data.unique.items.map((item) => (
              <article
                className="unique-card"
                key={item.title}
                style={{ "--card-rotation": item.rotation } as CSSProperties}
              >
                <Image
                  className="unique-card-image"
                  src={item.image}
                  alt=""
                  fill
                  /* Kartu di layar kecil justru lebih besar (maks 520px) daripada
                     di desktop (346px), jadi sizes harus mengikuti kenyataan:
                     92vw untuk ponsel, 520px untuk tablet, 346px untuk desktop. */
                  sizes="(max-width: 565px) 92vw, (max-width: 900px) 520px, 346px"
                  quality={90}
                />
                <h3 className="sr-only">{item.title}</h3>
                <p className="sr-only">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="halal" aria-label="Informasi halal">
          <div className="halal-pill">
            <Image
              className="halal-bg"
              src={data.halal.background}
              alt=""
              fill
              sizes="(max-width: 900px) 90vw, 1320px"
            />
            <div className="halal-content">
              <p>
                <RichText text={data.halal.description} />
              </p>
            </div>
          </div>
        </section>

        <section className="menu" id="menu">
          <h2>{data.menu.title}</h2>
          <div className="menu-inner">
            <div className="product-grid">
              {data.menu.products.map((product) => (
                <article className="product-card" key={product.name}>
                  <div className="product-image">
                    <Image
                      src={product.image}
                      alt={`Apam gula hangus rasa ${product.name}`}
                      fill
                      sizes="(max-width: 900px) 90vw, 400px"
                    />
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <strong className="product-price">{product.price}</strong>
                    <span className="product-quantity">{product.quantity}</span>
                  </div>
                </article>
              ))}
            </div>

            <MenuCarousel products={data.menu.products} />

            <div className="order-banner">
              <p>{data.menu.cta.text}</p>
              <a href={data.menu.cta.href} target="_blank" rel="noreferrer">
                <FaWhatsapp aria-hidden="true" />
                <span>{data.menu.cta.button}</span>
              </a>
            </div>
          </div>
        </section>

        <section className="gallery" id="galeri">
          <div className="gallery-heading">
            <Image
              className="gallery-doodle gallery-doodle-left"
              src="/images/doodle-bread.webp"
              alt=""
              width={246}
              height={315}
            />
            <h2>{data.gallery.title}</h2>
            <Image
              className="gallery-doodle gallery-doodle-right"
              src="/images/doodle-bread.webp"
              alt=""
              width={246}
              height={315}
            />
          </div>

          <div className="gallery-grid">
            {data.gallery.items.map((item, index) => {
              /* Caption gambar 2 dan 4 diletakkan di atas foto, sedangkan
                 gambar 1 dan 3 tetap di bawah seperti sebelumnya. */
              const captionAbove = index % 2 === 1;

              return (
                <figure
                  className={`gallery-item${captionAbove ? " is-caption-top" : ""}`}
                  key={item.caption}
                >
                  {captionAbove && <figcaption>{item.caption}</figcaption>}
                  <div
                    className="gallery-image"
                    style={{
                      transform: `rotate(${
                        GALLERY_ROTATIONS[index % GALLERY_ROTATIONS.length]
                      }deg)`
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={`Galeri apam gula hangus: ${item.caption}`}
                      fill
                      sizes="(max-width: 600px) 45vw, (max-width: 1200px) 22vw, 285px"
                    />
                  </div>
                  {!captionAbove && <figcaption>{item.caption}</figcaption>}
                </figure>
              );
            })}
          </div>

          <GalleryCarousel items={data.gallery.items} />
        </section>

        <section className="testimonials" id="testimoni">
          <div className="testimonial-heading">
            <Image
              className="doodle doodle-left"
              src="/images/doodle-apam.webp"
              alt=""
              width={246}
              height={278}
            />
            <h2>
              <span className="testimonial-title-full">
                {data.testimonials.title}
              </span>
              <span className="testimonial-title-short">
                {data.testimonials.titleShort}
              </span>
            </h2>
            <Image
              className="doodle doodle-right"
              src="/images/doodle-apam.webp"
              alt=""
              width={246}
              height={278}
            />
          </div>

          <TestimonialCarousel testimonials={data.testimonials.items} />
          <Image
            className="doodle doodle-mobile-left"
            src="/images/doodle-apam.webp"
            alt=""
            width={246}
            height={278}
          />
        </section>
      </main>

      <script
        type="application/ld+json"
        // `<` di-escape supaya JSON tidak bisa menutup tag script (XSS).
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(menuJsonLd).replace(/</g, "\\u003c")
        }}
      />

      <a className="chatbot-fab" href="/chatbot" aria-label="Buka Chatbot Pampam">
        <Image src="/images/new-pampam-coklat.png" alt="" width={120} height={120} />
      </a>

      <SiteFooter />
    </>
  );
}
