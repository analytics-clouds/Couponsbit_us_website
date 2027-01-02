import type { Metadata } from "next";
import { Suspense } from "react";
import UberEatsCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Uber Eats Promo Code: Up to 60% Off Orders | Jan 2027 ",
  },
  description:
    "Use an Uber Eats Promo Code to get up to 60% off orders over $15 and $10 off your first order. Verified Uber Eats Discount Code deals for Jan 2027.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/uber-eats-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/uber-eats-promo-code",
      "en-GB": "https://www.couponsbit.us/stores/uber-eats-promo-code",
      "x-default": "https://www.couponsbit.us/stores/uber-eats-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/uber-eats-promo-code",
    title: "Uber Eats Promo Code: Up to 60% Off Orders | Jan 2027 ",
    description:
      "Use an Uber Eats Promo Code to get up to 60% off orders over $15 and $10 off your first order. Verified Uber Eats Discount Code deals for Jan 2027.",
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1786949027/uber-eats-logo_d4dwih.webp",
        width: 1200,
        height: 630,
        alt: "Uber Eats Promo Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Uber Eats Promo Code: Up to 60% Off Orders | Jan 2027 ",
    description:
      "Use an Uber Eats Promo Code to get up to 60% off orders over $15 and $10 off your first order. Verified Uber Eats Discount Code deals for Jan 2027.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1786949027/uber-eats-logo_d4dwih.webp"],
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

const uberEatsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/uber-eats-promo-code#brand", name: "Uber Eats", url: "https://www.ubereats.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/uber-eats-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/uber-eats-promo-code",
      name: "Uber Eats Promo Code: Up to 60% Off Orders | Jan 2027 ",
      description:
        "Use an Uber Eats Promo Code to get up to 60% off orders over $15 and $10 off your first order. Verified Uber Eats Discount Code deals for Jan 2027.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/uber-eats-promo-code#breadcrumb" },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/uber-eats-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Uber Eats Coupons", item: "https://www.couponsbit.us/stores/uber-eats-promo-code" },
      ],
    },

    {
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/uber-eats-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Uber Eats Have Promo Codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Uber Eats offers promotional codes and other discounts. Available promotions can vary by location, user, restaurant, and order."
      }
    },
    {
      "@type": "Question",
      "name": "Where Can I Find an Uber Eats Promo Code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can check CouponsBit for available Uber Eats promo codes. You can also view promotions available to your account through the Uber Eats app under Account -> Promotions."
      }
    },
    {
      "@type": "Question",
      "name": "Is There an Uber Eats Promo Code for Existing Users?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Existing users may receive promotions through their Uber Eats account, restaurants, emails, or in-app notifications. Not all promotions are available to every customer."
      }
    },
    {
      "@type": "Question",
      "name": "Does Uber Eats Have a First Order Discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Uber Eats may offer promotions specifically for first-time users. Eligibility and terms can vary, so check the current promotion before placing your first order."
      }
    },
    {
      "@type": "Question",
      "name": "Can I Use Two Uber Eats Promo Codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Uber Eats states that only one promo code can be applied to an order."
      }
    },
    {
      "@type": "Question",
      "name": "Can I Apply a Promo Code After Ordering?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Promotions need to be applied before the order is placed. A promo code generally cannot be added after the order has been submitted."
      }
    },
    {
      "@type": "Question",
      "name": "Does Uber Eats Offer Free Delivery?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Uber Eats offers $0 Delivery Fee promotions at participating restaurants, and eligible Uber One members can receive $0 Delivery Fee on qualifying orders. Availability and minimum order requirements vary."
      }
    },
    {
      "@type": "Question",
      "name": "What Is Uber One?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Uber One is a paid membership program offering benefits across eligible Uber and Uber Eats orders and rides. The current U.S. membership page lists plans at $9.99 monthly or $96 annually."
      }
    },
    {
      "@type": "Question",
      "name": "Is CouponsBit Free to Use?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CouponsBit is free to use. You can browse Uber Eats coupon codes, food delivery discounts, restaurant promotions, and other deals without paying a fee."
      }
    }
  ]
},
  ],
};

export default function UberEatsStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(uberEatsSchema) }} />
      <Suspense fallback={null}>
        <UberEatsCouponsContent />
      </Suspense>
    </>
  );
}
