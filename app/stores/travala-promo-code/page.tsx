import type { Metadata } from "next";
import { Suspense } from "react";
import TravalaContent from "./_components/StoreCouponsContent";
import { TRAVALA_COUPONS } from "./_components/offers";

const TITLE = "Travala Promo Code: Up to 65% Off on Flights | Dec 2026";
const DESCRIPTION =
  "Use a Travala promo code to save up to 65% on flights and explore the latest discount code deals, including hotels up to 55% off in Dec 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/travala-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/travala-promo-code",
      "x-default": "https://www.couponsbit.us/stores/travala-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/travala-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/travala-logo.webp",
        width: 1200,
        height: 630,
        alt: "Travala Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/travala-logo.webp"],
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

const travalaOffers = TRAVALA_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Travala ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/travala-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "Travala",
    url: "https://www.travala.com",
  },
}));

const travalaSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/travala-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/travala-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-02",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/travala-promo-code#breadcrumb" },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/travala-promo-code#brand",
      name: "Travala",
      url: "https://www.travala.com",
    },

    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/travala-promo-code#offerlist",
      name: "Travala Promo Codes & Discount Codes",
      description: "Latest verified Travala promo codes, discount codes and deals on hotel bookings, flights, and travel packages.",
      url: "https://www.couponsbit.us/stores/travala-promo-code",
      numberOfItems: TRAVALA_COUPONS.length,
      itemListElement: travalaOffers.map((offer, index) => ({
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
      "@id": "https://www.couponsbit.us/stores/travala-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Travala Coupons", item: "https://www.couponsbit.us/stores/travala-promo-code" },
      ],
    },

    {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Travala?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Travala is an online travel booking platform where users can book hotels, flights, and selected travel experiences. It also supports cryptocurrency payments alongside traditional payment options."
      }
    },
    {
      "@type": "Question",
      "name": "Does Travala offer promo codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Travala may offer promotional discounts, travel deals, and booking offers from time to time. You can check CouponsBit for available Travala promo codes and eligible deals."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use a Travala coupon code for hotel bookings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Some promotional codes may apply to eligible hotel reservations, depending on their terms and conditions. Check the coupon details to confirm whether your selected property and booking dates qualify."
      }
    },
    {
      "@type": "Question",
      "name": "Can I book flights on Travala?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Travala offers flight booking options for selected domestic and international routes. Flight availability, fares, baggage allowance, and booking conditions depend on the airline and itinerary."
      }
    },
    {
      "@type": "Question",
      "name": "Does Travala accept cryptocurrency?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Travala supports several cryptocurrency payment options, in addition to traditional payment methods. Supported currencies and payment availability may change, so check the platform at the time of booking."
      }
    },
    {
      "@type": "Question",
      "name": "Can I earn rewards through Travala?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Travala has offered reward and loyalty benefits through its ecosystem. Eligibility, reward rates, payment requirements, and redemption rules depend on the applicable program terms."
      }
    },
    {
      "@type": "Question",
      "name": "Can I cancel my Travala booking?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Cancellation policies depend on the hotel, flight, travel service, and fare or reservation conditions. Some bookings may be refundable, while others may be non-refundable or subject to cancellation fees."
      }
    },
    {
      "@type": "Question",
      "name": "How can I find the latest Travala discount codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Visit CouponsBit's Travala coupon page to explore available discount codes, promo offers, travel deals, and savings opportunities before completing your booking."
      }
    }
  ]
},

  ],
};

export default function TravalaStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(travalaSchema) }}
      />
      <Suspense fallback={null}>
        <TravalaContent />
      </Suspense>
    </>
  );
}
