import type { Metadata } from "next";
import { Suspense } from "react";
import AndieSwimContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Andie Swim Promo Code: Up to 60% Off Lanikai One Piece | Jan 2027",
  },
  description:
    "Use an Andie Swim promo code and Andie Swim discount code to save up to 60% on Lanikai One Piece and 40% off clearance swimwear. Verified Jan 2027 deals. Save now.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/andie-swim-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/andie-swim-discount-code",
      "x-default": "https://www.couponsbit.us/stores/andie-swim-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/andie-swim-discount-code",
    title: "Andie Swim Promo Code: Up to 60% Off Lanikai One Piece | Jan 2027",
    description:
      "Use an Andie Swim promo code and Andie Swim discount code to save up to 60% on Lanikai One Piece and 40% off clearance swimwear. Verified Jan 2027 deals. Save now.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1791543378/Andie_swim_discount_code_cnars1.webp",
        width: 1200,
        height: 630,
        alt: "Andie Swim Discount Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Andie Swim Promo Code: Up to 60% Off Lanikai One Piece | Jan 2027",
    description:
      "Use an Andie Swim promo code and Andie Swim discount code to save up to 60% on Lanikai One Piece and 40% off clearance swimwear. Verified Jan 2027 deals. Save now.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1791543378/Andie_swim_discount_code_cnars1.webp"],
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

const andieSwimSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/andie-swim-discount-code#brand", name: "Andie Swim", url: "https://andieswim.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/andie-swim-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/andie-swim-discount-code",
      name: "Andie Swim Promo Code: Up to 60% Off Lanikai One Piece | Jan 2027",
      description:
        "Use an Andie Swim promo code and Andie Swim discount code to save up to 60% on Lanikai One Piece and 40% off clearance swimwear. Verified Jan 2027 deals. Save now.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/andie-swim-discount-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/andie-swim-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Andie Swim Coupons", item: "https://www.couponsbit.us/stores/andie-swim-discount-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/andie-swim-discount-code#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How can I find an Andie Swim discount code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Check the Andie Swim page on CouponsBit for available discount codes, coupons, and promotional offers. Review the terms of each promotion before using it."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use an Andie Swim discount code on every style?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not necessarily. Promotional codes can have specific eligibility requirements and may apply only to certain styles or collections. Check the individual offer for its conditions."
          }
        },
        {
          "@type": "Question",
          "name": "Why isn't my Andie Swim promo code working?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A promo code may have expired, reached its usage limit, or may not be valid for the items in your cart. Check the promotion's terms and make sure the code is entered correctly."
          }
        },
        {
          "@type": "Question",
          "name": "Does Andie Swim offer discounts without promo codes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Andie Swim may run promotions where a discount is applied directly rather than through a coupon code. CouponsBit can help you check for both code-based and other promotional offers."
          }
        },
        {
          "@type": "Question",
          "name": "Should I check CouponsBit before shopping at Andie Swim?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Checking for an Andie Swim discount code before checkout takes only a moment and gives you an opportunity to find an available promotion before paying for your order."
          }
        }
      ]
    },
  ],
};

export default function AndieSwimPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(andieSwimSchema) }} />
      <Suspense fallback={null}>
        <AndieSwimContent />
      </Suspense>
    </>
  );
}
