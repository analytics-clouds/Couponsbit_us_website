import type { Metadata } from "next";
import { Suspense } from "react";
import NuagewearLosAngelesCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "NuageWear Los Angeles Sale – 39% OFF & Free Shipping",
  },
  description:
    "LA shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. LA delivery in 4-6 days.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/nuage-discount-code/los-angeles",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/nuage-discount-code/los-angeles",
      "x-default": "https://www.couponsbit.us/stores/nuage-discount-code/los-angeles",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/nuage-discount-code/los-angeles",
    title: "NuageWear Los Angeles Sale – 39% OFF & Free Shipping",
    description:
      "LA shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. LA delivery in 4-6 days.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1785318021/nuage-boston_aodwej.webp",
        width: 800,
        height: 375,
        alt: "Nuagewear Coupon Codes for Los Angeles – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "NuageWear Los Angeles Sale – 39% OFF & Free Shipping",
    description:
      "LA shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. LA delivery in 4-6 days.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1785318021/nuage-boston_aodwej.webp"],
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

const nuagewearLosAngelesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/los-angeles#webpage",
      url: "https://www.couponsbit.us/stores/nuage-discount-code/los-angeles",
      name: "NuageWear Los Angeles Sale – 39% OFF & Free Shipping",
      description:
        "LA shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. LA delivery in 4-6 days.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/nuage-discount-code/los-angeles#breadcrumb",
      },
      contentLocation: {
        "@type": "City",
        name: "Los Angeles",
        containedInPlace: {
          "@type": "State",
          name: "California",
        },
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/los-angeles#breadcrumb",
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
          name: "Los Angeles",
          item: "https://www.couponsbit.us/stores/nuage-discount-code/los-angeles",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/los-angeles#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Nuagewear ship to Los Angeles?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — Nuagewear ships to Los Angeles and surrounding areas, including Santa Monica, Venice, Silver Lake and Downtown LA. Standard delivery takes 4–6 business days via USPS or UPS. Free shipping is available on orders over $60.",
          },
        },
        {
          "@type": "Question",
          name: "How long does Nuagewear delivery take to Los Angeles?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Orders shipped to Los Angeles typically arrive within 4–6 business days via standard USPS or UPS. Ordering by Wednesday gives most LA addresses the best chance of weekend delivery.",
          },
        },
        {
          "@type": "Question",
          name: "Do Nuagewear coupon codes work for Los Angeles orders?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — every Nuagewear promo code and deal on this page applies storewide, with no separate Los Angeles-only code required. California's sales tax (~9.5%) is calculated automatically at checkout based on your zip code.",
          },
        },
      ],
    },
  ],
};

export default function NuagewearLosAngelesStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(nuagewearLosAngelesSchema),
        }}
      />
      <Suspense fallback={null}><NuagewearLosAngelesCouponsContent /></Suspense>
    </>
  );
}
