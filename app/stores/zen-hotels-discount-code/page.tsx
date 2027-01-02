import type { Metadata } from "next";
import { Suspense } from "react";
import ZenHotelsCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "ZenHotels Discount Code: Get $35 OFF Hotels | Jan 2027";
const DESCRIPTION =
  "Get the latest ZenHotels Discount Code and ZenHotels Promo Code for January 2027. Save $35 OFF app bookings or book hotel stays from $291.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/zen-hotels-discount-code",
    languages: {
      "en": "https://www.couponsbit.us/stores/zen-hotels-discount-code",
      "x-default": "https://www.couponsbit.us/stores/zen-hotels-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/zen-hotels-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["tr_TR", "de_DE", "en_GB", "en_PK"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782288848/zen-hotels-coupon-code_fbtoik.webp",
        width: 1200,
        height: 630,
        alt: "Zen Hotels Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782288848/zen-hotels-coupon-code_fbtoik.webp"],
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

const zenhotelsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/zen-hotels-discount-code#brand", name: "ZenHotels", url: "https://www.zenhotels.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/zen-hotels-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/zen-hotels-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/zen-hotels-discount-code#breadcrumb",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/zen-hotels-discount-code#breadcrumb",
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
          name: "Zen Hotels Coupons",
          item: "https://www.couponsbit.us/stores/zen-hotels-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/zen-hotels-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is ZenHotels?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ZenHotels is an online accommodation booking platform that allows users to search, compare, and reserve hotels, apartments, resorts, hostels, and vacation rentals worldwide.",
          },
        },
        {
          "@type": "Question",
          name: "What types of accommodations can I book through ZenHotels?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Travelers can choose from hotels, apartments, resorts, hostels, vacation homes, and various other lodging options.",
          },
        },
        {
          "@type": "Question",
          name: "Does ZenHotels have a mobile app?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Travelers can use the ZenHotels app to search properties, manage bookings, and access travel information on the go.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find ZenHotels coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The latest ZenHotels coupon codes, hotel deals, and promotional offers can be found on CouponsBit.",
          },
        },
        {
          "@type": "Question",
          name: "Does ZenHotels provide member-only discounts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The platform occasionally offers exclusive rates and special deals for registered members.",
          },
        },
        {
          "@type": "Question",
          name: "Is CouponsBit free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. CouponsBit is completely free and helps users discover discounts, coupon codes, and special promotions from popular travel brands.",
          },
        },
      ],
    },
  ],
};

export default function ZenHotelsStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(zenhotelsSchema),
        }}
      />
      <Suspense fallback={null}>
        <ZenHotelsCouponsContent />
      </Suspense>
    </>
  );
}
