import type { Metadata } from "next";
import { Suspense } from "react";
import TalkpalCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Talkpal Discount Code: Save Up to 75% + 14-Day Free Trial | Jan 2027";
const DESCRIPTION =
  "Get the latest Talkpal discount code and save up to 75% on Premium plans. Enjoy verified promo codes, a 14-day free trial, and exclusive offers this Jan 2027.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/talkpal-discount-code",
    languages: {
      "en": "https://www.couponsbit.us/stores/talkpal-discount-code",
      "x-default": "https://www.couponsbit.us/stores/talkpal-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/talkpal-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["de_DE", "ja_JP", "en_AU", "en_GB", "en_PK"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782288847/talkpal-coupon-code_gozaoz.webp",
        width: 1200,
        height: 630,
        alt: "Talkpal.AI Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782288847/talkpal-coupon-code_gozaoz.webp"],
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

const talkpalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/talkpal-discount-code#brand", name: "Talkpal", url: "https://talkpal.ai" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/talkpal-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/talkpal-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/talkpal-discount-code#breadcrumb",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/talkpal-discount-code#breadcrumb",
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
          name: "Talkpal.AI Coupons",
          item: "https://www.couponsbit.us/stores/talkpal-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/talkpal-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Talkpal AI?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Talkpal AI is an AI-powered language-learning platform that helps users practice conversations, improve pronunciation, and build language skills through interactive learning experiences.",
          },
        },
        {
          "@type": "Question",
          name: "Is Talkpal AI suitable for beginners?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The platform is designed to support learners at different proficiency levels, including beginners.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use Talkpal AI on mobile devices?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Users can access Talkpal AI through supported mobile devices and other compatible platforms.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Talkpal AI coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest Talkpal AI coupon codes, promo offers, and subscription discounts on CouponsBit.",
          },
        },
        {
          "@type": "Question",
          name: "Does Talkpal AI support multiple languages?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The platform offers learning opportunities across numerous languages.",
          },
        },
        {
          "@type": "Question",
          name: "Is CouponsBit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. CouponsBit is completely free and helps users discover valuable discounts and promotional offers from leading brands.",
          },
        },
      ],
    },
  ],
};

export default function TalkpalStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(talkpalSchema),
        }}
      />
      <Suspense fallback={null}>
        <TalkpalCouponsContent />
      </Suspense>
    </>
  );
}
