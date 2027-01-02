import type { Metadata } from "next";
import { Suspense } from "react";
import HertzContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Hertz Promo Code: Up to 25% Off Car Rentals | Jan 2027",
  },
  description:
    "Hertz Promo Code and Hertz Discount Code offer up to 25% off rentals plus $50 off SUVs and minivans. Grab verified Jan 2027 savings today.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/hertz-discount-code",
    languages: {
      "en": "https://www.couponsbit.us/stores/hertz-discount-code",
      "x-default": "https://www.couponsbit.us/stores/hertz-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/hertz-discount-code",
    title: "Hertz Promo Code: Up to 25% Off Car Rentals | Jan 2027",
    description:
      "Hertz Promo Code and Hertz Discount Code offer up to 25% off rentals plus $50 off SUVs and minivans. Grab verified Jan 2027 savings today.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1791974650/hertz-logo_geobmi.webp",
        width: 1200,
        height: 630,
        alt: "Hertz Discount Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Hertz Promo Code: Up to 25% Off Car Rentals | Jan 2027",
    description:
      "Hertz Promo Code and Hertz Discount Code offer up to 25% off rentals plus $50 off SUVs and minivans. Grab verified Jan 2027 savings today.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1791974650/hertz-logo_geobmi.webp"],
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

const hertzSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/hertz-discount-code#brand", name: "Hertz", url: "https://www.hertz.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/hertz-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/hertz-discount-code",
      name: "Hertz Promo Code: Up to 25% Off Car Rentals | Jan 2027",
      description:
        "Hertz Promo Code and Hertz Discount Code offer up to 25% off rentals plus $50 off SUVs and minivans. Grab verified Jan 2027 savings today.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/hertz-discount-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/hertz-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Hertz Coupons", item: "https://www.couponsbit.us/stores/hertz-discount-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/hertz-discount-code#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does Hertz offer discount codes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hertz promotions and special rates can vary by country and booking conditions. Check CouponsBit for available offers before reserving."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use the same Hertz promo code in every country?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No guarantee applies across all markets. Check the terms for your specific rental location and destination."
          }
        },
        {
          "@type": "Question",
          "name": "Is Hertz Gold+ free to join?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Hertz describes Gold+ as a free membership programme, with benefits subject to eligibility and location."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use a discount code with Hertz Gold+ benefits?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "That depends on the specific offer and rate conditions. Some promotions exclude already-discounted or affiliated rates, so compare the terms before booking."
          }
        }
      ]
    },
  ],
};

export default function HertzPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hertzSchema) }} />
      <Suspense fallback={null}><HertzContent /></Suspense>
    </>
  );
}
