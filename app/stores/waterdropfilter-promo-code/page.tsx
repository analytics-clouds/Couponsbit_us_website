import type { Metadata } from "next";
import { Suspense } from "react";
import WaterdropCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Waterdrop Filter Promo Code: Up to $500 Off | Jan 2027";
const DESCRIPTION =
  "Save with the latest Waterdrop Filter promo code and discount code. Get up to $500 off, 10% off subscriptions, and 29% off water coolers. Verified Jan 2027 deals.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/waterdropfilter-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/waterdropfilter-promo-code",
      "x-default": "https://www.couponsbit.us/stores/waterdropfilter-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/waterdropfilter-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797848089/waterdropfilter-logo.webp",
        width: 1200,
        height: 630,
        alt: "Waterdrop Filter Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1797848089/waterdropfilter-logo.webp"],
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

const waterdropSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/waterdropfilter-promo-code#brand", name: "Waterdrop", url: "https://www.waterdropfilter.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/waterdropfilter-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/waterdropfilter-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      datePublished: "2026-12-21",
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/waterdropfilter-promo-code#breadcrumb",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/waterdropfilter-promo-code#breadcrumb",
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
          name: "Waterdrop Filter Coupons",
          item: "https://www.couponsbit.us/stores/waterdropfilter-promo-code",
        },
      ],
    },

    {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/waterdropfilter-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How can I find a Waterdrop promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can visit CouponsBit to explore the latest Waterdrop coupon codes, promotional offers and discounts. Check the available deals to find a code that applies to your preferred water filtration product."
      }
    },
    {
      "@type": "Question",
      "name": "How do I use a Waterdrop promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Visit CouponsBit and copy an available Waterdrop promo code. Open the official Waterdrop website, select your preferred product and add it to your cart. Enter the code in the discount field at checkout, apply it and verify the updated order total before completing your purchase."
      }
    },
    {
      "@type": "Question",
      "name": "What products does Waterdrop offer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Waterdrop offers a range of water filtration products, including reverse osmosis systems, under-sink filters, countertop water purifiers, whole-house filtration systems, water filter pitchers, refrigerator filters and replacement cartridges."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I find the latest Waterdrop deals and discounts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can explore the latest Waterdrop coupon codes, seasonal promotions and product discounts on CouponsBit. Compare available offers and check their terms before purchasing a water filtration system or replacement cartridge."
      }
    }
  ]
},
  ],
};

export default function WaterdropStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(waterdropSchema),
        }}
      />
      <Suspense fallback={null}>
        <WaterdropCouponsContent />
      </Suspense>
    </>
  );
}
