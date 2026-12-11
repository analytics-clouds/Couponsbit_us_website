import type { Metadata } from "next";
import { Suspense } from "react";
import DecathlonCouponsContent from "./_components/StoreCouponsContent";
import { DECATHLON_COUPONS } from "./_components/offers";

const TITLE = "Decathlon Promo Code: Up to 75% Off + ₹3,000 Savings | Dec 2026";
const DESCRIPTION =
  "Use a Decathlon Promo Code to save up to 75% on sports shoes, fitness gear, and outdoor essentials. Grab a verified Decathlon Discount Code in Dec 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/decathlon-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/decathlon-promo-code",
      "x-default": "https://www.couponsbit.us/stores/decathlon-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/decathlon-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/decathlon-logo.webp",
        width: 1200,
        height: 630,
        alt: "Decathlon Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/decathlon-logo.webp"],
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

const decathlonOffers = DECATHLON_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Decathlon ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/decathlon-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "Decathlon",
    url: "https://www.decathlon.com",
  },
}));

const decathlonSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/decathlon-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/decathlon-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-02",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/decathlon-promo-code#breadcrumb" },
    },
    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/decathlon-promo-code#brand",
      name: "Decathlon",
      url: "https://www.decathlon.com",
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/decathlon-promo-code#offerlist",
      name: "Decathlon Promo Codes & Discount Codes",
      description: "Latest verified Decathlon promo codes, discount codes and deals on sports gear and equipment.",
      url: "https://www.couponsbit.us/stores/decathlon-promo-code",
      numberOfItems: DECATHLON_COUPONS.length,
      itemListElement: decathlonOffers.map((offer, index) => ({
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
      description: "Couponsbit is one of the best coupon websites offering verified coupons, deals, and coupon help for top brands worldwide.",
      inLanguage: "en-US",
      publisher: { "@id": "https://www.couponsbit.us/#organization" },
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
      "@id": "https://www.couponsbit.us/stores/decathlon-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Decathlon Coupons", item: "https://www.couponsbit.us/stores/decathlon-promo-code" },
      ],
    },
    {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Decathlon offer coupon codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Decathlon may offer promotional codes, product discounts, and special deals during selected promotional periods. You can check CouponsBit for available Decathlon coupon codes before shopping."
      }
    },
    {
      "@type": "Question",
      "name": "How can I get a Decathlon promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can explore available Decathlon promo codes and discount offers on CouponsBit. You may also find savings through seasonal promotions, clearance sales, and selected product offers."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use a Decathlon coupon code on sale products?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on the coupon's terms and conditions. Some codes may work on selected discounted products, while others may exclude sale items or specific categories."
      }
    },
    {
      "@type": "Question",
      "name": "What sports does Decathlon offer equipment for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Decathlon offers products for a wide range of activities, including running, cycling, hiking, camping, swimming, fitness, basketball, football, and more."
      }
    },
    {
      "@type": "Question",
      "name": "Does Decathlon offer discounts on sports equipment?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Decathlon periodically offers discounts on selected sports equipment, apparel, footwear, and accessories. The deals available may vary by product and promotional event."
      }
    },
    {
      "@type": "Question",
      "name": "How do I know if my Decathlon coupon code is valid?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Check the coupon's expiry date, eligible products, minimum order requirements, and other restrictions. After applying it at checkout, confirm that the discount is reflected in your order total."
      }
    }
  ]
},
  ],
};

export default function DecathlonStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(decathlonSchema),
        }}
      />
      <Suspense fallback={null}>
        <DecathlonCouponsContent />
      </Suspense>
    </>
  );
}
