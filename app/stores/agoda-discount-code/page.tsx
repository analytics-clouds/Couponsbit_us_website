import type { Metadata } from "next";
import { Suspense } from "react";
import AgodaCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Agoda Promo Code: Up to 50% OFF Attractions | Jan 2027";
const DESCRIPTION =
  "Agoda Promo Code saves up to 50% on the Go City New York Explorer Pass and USA hotels from $5/night. Find Agoda Discount Code deals verified Jan 2027.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/agoda-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/agoda-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/agoda-discount-code",
      "en-PK": "https://www.couponsbit.us/stores/agoda-discount-code",
      "x-default": "https://www.couponsbit.us/stores/agoda-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/agoda-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB", "en_PK"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782892785/agoda-coupon-code_abuhau.jpg",
        width: 1200,
        height: 630,
        alt: "Agoda Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782892785/agoda-coupon-code_abuhau.jpg"],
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

const agodaSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/agoda-discount-code#brand", name: "Agoda", url: "https://www.agoda.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/agoda-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/agoda-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/agoda-discount-code#breadcrumb",
      },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/agoda-discount-code#breadcrumb",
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
          name: "Agoda Coupons",
          item: "https://www.couponsbit.us/stores/agoda-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/agoda-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Agoda offer coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Agoda frequently offers promotional discounts, hotel deals, and limited-time offers for both new and existing customers.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Agoda promo codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest Agoda coupon codes and travel deals directly on Couponsbit.",
          },
        },
        {
          "@type": "Question",
          name: "Can I book flights on Agoda?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Agoda allows travelers to book flights alongside hotels for added convenience and savings.",
          },
        },
        {
          "@type": "Question",
          name: "Does Agoda offer free cancellation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Many Agoda bookings include free cancellation options — check the specific property or booking terms before confirming.",
          },
        },
        {
          "@type": "Question",
          name: "Does Agoda offer deals for vacation rentals?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Agoda provides deals on vacation rentals, apartments, and villas in addition to hotels.",
          },
        },
        {
          "@type": "Question",
          name: "Is Couponsbit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Couponsbit is completely free and helps users discover verified discounts, coupon codes, and promotional offers.",
          },
        },
      ],
    },
  ],
};

export default function AgodaStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(agodaSchema),
        }}
      />
      <Suspense fallback={null}>
        <AgodaCouponsContent />
      </Suspense>
    </>
  );
}
