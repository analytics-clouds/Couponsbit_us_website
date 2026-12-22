import type { Metadata } from "next";
import { Suspense } from "react";
import NuagewearDallasCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "NuageWear Discount Code Dallas – 39% OFF Today",
  },
  description:
    "Dallas shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. Dallas delivery in 5-7 days.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/nuage-discount-code/dallas",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/nuage-discount-code/dallas",
      "x-default": "https://www.couponsbit.us/stores/nuage-discount-code/dallas",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/nuage-discount-code/dallas",
    title: "NuageWear Discount Code Dallas – 39% OFF Today",
    description:
      "Dallas shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. Dallas delivery in 5-7 days.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1785320230/nuage-wear-dallas_vskq9x.webp",
        width: 800,
        height: 345,
        alt: "Nuagewear Coupon Codes for Dallas – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "NuageWear Discount Code Dallas – 39% OFF Today",
    description:
      "Dallas shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. Dallas delivery in 5-7 days.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1785320230/nuage-wear-dallas_vskq9x.webp"],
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

const nuagewearDallasSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/dallas#webpage",
      url: "https://www.couponsbit.us/stores/nuage-discount-code/dallas",
      name: "NuageWear Discount Code Dallas – 39% OFF Today",
      description:
        "Dallas shoppers: 12+ verified Nuagewear codes live. Save up to 39% OFF Stay-Put Bra & NuBloom Bra + free shipping over $60. Dallas delivery in 5-7 days.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/nuage-discount-code/dallas#breadcrumb",
      },
      contentLocation: {
        "@type": "City",
        name: "Dallas",
        containedInPlace: {
          "@type": "State",
          name: "Texas",
        },
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/dallas#breadcrumb",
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
          name: "Dallas",
          item: "https://www.couponsbit.us/stores/nuage-discount-code/dallas",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/nuage-discount-code/dallas#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Nuagewear ship to Dallas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — Nuagewear ships to Dallas and surrounding areas, including Uptown, Deep Ellum, Bishop Arts and downtown. Standard delivery takes 5–7 business days via USPS or UPS. Free shipping is available on orders over $60.",
          },
        },
        {
          "@type": "Question",
          name: "How long does Nuagewear delivery take to Dallas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Orders shipped to Dallas typically arrive within 5–7 business days via standard USPS or UPS. Ordering by Tuesday gives most Dallas addresses the best chance of weekend delivery.",
          },
        },
        {
          "@type": "Question",
          name: "Do Nuagewear coupon codes work for Dallas orders?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — every Nuagewear promo code and deal on this page applies storewide, with no separate Dallas-only code required. Texas's sales tax (~8.2%) is calculated automatically at checkout based on your zip code.",
          },
        },
      ],
    },
  ],
};

export default function NuagewearDallasStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(nuagewearDallasSchema),
        }}
      />
      <Suspense fallback={null}><NuagewearDallasCouponsContent /></Suspense>
    </>
  );
}
