import type { Metadata } from "next";
import { Suspense } from "react";
import XteinkCouponsContent from "./_components/StoreCouponsContent";
import { XTEINK_COUPONS } from "./_components/offers";

const TITLE = "Xteink Promo Code: 25% Off X4 Classic eReader | Dec 2026";
const DESCRIPTION =
  "Xteink Promo Code saves 25% on X4 Classic eReader and 20% off storewide products. Grab verified Xteink Deals with Dec 2026 savings.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/xteink-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/xteink-promo-code",
      "x-default": "https://www.couponsbit.us/stores/xteink-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/xteink-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796035135/Xteink-logo.webp",
        width: 1200,
        height: 630,
        alt: "Xteink Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796035135/Xteink-logo.webp"],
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

const xteinkOffers = XTEINK_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Xteink ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/xteink-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "Xteink",
    url: "https://www.xteink.com",
  },
}));

const xteinkSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/xteink-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/xteink-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-02",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/xteink-promo-code#breadcrumb",
      },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/xteink-promo-code#brand",
      name: "Xteink",
      url: "https://www.xteink.com",
    },

    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/xteink-promo-code#offerlist",
      name: "Xteink Promo Codes & Discount Codes",
      description:
        "Latest verified Xteink promo codes, discount codes and deals on custom apparel and DTG printing.",
      url: "https://www.couponsbit.us/stores/xteink-promo-code",
      numberOfItems: XTEINK_COUPONS.length,
      itemListElement: xteinkOffers.map((offer, index) => ({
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
      "@id": "https://www.couponsbit.us/stores/xteink-promo-code#breadcrumb",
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
          name: "Xteink Coupons",
          item: "https://www.couponsbit.us/stores/xteink-promo-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/xteink-promo-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Xteink Have a Promo Code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Xteink may offer promotional codes and discount deals at different times. Check CouponsBit for currently available Xteink promo codes before placing your custom apparel order.",
          },
        },
        {
          "@type": "Question",
          name: "What Is DTG Printing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "DTG (direct-to-garment) printing is a method of printing designs directly onto fabric using specialised inkjet technology. It produces high-quality, full-colour prints and works well for detailed artwork, photos, and complex designs on T-shirts and other apparel.",
          },
        },
        {
          "@type": "Question",
          name: "How Do I Customize Apparel on Xteink?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "To customise apparel on Xteink, visit Xteink.com, select your garment type, upload your design or use their design tools, choose your size and colour options, and proceed to checkout. Apply any available Xteink promo code during checkout to save.",
          },
        },
      ],
    },
  ],
};

export default function XteinkStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(xteinkSchema),
        }}
      />
      <Suspense fallback={null}>
        <XteinkCouponsContent />
      </Suspense>
    </>
  );
}
