import type { Metadata } from "next";
import { Suspense } from "react";
import AirpazCouponsContent from "./_components/StoreCouponsContent";
import { AIRPAZ_COUPONS } from "./_components/offers";

const TITLE = "Airpaz Promo Code: Delhi to Moscow Flights Up to 92% Off | Dec 2026";
const DESCRIPTION =
  "Use an Airpaz promo code to save on Delhi to Moscow flights up to 92% off and explore the latest discount code deals on affordable routes in Dec 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/airpaz-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/airpaz-promo-code",
      "x-default": "https://www.couponsbit.us/stores/airpaz-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/airpaz-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/airpaz-logo.webp",
        width: 1200,
        height: 630,
        alt: "Airpaz Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/airpaz-logo.webp"],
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

const airpazOffers = AIRPAZ_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Airpaz ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/airpaz-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "Airpaz",
    url: "https://www.airpaz.com",
  },
}));

const airpazSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/airpaz-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/airpaz-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-02",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/airpaz-promo-code#breadcrumb" },
    },
    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/airpaz-promo-code#brand",
      name: "Airpaz",
      url: "https://www.airpaz.com",
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/airpaz-promo-code#offerlist",
      name: "Airpaz Promo Codes & Discount Codes",
      description: "Latest verified Airpaz promo codes, discount codes and deals on flight bookings and hotel stays.",
      url: "https://www.couponsbit.us/stores/airpaz-promo-code",
      numberOfItems: AIRPAZ_COUPONS.length,
      itemListElement: airpazOffers.map((offer, index) => ({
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
      "@id": "https://www.couponsbit.us/stores/airpaz-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Airpaz Coupons", item: "https://www.couponsbit.us/stores/airpaz-promo-code" },
      ],
    },
    {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Airpaz offer promo codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Airpaz offers promotional codes and special deals from time to time. These may be available for flights, hotels, selected bookings, new customers, or registered members. Check CouponsBit for the latest available Airpaz promo codes."
      }
    },
    {
      "@type": "Question",
      "name": "How can I get an Airpaz discount code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can browse Airpaz discount codes and offers on CouponsBit, check Airpaz's promotional campaigns, and explore app-exclusive or member-only deals."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use an Airpaz coupon code on international flights?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Some Airpaz promo codes may be valid for international flights, while others may be restricted to selected routes, countries, currencies, or booking types. Check the coupon terms before booking."
      }
    },
    {
      "@type": "Question",
      "name": "Does Airpaz offer hotel booking discounts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Airpaz offers hotel deals and promotions on selected accommodations. You may find discounts on hotels, resorts, apartments, and other properties depending on the destination and promotional period."
      }
    },
    {
      "@type": "Question",
      "name": "Does Airpaz have an app-exclusive promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Airpaz may offer promotional codes and special deals through its mobile app. Some promotions are limited to app bookings, specific customers, or first-time users."
      }
    },
    {
      "@type": "Question",
      "name": "Can I change or cancel an Airpaz booking?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Flight changes, cancellations, and refund requests depend on the airline's fare rules, booking conditions, and Airpaz's applicable policies. Review these conditions before confirming your reservation."
      }
    },
    {
      "@type": "Question",
      "name": "How can I save money on Airpaz?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Compare flights and hotel options, check baggage fees, look for member-only promotions, explore app offers, and apply an eligible Airpaz promo code before completing your booking."
      }
    }
  ]
},
  ],
};

export default function AirpazStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(airpazSchema),
        }}
      />
      <Suspense fallback={null}>
        <AirpazCouponsContent />
      </Suspense>
    </>
  );
}
