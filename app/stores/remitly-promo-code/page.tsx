import type { Metadata } from "next";
import { Suspense } from "react";
import RemitlyCouponsContent from "./_components/StoreCouponsContent";
import { REMITLY_COUPONS } from "./_components/offers";

const TITLE = "Remitly Promo Code: $30 Off Transfers + Zero Fees | Dec 2026";
const DESCRIPTION =
  "Remitly Promo Code saves $30 on transfers and offers zero fees on first 5 transfers. Use verified Remitly Discount Code deals with Dec 2026 savings.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/remitly-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/remitly-promo-code",
      "x-default": "https://www.couponsbit.us/stores/remitly-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/remitly-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/Remitly-logo.webp",
        width: 1200,
        height: 630,
        alt: "Remitly Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/Remitly-logo.webp"],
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

const remitlyOffers = REMITLY_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Remitly ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/remitly-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "Remitly",
    url: "https://www.remitly.com",
  },
}));

const remitlySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/remitly-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/remitly-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-02",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/remitly-promo-code#breadcrumb",
      },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/remitly-promo-code#brand",
      name: "Remitly",
      url: "https://www.remitly.com",
    },

    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/remitly-promo-code#offerlist",
      name: "Remitly Promo Codes & Discount Codes",
      description:
        "Latest verified Remitly promo codes, discount codes and deals on international money transfers.",
      url: "https://www.couponsbit.us/stores/remitly-promo-code",
      numberOfItems: REMITLY_COUPONS.length,
      itemListElement: remitlyOffers.map((offer, index) => ({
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
      "@id": "https://www.couponsbit.us/stores/remitly-promo-code#breadcrumb",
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
          name: "Remitly Coupons",
          item: "https://www.couponsbit.us/stores/remitly-promo-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/remitly-promo-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Remitly Have a Promo Code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Remitly may offer promotional codes and transfer fee deals at different times. Check CouponsBit for currently available Remitly promo codes before sending your first international money transfer.",
          },
        },
        {
          "@type": "Question",
          name: "Is Remitly Safe?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Remitly is a licensed money transfer operator regulated in the United States and many other countries. It uses encryption and security measures to protect customer data and funds. Remitly is used by millions of customers to send money internationally.",
          },
        },
        {
          "@type": "Question",
          name: "How Fast Is a Remitly Transfer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Remitly offers two transfer speeds: Express, which delivers funds in minutes to supported bank accounts, and Economy, which typically takes 3–5 business days with lower fees. Transfer times vary by destination country and payment method.",
          },
        },
      ],
    },
  ],
};

export default function RemitlyStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(remitlySchema),
        }}
      />
      <Suspense fallback={null}>
        <RemitlyCouponsContent />
      </Suspense>
    </>
  );
}
