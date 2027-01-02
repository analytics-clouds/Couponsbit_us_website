import type { Metadata } from "next";
import { Suspense } from "react";
import DriffleCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Driffle Discount Code: Get Up to 95% OFF | Jan 2027",
  },
  description:
    "Get the latest Driffle Discount Code and Driffle Promo Code for January 2027. Save up to 95% OFF on XCOM 2 and up to 81% OFF EA SPORTS FC 26.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/driffle-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/driffle-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/driffle-discount-code",
      "en-PK": "https://www.couponsbit.us/stores/driffle-discount-code",
      "x-default": "https://www.couponsbit.us/stores/driffle-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/driffle-discount-code",
    title: "Driffle Discount Code: Get Up to 95% OFF | Jan 2027",
    description:
      "Get the latest Driffle Discount Code and Driffle Promo Code for January 2027. Save up to 95% OFF on XCOM 2 and up to 81% OFF EA SPORTS FC 26.",
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB", "en_PK"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775923/driffle-coupon-code_n2upgl.webp",
        width: 1200,
        height: 630,
        alt: "Driffle Coupon Code & Promo Codes â€“ Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Driffle Discount Code: Get Up to 95% OFF | Jan 2027",
    description:
      "Get the latest Driffle Discount Code and Driffle Promo Code for January 2027. Save up to 95% OFF on XCOM 2 and up to 81% OFF EA SPORTS FC 26.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1781775923/driffle-coupon-code_n2upgl.webp"],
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
  other: { 'geo.region': 'US', 'geo.country': 'US', language: 'en-US' },
};

const driffleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/driffle-discount-code#brand", name: "Driffle", url: "https://driffle.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/driffle-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/driffle-discount-code",
      name: "Driffle Discount Code: Get Up to 95% OFF | Jan 2027",
      description:
        "Get the latest Driffle Discount Code and Driffle Promo Code for January 2027. Save up to 95% OFF on XCOM 2 and up to 81% OFF EA SPORTS FC 26.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/driffle-discount-code#breadcrumb",
      },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/driffle-discount-code#breadcrumb",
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
          name: "Driffle Coupons",
          item: "https://www.couponsbit.us/stores/driffle-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/driffle-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Driffle offer coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Driffle occasionally provides promo codes, discounts, and special offers on gaming products and digital content.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Driffle promo codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest Driffle coupon codes and gaming deals directly on Couponsbit.",
          },
        },
        {
          "@type": "Question",
          name: "What products does Driffle sell?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Driffle offers video game keys, gift cards, gaming subscriptions, software licenses, downloadable content, and in-game currencies.",
          },
        },
        {
          "@type": "Question",
          name: "Can I buy products for multiple gaming platforms?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Driffle supports a variety of gaming ecosystems, including PC and major console platforms.",
          },
        },
        {
          "@type": "Question",
          name: "Are Driffle products delivered digitally?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Many products available through Driffle are delivered digitally, allowing for convenient access after purchase.",
          },
        },
        {
          "@type": "Question",
          name: "Is Couponsbit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Couponsbit is completely free and helps users discover verified coupon codes, discounts, and promotional offers.",
          },
        },
      ],
    },
  ],
};

export default function DriffleStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(driffleSchema),
        }}
      />
      <Suspense fallback={null}>
        <DriffleCouponsContent />
      </Suspense>
    </>
  );
}
