import type { Metadata } from "next";
import { Suspense } from "react";
import NuagewearSeattleCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "NuageWear Seattle Offers – Save 39% + Free Shipping",
  },
  description:
    "Seattle shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. Seattle delivery in 5-6 days.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/nuage-discount-code/seattle",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/nuage-discount-code/seattle",
      "x-default": "https://www.couponsbit.us/stores/nuage-discount-code/seattle",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/nuage-discount-code/seattle",
    title: "NuageWear Seattle Offers – Save 39% + Free Shipping",
    description:
      "Seattle shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. Seattle delivery in 5-6 days.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1785319392/nuage-wear-austin_myp6p9.webp",
        width: 800,
        height: 375,
        alt: "Nuagewear Coupon Codes for Seattle – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "NuageWear Seattle Offers – Save 39% + Free Shipping",
    description:
      "Seattle shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. Seattle delivery in 5-6 days.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1785319392/nuage-wear-austin_myp6p9.webp"],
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

const nuagewearSeattleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/seattle#webpage",
      url: "https://www.couponsbit.us/stores/nuage-discount-code/seattle",
      name: "NuageWear Seattle Offers – Save 39% + Free Shipping",
      description:
        "Seattle shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. Seattle delivery in 5-6 days.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/nuage-discount-code/seattle#breadcrumb",
      },
      contentLocation: {
        "@type": "City",
        name: "Seattle",
        containedInPlace: {
          "@type": "State",
          name: "Washington",
        },
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/seattle#breadcrumb",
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
          name: "Seattle",
          item: "https://www.couponsbit.us/stores/nuage-discount-code/seattle",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/seattle#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Nuagewear ship to Seattle?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — Nuagewear ships to Seattle and surrounding areas, including Capitol Hill, Ballard, Fremont and Queen Anne. Standard delivery takes 5–6 business days via USPS or UPS. Free shipping is available on orders over $60.",
          },
        },
        {
          "@type": "Question",
          name: "How long does Nuagewear delivery take to Seattle?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Orders shipped to Seattle typically arrive within 5–6 business days via standard USPS or UPS. Ordering by Tuesday gives most Seattle addresses the best chance of weekend delivery.",
          },
        },
        {
          "@type": "Question",
          name: "Do Nuagewear coupon codes work for Seattle orders?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — every Nuagewear promo code and deal on this page applies storewide, with no separate Seattle-only code required. Washington's sales tax (~9.3%) is calculated automatically at checkout based on your zip code.",
          },
        },
      ],
    },
  ],
};

export default function NuagewearSeattleStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(nuagewearSeattleSchema),
        }}
      />
      <Suspense fallback={null}><NuagewearSeattleCouponsContent /></Suspense>
    </>
  );
}
