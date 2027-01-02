import type { Metadata } from "next";
import { Suspense } from "react";
import KiwiCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Kiwi Discount Code: Get Flights from $64 | Jan 2027",
  },
  description:
    "Get the latest Kiwi Discount Code and Kiwi Promo Code for January 2027. Book flights from $64 and unlock travel rewards worth up to $580 with Kiwi.com Club.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/kiwi-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/kiwi-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/kiwi-discount-code",
      "x-default": "https://www.couponsbit.us/stores/kiwi-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/kiwi-discount-code",
    title: "Kiwi Discount Code: Get Flights from $64 | Jan 2027",
    description:
      "Get the latest Kiwi Discount Code and Kiwi Promo Code for January 2027. Book flights from $64 and unlock travel rewards worth up to $580 with Kiwi.com Club.",
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782730730/kiwi-logo_egovdr.webp",
        width: 1200,
        height: 630,
        alt: "Kiwi Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Kiwi Discount Code: Get Flights from $64 | Jan 2027",
    description:
      "Get the latest Kiwi Discount Code and Kiwi Promo Code for January 2027. Book flights from $64 and unlock travel rewards worth up to $580 with Kiwi.com Club.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782730730/kiwi-logo_egovdr.webp"],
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


const kiwiSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/kiwi-discount-code#brand", name: "Kiwi.com", url: "https://www.kiwi.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/kiwi-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/kiwi-discount-code",
      name: "Kiwi Discount Code: Get Flights from $64 | Jan 2027",
      description:
        "Get the latest Kiwi Discount Code and Kiwi Promo Code for January 2027. Book flights from $64 and unlock travel rewards worth up to $580 with Kiwi.com Club.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/kiwi-discount-code#breadcrumb",
      },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/kiwi-discount-code#breadcrumb",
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
          name: "Kiwi Coupons",
          item: "https://www.couponsbit.us/stores/kiwi-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/kiwi-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Kiwi.com?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Kiwi.com is an online travel booking platform that helps travelers compare and book flights while using advanced technology to create unique flight combinations across hundreds of airlines.",
          },
        },
        {
          "@type": "Question",
          name: "What is the Kiwi.com Guarantee?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The Kiwi.com Guarantee is an optional service that provides benefits such as disruption protection, automatic check-in, real-time travel updates, and customer support for eligible bookings.",
          },
        },
        {
          "@type": "Question",
          name: "Does Kiwi.com support multi-city trips?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Kiwi.com's Nomad feature helps travelers build cost-effective multi-city itineraries automatically.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Kiwi.com promo codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest Kiwi.com promo codes, coupon codes, and travel deals on Couponsbit.",
          },
        },
        {
          "@type": "Question",
          name: "Can I book international flights through Kiwi.com?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Kiwi.com offers domestic and international flight options across hundreds of airlines and destinations worldwide.",
          },
        },
        {
          "@type": "Question",
          name: "Is Couponsbit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Couponsbit is completely free and helps travelers discover verified coupon codes, promo offers, and travel discounts from trusted brands.",
          },
        },
      ],
    },
  ],
};

export default function KiwiStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(kiwiSchema),
        }}
      />
      <Suspense fallback={null}>
        <KiwiCouponsContent />
      </Suspense>
    </>
  );
}