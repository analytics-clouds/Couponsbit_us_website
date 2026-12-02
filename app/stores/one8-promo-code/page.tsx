import type { Metadata } from "next";
import { Suspense } from "react";
import One8CouponsContent from "./_components/StoreCouponsContent";
import { ONE8_COUPONS } from "./_components/offers";

const TITLE = "One8 Promo Code: Up to 45% Off + Extra 5% Prepaid | Dec 2026";
const DESCRIPTION =
  "Use a One8 promo code and discount code to save up to 45% plus an extra 5% off prepaid orders on footwear and apparel in Dec 2026. Verified deals.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/one8-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/one8-promo-code",
      "x-default": "https://www.couponsbit.us/stores/one8-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/one8-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796129839/one8-logo.webp",
        width: 1200,
        height: 630,
        alt: "One8 Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796129839/one8-logo.webp"],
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

const one8Offers = ONE8_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `One8 ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/one8-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "One8",
    url: "https://www.one8.com",
  },
}));

const one8Schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/one8-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/one8-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-02",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/one8-promo-code#breadcrumb",
      },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/one8-promo-code#brand",
      name: "One8",
      url: "https://www.one8.com",
    },

    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/one8-promo-code#offerlist",
      name: "One8 Promo Codes & Discount Codes",
      description:
        "Latest verified One8 promo codes, discount codes and deals on One8 Select clothing, sportswear, and lifestyle products.",
      url: "https://www.couponsbit.us/stores/one8-promo-code",
      numberOfItems: ONE8_COUPONS.length,
      itemListElement: one8Offers.map((offer, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: offer,
      })),
    },

    {
      "@type": "WebSite",
      "@id": "https://www.couponsbit.us/#website",
      url: "https://www.couponsbit.us",
      name: "Couponsbit",
      description:
        "Couponsbit is one of the best coupon websites offering verified coupons, deals, and coupon help for top brands worldwide.",
      inLanguage: "en-US",
      publisher: {
        "@id": "https://www.couponsbit.us/#organization",
      },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/#organization",
      name: "Couponsbit",
      url: "https://www.couponsbit.us",
      logo: {
        "@type": "ImageObject",
        url: "https://www.couponsbit.us/logo.png",
        width: 200,
        height: 60,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Customer Support",
        availableLanguage: "English",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/one8-promo-code#breadcrumb",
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
          name: "One8 Coupons",
          item: "https://www.couponsbit.us/stores/one8-promo-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/one8-promo-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does One8 Have a Promo Code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "One8 may offer promotional codes and discount deals on One8 Select clothing and lifestyle products at different times. Check CouponsBit for currently available One8 promo codes before placing your order.",
          },
        },
        {
          "@type": "Question",
          name: "What Is One8 Select?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "One8 Select is the men's fashion and lifestyle brand co-founded by Indian cricketer Virat Kohli. It offers a range of clothing, accessories, and lifestyle products designed for the modern active lifestyle.",
          },
        },
        {
          "@type": "Question",
          name: "How Do I Apply a One8 Promo Code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Find an available One8 promo code on CouponsBit, copy it, then head to One8.com and apply the code during the checkout process to redeem your discount.",
          },
        },
      ],
    },
  ],
};

export default function One8StorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(one8Schema),
        }}
      />
      <Suspense fallback={null}>
        <One8CouponsContent />
      </Suspense>
    </>
  );
}
