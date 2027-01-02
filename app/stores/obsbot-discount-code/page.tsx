import type { Metadata } from "next";
import { Suspense } from "react";
import ObsbotCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "OBSBOT Promo Code: Tiny 2 Lite From $129 | Jan 2027",
  },
  description:
    "OBSBOT Promo Code and OBSBOT Discount Code feature Tiny 2 Lite from $129 plus Tail Air 4K from $499. Get verified Jan 2027 deals now.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/obsbot-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/obsbot-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/obsbot-discount-code",
      "x-default": "https://www.couponsbit.us/stores/obsbot-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/obsbot-discount-code",
    title: "OBSBOT Promo Code: Tiny 2 Lite From $129 | Jan 2027",
    description:
      "OBSBOT Promo Code and OBSBOT Discount Code feature Tiny 2 Lite from $129 plus Tail Air 4K from $499. Get verified Jan 2027 deals now.",
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782373659/obsbot-coupon-code_rs8fff.jpg",
        width: 1200,
        height: 630,
        alt: "Obsbot Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "OBSBOT Promo Code: Tiny 2 Lite From $129 | Jan 2027",
    description:
      "OBSBOT Promo Code and OBSBOT Discount Code feature Tiny 2 Lite from $129 plus Tail Air 4K from $499. Get verified Jan 2027 deals now.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782373659/obsbot-coupon-code_rs8fff.jpg"],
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


const obsbotSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/obsbot-discount-code#brand", name: "OBSBOT", url: "https://www.obsbot.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/obsbot-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/obsbot-discount-code",
      name: "OBSBOT Promo Code: Tiny 2 Lite From $129 | Jan 2027",
      description:
        "OBSBOT Promo Code and OBSBOT Discount Code feature Tiny 2 Lite from $129 plus Tail Air 4K from $499. Get verified Jan 2027 deals now.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/obsbot-discount-code#breadcrumb",
      },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/obsbot-discount-code#breadcrumb",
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
          name: "Obsbot Coupons",
          item: "https://www.couponsbit.us/stores/obsbot-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/obsbot-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is OBSBOT?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "OBSBOT is an AI camera company that develops intelligent webcams, tracking cameras, and video production tools for creators, businesses, and professionals.",
          },
        },
        {
          "@type": "Question",
          name: "What is OBSBOT best known for?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The brand is best known for its AI-powered tracking webcams and smart camera technology that automatically follows users during recording and streaming.",
          },
        },
        {
          "@type": "Question",
          name: "Are OBSBOT cameras suitable for streaming?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Many OBSBOT products are designed specifically for livestreaming, content creation, video conferencing, and online presentations.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find OBSBOT coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest OBSBOT coupon codes, promo offers, and camera discounts on CouponsBit.",
          },
        },
        {
          "@type": "Question",
          name: "Is CouponsBit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. CouponsBit is completely free and helps shoppers discover savings from popular brands across multiple categories.",
          },
        },
      ],
    },
  ],
};

export default function ObsbotStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(obsbotSchema),
        }}
      />
      <Suspense fallback={null}>
        <ObsbotCouponsContent />
      </Suspense>
    </>
  );
}