import type { Metadata } from "next";
import { Suspense } from "react";
import NuagewearNewYorkCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Nuagewear Coupon Codes New York – 39% OFF Bras & Free Ship",
  },
  description:
    "New York shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. NY delivery in 5-7 days.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/nuage-discount-code/new-york",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/nuage-discount-code/new-york",
      "x-default": "https://www.couponsbit.us/stores/nuage-discount-code/new-york",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/nuage-discount-code/new-york",
    title: "Nuagewear Coupon Codes New York – 39% OFF Bras & Free Ship",
    description:
      "New York shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. NY delivery in 5-7 days.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1785134598/nuage-waer-new-york_pvvfdk.webp",
        width: 800,
        height: 320,
        alt: "Nuagewear Coupon Codes for New York – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nuagewear Coupon Codes New York – 39% OFF Bras & Free Ship",
    description:
      "New York shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. NY delivery in 5-7 days.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1785134598/nuage-waer-new-york_pvvfdk.webp"],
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

const nuagewearNewYorkSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/new-york#webpage",
      url: "https://www.couponsbit.us/stores/nuage-discount-code/new-york",
      name: "Nuagewear Coupon Codes New York – 39% OFF Bras & Free Ship",
      description:
        "New York shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. NY delivery in 5-7 days.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/nuage-discount-code/new-york#breadcrumb",
      },
      contentLocation: {
        "@type": "State",
        name: "New York",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/new-york#breadcrumb",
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
          name: "New York",
          item: "https://www.couponsbit.us/stores/nuage-discount-code/new-york",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/new-york#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Nuagewear ship to New York?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — Nuagewear ships to all areas of New York, including New York City, Buffalo, Rochester and Yonkers. Standard delivery takes 5–7 business days via USPS or UPS. Free shipping is available on orders over $60.",
          },
        },
        {
          "@type": "Question",
          name: "How long does Nuagewear delivery take to New York?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Orders shipped to New York typically arrive within 5–7 business days via standard USPS or UPS. Orders placed by Tuesday generally arrive before the weekend for most New York addresses.",
          },
        },
        {
          "@type": "Question",
          name: "Do Nuagewear coupon codes work for New York orders?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — all Nuagewear promo codes and deals on this page apply storewide. No separate New York code is needed. New York sales tax (~8.52%) is calculated automatically at checkout based on your zip code.",
          },
        },
      ],
    },
  ],
};

export default function NuagewearNewYorkStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(nuagewearNewYorkSchema),
        }}
      />
      <Suspense fallback={null}><NuagewearNewYorkCouponsContent /></Suspense>
    </>
  );
}
