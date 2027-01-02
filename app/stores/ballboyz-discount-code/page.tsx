import type { Metadata } from "next";
import { Suspense } from "react";
import BallboyzCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "BallBoyz Discount Code: 50% OFF Acne Care | Jan 2027";
const DESCRIPTION =
  "Get the latest BallBoyz Discount Code and BallBoyz Promo Code for January 2027. Save 50% OFF acne care kits or $60 OFF the Full Body Acne Gameplan.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/ballboyz-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/ballboyz-discount-code",
      "x-default": "https://www.couponsbit.us/stores/ballboyz-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/ballboyz-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782373660/ballboyz-coupon-code_rduo3k.jpg",
        width: 1200,
        height: 630,
        alt: "Ballboyz Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782373660/ballboyz-coupon-code_rduo3k.jpg"],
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

const ballboyzSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/ballboyz-discount-code#brand", name: "Ballboyz" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/ballboyz-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/ballboyz-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/ballboyz-discount-code#breadcrumb",
      },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/ballboyz-discount-code#breadcrumb",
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
          name: "Ballboyz Coupons",
          item: "https://www.couponsbit.us/stores/ballboyz-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/ballboyz-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Ballboyz?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ballboyz is an athlete-focused skincare brand that develops products designed to address sports-related acne and skincare concerns.",
          },
        },
        {
          "@type": "Question",
          name: "Who are Ballboyz products designed for?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The products are primarily designed for athletes and active individuals who experience skincare challenges related to sweat, training, and sports equipment.",
          },
        },
        {
          "@type": "Question",
          name: "What products does Ballboyz sell?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The brand offers face scrubs, body acne products, skincare bundles, acne patches, and athlete-focused skincare solutions.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Ballboyz coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest Ballboyz coupon codes, promo offers, and athlete skincare deals on CouponsBit.",
          },
        },
        {
          "@type": "Question",
          name: "Is CouponsBit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. CouponsBit is completely free and helps users discover valuable discounts from popular brands.",
          },
        },
      ],
    },
  ],
};

export default function BallboyzStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ballboyzSchema),
        }}
      />
      <Suspense fallback={null}>
        <BallboyzCouponsContent />
      </Suspense>
    </>
  );
}
