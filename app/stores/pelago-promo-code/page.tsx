import type { Metadata } from "next";
import { Suspense } from "react";
import PelagoCouponsContent from "./_components/StoreCouponsContent";
import { PELAGO_COUPONS } from "./_components/offers";

const TITLE = "Pelago Promo Code: Up to 52% Off Attraction Passes | Dec 2026";
const DESCRIPTION =
  "Use a Pelago promo code to save 10% in the app and enjoy the latest discount code deals, including up to 52% off the Singapore Attraction Pass in Dec 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/pelago-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/pelago-promo-code",
      "x-default": "https://www.couponsbit.us/stores/pelago-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/pelago-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/pelago-logo.webp",
        width: 1200,
        height: 630,
        alt: "Pelago Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/pelago-logo.webp"],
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

const pelagoOffers = PELAGO_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Pelago ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/pelago-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "Pelago",
    url: "https://www.pelago.com",
  },
}));

const pelagoSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/pelago-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/pelago-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-02",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/pelago-promo-code#breadcrumb" },
    },
    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/pelago-promo-code#brand",
      name: "Pelago",
      url: "https://www.pelago.com",
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/pelago-promo-code#offerlist",
      name: "Pelago Promo Codes & Discount Codes",
      description: "Latest verified Pelago promo codes, discount codes and deals on travel experiences, tours, and attraction tickets.",
      url: "https://www.couponsbit.us/stores/pelago-promo-code",
      numberOfItems: PELAGO_COUPONS.length,
      itemListElement: pelagoOffers.map((offer, index) => ({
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
      "@id": "https://www.couponsbit.us/stores/pelago-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Pelago Coupons", item: "https://www.couponsbit.us/stores/pelago-promo-code" },
      ],
    },
    {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Pelago offer promo codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pelago may offer promotional codes, app discounts, member-exclusive deals, and limited-time offers on selected experiences. Check CouponsBit for available Pelago promo codes before making a booking."
      }
    },
    {
      "@type": "Question",
      "name": "What can I book through Pelago?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can book a wide range of travel experiences, including attraction tickets, tours, sightseeing activities, theme parks, cruises, transportation, wellness experiences, water activities, and more."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use a Pelago coupon code on any booking?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not necessarily. Coupon codes may have restrictions based on the experience, destination, booking amount, customer eligibility, or promotional terms. Always check the coupon details before applying it."
      }
    },
    {
      "@type": "Question",
      "name": "Does Pelago offer discounts on attraction tickets?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pelago may offer deals on selected attractions, tours, and activities. The available discounts depend on current promotions and the specific experience you want to book."
      }
    },
    {
      "@type": "Question",
      "name": "Can I earn rewards when booking through Pelago?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Eligible bookings may allow KrisFlyer members to earn miles, subject to the platform's rewards terms and conditions."
      }
    },
    {
      "@type": "Question",
      "name": "Is Pelago suitable for family travel?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Pelago offers experiences across different categories, including attractions, theme parks, sightseeing tours, recreational activities, and family-friendly experiences. Check age requirements and activity details before booking."
      }
    },
    {
      "@type": "Question",
      "name": "How can I save on Pelago bookings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can look for promotional codes on CouponsBit, check app-exclusive deals, explore eligible membership benefits, and compare activity options before completing your booking."
      }
    }
  ]
},
  ],
};

export default function PelagoStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pelagoSchema),
        }}
      />
      <Suspense fallback={null}>
        <PelagoCouponsContent />
      </Suspense>
    </>
  );
}
