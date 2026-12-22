import type { Metadata } from "next";
import { Suspense } from "react";
import NuagewearAtlantaCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "NuageWear Promo Code Atlanta – 39% OFF Activewear",
  },
  description:
    "Atlanta shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. Atlanta delivery in 5-7 days.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/nuage-discount-code/atlanta",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/nuage-discount-code/atlanta",
      "x-default": "https://www.couponsbit.us/stores/nuage-discount-code/atlanta",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/nuage-discount-code/atlanta",
    title: "NuageWear Promo Code Atlanta – 39% OFF Activewear",
    description:
      "Atlanta shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. Atlanta delivery in 5-7 days.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1785320760/nuage-wear-atlanta_wwyono.webp",
        width: 800,
        height: 345,
        alt: "Nuagewear Coupon Codes for Atlanta – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "NuageWear Promo Code Atlanta – 39% OFF Activewear",
    description:
      "Atlanta shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. Atlanta delivery in 5-7 days.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1785320760/nuage-wear-atlanta_wwyono.webp"],
    site: "@couponsbit",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  other: {
    "geo.region": "US",
    "geo.country": "US",
    language: "en-US",
  },
};

const nuagewearAtlantaSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/atlanta#webpage",
      url: "https://www.couponsbit.us/stores/nuage-discount-code/atlanta",
      name: "NuageWear Promo Code Atlanta – 39% OFF Activewear",
      description:
        "Atlanta shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. Atlanta delivery in 5-7 days.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/nuage-discount-code/atlanta#breadcrumb",
      },
      contentLocation: {
        "@type": "City",
        name: "Atlanta",
        containedInPlace: {
          "@type": "State",
          name: "Georgia",
        },
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/atlanta#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.couponsbit.us",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Stores",
          item: "https://www.couponsbit.us/stores",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Nuagewear Coupons",
          item: "https://www.couponsbit.us/stores/nuage-discount-code",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Atlanta",
          item: "https://www.couponsbit.us/stores/nuage-discount-code/atlanta",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/atlanta#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Nuagewear ship to Atlanta?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — Nuagewear ships to Atlanta and surrounding areas, including Midtown, Buckhead, Old Fourth Ward and Decatur. Standard delivery takes 5–7 business days via USPS or UPS. Free shipping is available on orders over $60.",
          },
        },
        {
          "@type": "Question",
          name: "How long does Nuagewear delivery take to Atlanta?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Orders shipped to Atlanta typically arrive within 5–7 business days via standard USPS or UPS. Ordering by Tuesday gives most Atlanta addresses the best chance of weekend delivery.",
          },
        },
        {
          "@type": "Question",
          name: "Do Nuagewear coupon codes work for Atlanta orders?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — every Nuagewear promo code and deal on this page applies storewide, with no separate Atlanta-only code required. Georgia's sales tax (~7.4%) is calculated automatically at checkout based on your zip code.",
          },
        },
      ],
    },
  ],
};

export default function NuagewearAtlantaStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(nuagewearAtlantaSchema),
        }}
      />
      <Suspense fallback={null}><NuagewearAtlantaCouponsContent /></Suspense>
    </>
  );
}
