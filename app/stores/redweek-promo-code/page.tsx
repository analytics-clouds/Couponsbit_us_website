import type { Metadata } from "next";
import { Suspense } from "react";
import RedWeekCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "RedWeek Promo Code 2027: Is There One? Fees & Deals";
const DESCRIPTION =
  "Looking for a RedWeek promo code in 2027? Browse rentals without one, compare membership fees and rental costs, and check discount code options before booking.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/redweek-promo-code",
    languages: {
      "en": "https://www.couponsbit.us/stores/redweek-promo-code",
      "x-default": "https://www.couponsbit.us/stores/redweek-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/redweek-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797330318/redweek-logo.webp",
        width: 1200,
        height: 630,
        alt: "RedWeek Discount Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1797330318/redweek-logo.webp"],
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

const redweekSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/redweek-promo-code#brand", name: "RedWeek", url: "https://www.redweek.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/redweek-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/redweek-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/redweek-promo-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/redweek-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "RedWeek Coupons", item: "https://www.couponsbit.us/stores/redweek-promo-code" },
      ],
    },

    {
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/redweek-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is there a RedWeek coupon code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CouponsBit doesn't currently list one. You can browse listings without a code."
      }
    },
    {
      "@type": "Question",
      "name": "Do renters need a paid membership?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not for a \"Verified & Protected\" rental. A free account is enough."
      }
    },
    {
      "@type": "Question",
      "name": "Is the 5% fee charged if my week stays empty?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. It applies only when the week rents."
      }
    },
    {
      "@type": "Question",
      "name": "What does \"Verified & Protected\" mean?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "RedWeek has verified key details of the offering and handles the booking through its own process. You should still read the terms."
      }
    },
    {
      "@type": "Question",
      "name": "Can I cancel a rental booking?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Cancellation terms can vary, so read the conditions on your booking before paying."
      }
    }
  ]
},
  ],
};

export default function RedWeekStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(redweekSchema) }}
      />
      <Suspense fallback={null}>
        <RedWeekCouponsContent />
      </Suspense>
    </>
  );
}
