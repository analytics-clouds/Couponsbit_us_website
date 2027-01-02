import type { Metadata } from "next";
import { Suspense } from "react";
import OpenartCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "OpenArt Discount Code: Up to 27% OFF | Jan 2027",
  },
  description:
    "Get the latest OpenArt Discount Code and OpenArt Promo Code for January 2027. Save up to 27% OFF annual plans or subscribe from just $14/month with verified offers.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/openart-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/openart-discount-code",
      "en-PK": "https://www.couponsbit.us/stores/openart-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/openart-discount-code",
      "x-default": "https://www.couponsbit.us/stores/openart-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/openart-discount-code",
    title: "OpenArt Discount Code: Up to 27% OFF | Jan 2027",
    description:
      "Get the latest OpenArt Discount Code and OpenArt Promo Code for January 2027. Save up to 27% OFF annual plans or subscribe from just $14/month with verified offers.",
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_PK", "en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782288848/emergent-coupon-code_oeaxoh_aeoxm7.webp",
        width: 1200,
        height: 630,
        alt: "Openart.AI Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "OpenArt Discount Code: Up to 27% OFF | Jan 2027",
    description:
      "Get the latest OpenArt Discount Code and OpenArt Promo Code for January 2027. Save up to 27% OFF annual plans or subscribe from just $14/month with verified offers.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782288848/emergent-coupon-code_oeaxoh_aeoxm7.webp"],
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

const openartSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/openart-discount-code#brand", name: "OpenArt", url: "https://openart.ai" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/openart-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/openart-discount-code",
      name: "OpenArt Discount Code: Up to 27% OFF | Jan 2027",
      description:
        "Get the latest OpenArt Discount Code and OpenArt Promo Code for January 2027. Save up to 27% OFF annual plans or subscribe from just $14/month with verified offers.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/openart-discount-code#breadcrumb",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/openart-discount-code#breadcrumb",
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
          name: "Openart.AI Coupons",
          item: "https://www.couponsbit.us/stores/openart-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/openart-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is OpenArt AI?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "OpenArt AI is an AI-powered image generation platform that helps users create, edit, and customize artwork using artificial intelligence.",
          },
        },
        {
          "@type": "Question",
          name: "Can beginners use OpenArt AI?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The platform is designed to be accessible for both beginners and experienced creators.",
          },
        },
        {
          "@type": "Question",
          name: "What can I create with OpenArt AI?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Users can generate digital art, illustrations, marketing graphics, concept designs, social media visuals, and more.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find OpenArt AI coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest OpenArt AI coupon codes, promo offers, and subscription discounts on CouponsBit.",
          },
        },
        {
          "@type": "Question",
          name: "Does OpenArt AI offer premium plans?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Users can access additional features and capabilities through paid subscription plans.",
          },
        },
        {
          "@type": "Question",
          name: "Is CouponsBit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. CouponsBit is completely free and helps users discover discounts, coupon codes, and special offers from leading brands.",
          },
        },
      ],
    },
  ],
};

export default function OpenartStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(openartSchema),
        }}
      />
      <Suspense fallback={null}>
        <OpenartCouponsContent />
      </Suspense>
    </>
  );
}