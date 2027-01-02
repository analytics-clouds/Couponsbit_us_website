import type { Metadata } from "next";
import { Suspense } from "react";
import ConverseCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Converse Promo Code: Save 50% on Leather Platforms | Jan 2027",
  },
  description:
    "Save with a Converse Promo Code and Converse Discount Code. Get 50% off Chuck Taylor Leather Platform and 40% off Chuck Taylor Dainty Canvas. Verified Jan 2027.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/converse-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/converse-promo-code",
      "en-GB": "https://www.couponsbit.us/stores/converse-promo-code",
      "en-SG": "https://www.couponsbit.us/stores/converse-promo-code",
      "x-default": "https://www.couponsbit.us/stores/converse-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/converse-promo-code",
    title: "Converse Promo Code: Save 50% on Leather Platforms | Jan 2027",
    description:
      "Save with a Converse Promo Code and Converse Discount Code. Get 50% off Chuck Taylor Leather Platform and 40% off Chuck Taylor Dainty Canvas. Verified Jan 2027.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1793338495/converse-logo_zpgzpr.webp",
        width: 1200,
        height: 630,
        alt: "Converse Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Converse Promo Code: Save 50% on Leather Platforms | Jan 2027",
    description:
      "Save with a Converse Promo Code and Converse Discount Code. Get 50% off Chuck Taylor Leather Platform and 40% off Chuck Taylor Dainty Canvas. Verified Jan 2027.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1793338495/converse-logo_zpgzpr.webp"],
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
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};


const converseSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/converse-promo-code#brand", name: "Converse", url: "https://www.converse.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/converse-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/converse-promo-code",
      name: "Converse Promo Code: Save 50% on Leather Platforms | Jan 2027",
      description:
        "Save with a Converse Promo Code and Converse Discount Code. Get 50% off Chuck Taylor Leather Platform and 40% off Chuck Taylor Dainty Canvas. Verified Jan 2027.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/converse-promo-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/converse-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Converse Coupons", item: "https://www.couponsbit.us/stores/converse-promo-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/converse-promo-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Where can I find a Converse promo code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Visit CouponsBit to check available Converse promo codes and discount codes. You can also explore Converse.com directly for current sale events and special offers.",
          },
        },
        {
          "@type": "Question",
          name: "Does Converse offer student discounts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Converse offers student discounts through eligible verification programmes. Check Converse.com or CouponsBit for the latest student offer details and eligibility requirements.",
          },
        },
        {
          "@type": "Question",
          name: "How do I use a Converse promo code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Add your items to the Converse cart, proceed to checkout, and enter your promo code in the designated discount field. The discount will apply if the code is valid and the order meets the required conditions.",
          },
        },
        {
          "@type": "Question",
          name: "Does Converse offer free shipping?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Converse offers free standard shipping on qualifying orders. Check the current minimum order value and any applicable exclusions on Converse.com.",
          },
        },
        {
          "@type": "Question",
          name: "What is the Converse outlet?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The Converse outlet features discounted sneakers, apparel and accessories from previous collections. Savings in the outlet section can go up to 60% or more, depending on current promotions.",
          },
        },
      ],
    },
  ],
};

export default function ConverseStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(converseSchema) }}
      />
      <Suspense fallback={null}><ConverseCouponsContent /></Suspense>
    </>
  );
}
