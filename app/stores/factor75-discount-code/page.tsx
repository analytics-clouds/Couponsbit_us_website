import type { Metadata } from "next";
import { Suspense } from "react";
import Factor75CouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Factor Coupon Code CB50FG: 50% Off First Box | Dec 2026";
const DESCRIPTION =
  "Use Factor coupon code CB50FG to get 50% off your first meal box plus free Daily Greens. Try CB50BFAST for 50% off and Free Breakfast for 1 Year. Verified promo codes, updated for Dec 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/factor75-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/factor75-discount-code",
      "x-default": "https://www.couponsbit.us/stores/factor75-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/factor75-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782288848/factor75-coupon-code_a7lrym.webp",
        width: 1200,
        height: 630,
        alt: "Factor75 Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782288848/factor75-coupon-code_a7lrym.webp"],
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

const factor75Schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/factor75-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/factor75-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-02",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/factor75-discount-code#breadcrumb",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/factor75-discount-code#breadcrumb",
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
          name: "Factor75 Coupons",
          item: "https://www.couponsbit.us/stores/factor75-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/factor75-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is UniPin?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "UniPin is a digital entertainment payment platform that allows users to purchase gaming currencies, digital content, game credits, and gift cards for popular games and services.",
          },
        },
        {
          "@type": "Question",
          name: "What games can I top up on UniPin?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "UniPin supports a variety of games, including Mobile Legends, Free Fire, PUBG Mobile, Roblox, and many other popular gaming titles.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find UniPin coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest UniPin coupon codes, promo offers, and gaming deals on Couponsbit.",
          },
        },
        {
          "@type": "Question",
          name: "Is UniPin safe to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "UniPin is a widely recognized gaming payment platform used by millions of players worldwide for digital purchases and game top-ups.",
          },
        },
        {
          "@type": "Question",
          name: "Does UniPin offer digital gift cards?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. UniPin offers access to various gaming-related digital products and gift card options.",
          },
        },
        {
          "@type": "Question",
          name: "Is Couponsbit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Couponsbit is completely free and helps users discover coupon codes, promo offers, and discounts from leading brands and digital platforms.",
          },
        },
      ],
    },
  ],
};

export default function Factor75StorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(factor75Schema),
        }}
      />
      <Suspense fallback={null}>
        <Factor75CouponsContent />
      </Suspense>
    </>
  );
}
