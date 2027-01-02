import type { Metadata } from "next";
import { Suspense } from "react";
import Factor75CouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Factor Promo Code CBY50BFAST: 50% Off + Free Breakfast";
const DESCRIPTION =
  "Use Factor promo code CBY50BFAST for 50% off your first box plus free breakfast for 1 year. Check Factor75 discount code terms and renewal costs.";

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
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/factor75-discount-code#brand", name: "Factor75", url: "https://www.factor75.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/factor75-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/factor75-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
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
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the Factor 75 promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Factor promo code CBY50BFAST offers new customers 50% off their first box along with one free breakfast item per box for one year, subject to the promotional terms."
      }
    },
    {
      "@type": "Question",
      "name": "Is the entire first Factor box 50% off?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The 50% discount applies to eligible meal costs. Shipping, taxes, premium meals, upgrades and additional purchases may be charged separately."
      }
    },
    {
      "@type": "Question",
      "name": "Can existing Factor customers use this promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. The CBY50BFAST offer is intended for new Factor customers. Existing subscribers can check their accounts for other available promotions."
      }
    },
    {
      "@type": "Question",
      "name": "Can I cancel my Factor subscription after the first box?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can skip deliveries or cancel your subscription, provided you follow the applicable order cutoff. Make sure to cancel before the next delivery is processed to avoid additional charges. Cancelling also ends the free breakfast benefit."
      }
    },
    {
      "@type": "Question",
      "name": "Why is my Factor promo code not working?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Check that you've entered CBY50BFAST correctly and that you're eligible as a new customer. Also, verify that you've selected an eligible subscription plan. If the discount still doesn't appear, the promotion may have changed or expired."
      }
    }
  ]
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
