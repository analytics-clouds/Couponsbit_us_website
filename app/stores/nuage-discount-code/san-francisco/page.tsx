import type { Metadata } from "next";
import { Suspense } from "react";
import NuagewearSanFranciscoCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "NuageWear San Francisco Deals – 39% OFF Wireless Bras",
  },
  description:
    "SF shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. SF delivery in 4-6 days.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/nuage-discount-code/san-francisco",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/nuage-discount-code/san-francisco",
      "x-default": "https://www.couponsbit.us/stores/nuage-discount-code/san-francisco",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/nuage-discount-code/san-francisco",
    title: "NuageWear San Francisco Deals – 39% OFF Wireless Bras",
    description:
      "SF shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. SF delivery in 4-6 days.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1785319111/nuage-wear-san-francisco_o8bowr.webp",
        width: 800,
        height: 355,
        alt: "Nuagewear Coupon Codes for San Francisco – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "NuageWear San Francisco Deals – 39% OFF Wireless Bras",
    description:
      "SF shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. SF delivery in 4-6 days.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1785319111/nuage-wear-san-francisco_o8bowr.webp"],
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

const nuagewearSanFranciscoSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/san-francisco#webpage",
      url: "https://www.couponsbit.us/stores/nuage-discount-code/san-francisco",
      name: "NuageWear San Francisco Deals – 39% OFF Wireless Bras",
      description:
        "SF shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. SF delivery in 4-6 days.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/nuage-discount-code/san-francisco#breadcrumb",
      },
      contentLocation: {
        "@type": "City",
        name: "San Francisco",
        containedInPlace: {
          "@type": "State",
          name: "California",
        },
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/san-francisco#breadcrumb",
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
          name: "San Francisco",
          item: "https://www.couponsbit.us/stores/nuage-discount-code/san-francisco",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/san-francisco#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Nuagewear ship to San Francisco?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — Nuagewear ships to San Francisco and surrounding areas, including SoMa, the Mission District, the Marina and Nob Hill. Standard delivery takes 4–6 business days via USPS or UPS. Free shipping is available on orders over $60.",
          },
        },
        {
          "@type": "Question",
          name: "How long does Nuagewear delivery take to San Francisco?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Orders shipped to San Francisco typically arrive within 4–6 business days via standard USPS or UPS. Ordering by Wednesday gives most SF addresses the best chance of weekend delivery.",
          },
        },
        {
          "@type": "Question",
          name: "Do Nuagewear coupon codes work for San Francisco orders?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — every Nuagewear promo code and deal on this page applies storewide, with no separate San Francisco-only code required. California's sales tax (~9.5%) is calculated automatically at checkout based on your zip code.",
          },
        },
      ],
    },
  ],
};

export default function NuagewearSanFranciscoStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(nuagewearSanFranciscoSchema),
        }}
      />
      <Suspense fallback={null}><NuagewearSanFranciscoCouponsContent /></Suspense>
    </>
  );
}
