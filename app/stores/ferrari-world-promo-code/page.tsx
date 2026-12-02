import type { Metadata } from "next";
import { Suspense } from "react";
import FerrariWorldCouponsContent from "./_components/StoreCouponsContent";
import { FERRARI_WORLD_COUPONS } from "./_components/offers";

const TITLE = "Ferrari World Promo Code: Up to 25% Off Dining & More | Dec 2026";
const DESCRIPTION =
  "Use a Ferrari World promo code to save up to 25% on dining and shopping, plus enjoy the latest discount code deals with Yas Island benefits in Dec 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/ferrari-world-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/ferrari-world-promo-code",
      "x-default": "https://www.couponsbit.us/stores/ferrari-world-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/ferrari-world-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/ferrari-world-logo.webp",
        width: 1200,
        height: 630,
        alt: "Ferrari World Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/ferrari-world-logo.webp"],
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

const ferrariWorldOffers = FERRARI_WORLD_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Ferrari World ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/ferrari-world-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "Ferrari World Abu Dhabi",
    url: "https://www.ferrariworldabudhabi.com",
  },
}));

const ferrariWorldSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/ferrari-world-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/ferrari-world-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-02",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/ferrari-world-promo-code#breadcrumb" },
    },
    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/ferrari-world-promo-code#brand",
      name: "Ferrari World Abu Dhabi",
      url: "https://www.ferrariworldabudhabi.com",
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/ferrari-world-promo-code#offerlist",
      name: "Ferrari World Promo Codes & Discount Codes",
      description: "Latest verified Ferrari World Abu Dhabi promo codes, discount codes and ticket deals.",
      url: "https://www.couponsbit.us/stores/ferrari-world-promo-code",
      numberOfItems: FERRARI_WORLD_COUPONS.length,
      itemListElement: ferrariWorldOffers.map((offer, index) => ({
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
      "@id": "https://www.couponsbit.us/stores/ferrari-world-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Ferrari World Coupons", item: "https://www.couponsbit.us/stores/ferrari-world-promo-code" },
      ],
    },
   {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Where is Ferrari World located?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ferrari World is located on Yas Island in Abu Dhabi, United Arab Emirates. It is approximately 15 minutes from Zayed International Airport and around 50 minutes by car from Dubai, depending on traffic."
      }
    },
    {
      "@type": "Question",
      "name": "Does Ferrari World offer coupon codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ferrari World and its authorized booking partners may offer promotional codes, seasonal discounts, and special ticket deals. You can check CouponsBit for available Ferrari World coupon codes before booking."
      }
    },
    {
      "@type": "Question",
      "name": "How much does a Ferrari World ticket cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Indicative listed prices include AED 345 for a single-day ticket and AED 435 for a one-day, two-park ticket. Prices and availability may change, so check the official website before purchasing."
      }
    },
    {
      "@type": "Question",
      "name": "Is Ferrari World suitable for children?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Ferrari World offers family-friendly attractions and experiences for younger visitors, including Junior Grand Prix, Bell' Italia, and Nello's Adventureland. Some rides have height and safety restrictions."
      }
    },
    {
      "@type": "Question",
      "name": "What is the fastest ride at Ferrari World?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Formula Rossa is famous for reaching speeds of up to 240 km/h, making it one of the world's fastest roller coasters. Check its current operating status before planning your visit."
      }
    },
    {
      "@type": "Question",
      "name": "Can I visit multiple theme parks with one ticket?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Ferrari World offers multi-park ticket options that provide access to selected Yas Island theme parks. Depending on the ticket, you may be able to visit two, three, or four parks."
      }
    },
    {
      "@type": "Question",
      "name": "Can I change or cancel my Ferrari World ticket?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ticket cancellation and date-change policies depend on the ticket type and booking conditions. Review the applicable terms before confirming your purchase."
      }
    },
    {
      "@type": "Question",
      "name": "Is Ferrari World an indoor theme park?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Ferrari World is a fully air-conditioned indoor theme park, making it a convenient attraction to visit throughout the year."
      }
    }
  ]
},
  ],
};

export default function FerrariWorldStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ferrariWorldSchema),
        }}
      />
      <Suspense fallback={null}>
        <FerrariWorldCouponsContent />
      </Suspense>
    </>
  );
}
