import type { Metadata } from "next";
import { Suspense } from "react";
import SimbyeCouponsContent from "./_components/StoreCouponsContent";
import { SIMBYE_COUPONS } from "./_components/offers";

const TITLE = "Simbye Promo Code: Up to 35% Off eSIM Plans | Nov 2026";
const DESCRIPTION =
  "Use a Simbye promo code to save up to 35% on travel eSIM plans and enjoy a discount code for 15% off your first order. Verified deals for Nov 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/simbye-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/simbye-promo-code",
      "x-default": "https://www.couponsbit.us/stores/simbye-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/simbye-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796016744/simbye-logo.webp",
        width: 1200,
        height: 630,
        alt: "Simbye Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796016744/simbye-logo.webp"],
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

const simbyeOffers = SIMBYE_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Simbye ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/simbye-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "Simbye",
    url: "https://simbye.com",
  },
}));

const simbyeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/simbye-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/simbye-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-11-30",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/simbye-promo-code#breadcrumb",
      },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/simbye-promo-code#brand",
      name: "Simbye",
      url: "https://simbye.com",
    },

    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/simbye-promo-code#offerlist",
      name: "Simbye Promo Codes & Discount Codes",
      description:
        "Latest verified Simbye promo codes, discount codes and deals on travel eSIM plans for 190+ countries.",
      url: "https://www.couponsbit.us/stores/simbye-promo-code",
      numberOfItems: SIMBYE_COUPONS.length,
      itemListElement: simbyeOffers.map((offer, index) => ({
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
      "@id": "https://www.couponsbit.us/stores/simbye-promo-code#breadcrumb",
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
          name: "Simbye Coupons",
          item: "https://www.couponsbit.us/stores/simbye-promo-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/simbye-promo-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Simbye Have a Promo Code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Simbye may offer promotional codes and discount deals on travel eSIM plans at different times. Check CouponsBit for currently available Simbye promo codes before purchasing your eSIM.",
          },
        },
        {
          "@type": "Question",
          name: "How Does Simbye eSIM Work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Simbye eSIMs are delivered digitally to your email after purchase. You scan a QR code to install the eSIM on your compatible device — no physical SIM card required. You can activate it before or on arrival at your destination.",
          },
        },
        {
          "@type": "Question",
          name: "What Countries Does Simbye Cover?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Simbye offers travel eSIM plans for 190+ countries. Country-specific plans, regional plans (such as Europe), and a Worldwide eSIM option are available. A custom eSIM plan lets you select up to 10 countries in a single plan.",
          },
        },
      ],
    },
  ],
};

export default function SimbyeStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(simbyeSchema),
        }}
      />
      <Suspense fallback={null}>
        <SimbyeCouponsContent />
      </Suspense>
    </>
  );
}
