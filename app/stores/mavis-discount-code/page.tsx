import { Suspense } from "react";
import type { Metadata } from "next";
import MavisCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Mavis Promo Code: Up to $250 OFF Tire Sets | Jan 2027",
  },
  description:
    "Mavis Promo Code saves up to $250 on tire sets and $35 on wheel alignment services. Find Mavis Discount Code deals with verified Jan 2027 savings.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/mavis-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/mavis-discount-code",
      "x-default": "https://www.couponsbit.us/stores/mavis-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/mavis-discount-code",
    title: "Mavis Promo Code: Up to $250 OFF Tire Sets | Jan 2027",
    description:
      "Mavis Promo Code saves up to $250 on tire sets and $35 on wheel alignment services. Find Mavis Discount Code deals with verified Jan 2027 savings.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1793688836/mavis-logo_fhmyy8.webp",
        width: 1200,
        height: 630,
        alt: "Mavis Discount Code & Coupons – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Mavis Promo Code: Up to $250 OFF Tire Sets | Jan 2027",
    description:
      "Mavis Promo Code saves up to $250 on tire sets and $35 on wheel alignment services. Find Mavis Discount Code deals with verified Jan 2027 savings.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1793688836/mavis-logo_fhmyy8.webp"],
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
    'geo.region': 'US',
    'geo.country': 'US',
    language: 'en-US',
  },
};

const mavisSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/mavis-discount-code#brand", name: "Mavis Tires & Brakes", url: "https://www.mavis.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/mavis-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/mavis-discount-code",
      name: "Mavis Promo Code: Up to $250 OFF Tire Sets | Jan 2027",
      description:
        "Mavis Promo Code saves up to $250 on tire sets and $35 on wheel alignment services. Find Mavis Discount Code deals with verified Jan 2027 savings.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/mavis-discount-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/mavis-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Mavis Coupons", item: "https://www.couponsbit.us/stores/mavis-discount-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/mavis-discount-code#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Where can I find a Mavis discount code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Visit the Mavis page on CouponsBit to check available discount codes and service coupons. You can also check Mavis's official website for current promotional offers."
          }
        },
        {
          "@type": "Question",
          "name": "Does Mavis offer discounts on tires?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Mavis regularly offers discounts on tire purchases, including $50 off when you buy a set of 4 qualifying tires. Check CouponsBit or the Mavis website for current tire deals."
          }
        },
        {
          "@type": "Question",
          "name": "Does Mavis offer oil change coupons?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Mavis offers oil change service coupons that can save you money on conventional and synthetic oil change services. Check CouponsBit for the latest available offers."
          }
        },
        {
          "@type": "Question",
          "name": "Can I book a Mavis appointment online?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Mavis allows customers to schedule tire, oil change, brake, and alignment services online through its website. You can find a nearby location and book a convenient appointment time."
          }
        },
        {
          "@type": "Question",
          "name": "Does Mavis offer free tire rotation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Mavis may offer free tire rotation and balance with qualifying tire purchases. Check the current offer terms on CouponsBit or the Mavis website for eligibility details."
          }
        },
        {
          "@type": "Question",
          "name": "What brands of tires does Mavis carry?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Mavis carries a wide selection of major tire brands including Michelin, Goodyear, Bridgestone, Continental, Pirelli, and more. Visit a Mavis location or check online for available brands and sizes."
          }
        },
        {
          "@type": "Question",
          "name": "Where do I redeem a Mavis discount code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can redeem Mavis discount coupons when booking online or at the service centre. Present the coupon at the time of your appointment or enter the code during online booking."
          }
        }
      ]
    },
  ],
};

export default function MavisStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(mavisSchema) }} />
      <Suspense fallback={null}>
        <MavisCouponsContent />
      </Suspense>
    </>
  );
}
