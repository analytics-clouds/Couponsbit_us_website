import type { Metadata } from "next";
import { Suspense } from "react";
import BlueCypressCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Blue Cypress Promo Code: 20% Off + Polos from $110 | Jan 2027";
const DESCRIPTION = "Use the latest Blue Cypress promo code and discount code to get 20% off your first order or shop polos from $110. Verified offers for Jan 2027.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/blue-cypress-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/blue-cypress-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/blue-cypress-discount-code",
      "x-default": "https://www.couponsbit.us/stores/blue-cypress-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/blue-cypress-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1786949027/blue-cypress-logo_ax2m7c.webp",
        width: 1200,
        height: 630,
        alt: "Blue Cypress Discount Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1786949027/blue-cypress-logo_ax2m7c.webp"],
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

const blueCypressSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/blue-cypress-discount-code#brand", name: "Blue Cypress" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/blue-cypress-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/blue-cypress-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/blue-cypress-discount-code#breadcrumb" },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/blue-cypress-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Blue Cypress Coupons", item: "https://www.couponsbit.us/stores/blue-cypress-discount-code" },
      ],
    },

    {
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/blue-cypress-discount-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Blue Cypress offer a discount code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Blue Cypress offers sale pricing and promotional opportunities throughout the year. Check CouponsBit for currently available offers before placing your order."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I find a Blue Cypress promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CouponsBit can help you find available Blue Cypress promo codes and other promotional offers in one place."
      }
    },
    {
      "@type": "Question",
      "name": "What does Blue Cypress sell?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Blue Cypress sells golf and lifestyle apparel, including polos, quarter-zips, hoodies, seasonal clothing, and accessories."
      }
    },
    {
      "@type": "Question",
      "name": "Does Blue Cypress sell golf polos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Polos are one of Blue Cypress's core categories. The brand offers solid, striped, printed, and seasonal designs."
      }
    },
    {
      "@type": "Question",
      "name": "How much do Blue Cypress polos cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Prices vary depending on the collection and style. Several Essential Stripe polos are currently priced at $89.95, reduced from $109.95, while other current polo styles are listed at $110."
      }
    },
    {
      "@type": "Question",
      "name": "How much is the Blue Cypress Isaac Quarter-Zip?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Isaac Quarter-Zip is currently listed at $124.95. It is made with 89% recycled polyester and 11% spandex and is available in several colors."
      }
    },
    {
      "@type": "Question",
      "name": "Does Blue Cypress have a sale?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Blue Cypress currently has selected products at reduced prices, including several Essential Stripe polos. Sale availability can change as inventory and seasonal collections are updated."
      }
    },
    {
      "@type": "Question",
      "name": "What is Blue Cypress known for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Blue Cypress is known for golf-inspired apparel that combines performance-focused materials with a polished lifestyle aesthetic. Its clothing is designed to work both on and off the course."
      }
    },
    {
      "@type": "Question",
      "name": "Is Blue Cypress clothing only for golfers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. While golf is an important part of the brand's identity, Blue Cypress positions its clothing for the course, office, and everyday life."
      }
    },
    {
      "@type": "Question",
      "name": "Is CouponsBit free to use?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CouponsBit is free to use. You can browse available Blue Cypress offers and other shopping deals without paying a fee."
      }
    }
  ]
},
  ],
};

export default function BlueCypressStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blueCypressSchema) }} />
      <Suspense fallback={null}>
        <BlueCypressCouponsContent />
      </Suspense>
    </>
  );
}
