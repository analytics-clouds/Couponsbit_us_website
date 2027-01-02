import type { Metadata } from "next";
import { Suspense } from "react";
import AppleCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Apple Promo Code: Get 25% Off With Code MSM | Jan 2027",
  },
  description:
    "Use an Apple Promo Code and Apple Discount Code with code MSM for 25% off eligible purchases and get up to $150 gift card on qualifying Mac and iPad deals. Verified Jan 2027 offers.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/apple-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/apple-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/apple-discount-code",
      "x-default": "https://www.couponsbit.us/stores/apple-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/apple-discount-code",
    title: "Apple Promo Code: 20% Off + $150 Gift Card | Jan 2027",
    description:
      "Use an Apple Promo Code and Apple Discount Code with code MSM for 25% off eligible purchases and get up to $150 gift card on qualifying Mac and iPad deals. Verified Jan 2027 offers.",
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1787205138/apple-logo_vrakxu.webp",
        width: 1200,
        height: 630,
        alt: "Apple Discount Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Apple Promo Code: 20% Off + $150 Gift Card | Jan 2027",
    description:
      "Use an Apple Promo Code and Apple Discount Code with code MSM for 25% off eligible purchases and get up to $150 gift card on qualifying Mac and iPad deals. Verified Jan 2027 offers.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1787205138/apple-logo_vrakxu.webp"],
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

const appleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/apple-discount-code#brand", name: "Apple", url: "https://www.apple.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/apple-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/apple-discount-code",
      name: "Apple Promo Code: 20% Off + $150 Gift Card | Jan 2027",
      description:
        "Use an Apple Promo Code and Apple Discount Code with code MSM for 25% off eligible purchases and get up to $150 gift card on qualifying Mac and iPad deals. Verified Jan 2027 offers.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/apple-discount-code#breadcrumb" },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/apple-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Apple Coupons", item: "https://www.couponsbit.us/stores/apple-discount-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/apple-discount-code#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Where Can I Find an Apple Discount Code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can check CouponsBit for available Apple discount codes, coupons, deals, and promotions before making a purchase."
          }
        },
        {
          "@type": "Question",
          "name": "What Is an Apple Promo Code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An Apple Promo Code is a promotional code that may provide a discount or another benefit on eligible products or purchases."
          }
        },
        {
          "@type": "Question",
          "name": "Does Apple Always Offer Discount Codes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Apple does not continuously run traditional coupon-code promotions. Savings may instead come through education pricing, trade-in offers, seasonal promotions, carrier deals, refurbished products, gift-card promotions, and other incentives."
          }
        },
        {
          "@type": "Question",
          "name": "Does Apple Have Sales?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apple does offer promotional campaigns, but its approach is generally different from retailers that run frequent sitewide percentage-off sales. Promotions can include education savings, trade-in credits, gift cards, carrier offers, refurbished products, and limited-time campaigns."
          }
        },
        {
          "@type": "Question",
          "name": "When Does Apple Run Back-to-School Sales?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apple typically runs education-focused promotions around the back-to-school period. The exact dates and benefits depend on the country and year. Apple's 2026 U.S. promotion runs from July 16 through August 27, while the current India promotion uses the same promotional dates."
          }
        },
        {
          "@type": "Question",
          "name": "Does Apple Offer Student Discounts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Apple provides education pricing for eligible students and educators. Current education offers include special pricing on selected Mac and iPad products and other student-focused benefits."
          }
        },
        {
          "@type": "Question",
          "name": "Does Apple Have a Trade-In Program?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Apple Trade In allows customers to receive credit toward an eligible purchase or an Apple Gift Card when trading in an eligible device."
          }
        },
        {
          "@type": "Question",
          "name": "Can I Buy Refurbished Apple Products?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Apple offers Certified Refurbished products, providing an alternative to buying new devices. Apple's U.S. store states that its refurbished products come with a one-year warranty."
          }
        },
        {
          "@type": "Question",
          "name": "What Products Does Apple Sell?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apple sells iPhone, Mac, iPad, Apple Watch, Apple Vision Pro, AirPods, AirTag, Apple TV 4K, HomePod, accessories, and Apple Gift Cards."
          }
        },
        {
          "@type": "Question",
          "name": "Does Apple Sell Accessories?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Apple has a large accessories section covering chargers, adapters, cases, cables, keyboards, mice, storage, headphones, speakers, Apple Pencil, watch bands, smart-home accessories, gaming products, and more."
          }
        },
        {
          "@type": "Question",
          "name": "Can I Get an Apple Discount on an iPhone?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Potential savings on an iPhone can come from trade-in credit, carrier promotions, seasonal campaigns, or other applicable offers. The exact promotion depends on the country, device, and current campaign. Apple's U.S. store currently advertises carrier deals that can provide significant credit toward eligible iPhone purchases."
          }
        }
      ]
    },
  ],
};

export default function AppleStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appleSchema) }} />
      <Suspense fallback={null}>
        <AppleCouponsContent />
      </Suspense>
    </>
  );
}
