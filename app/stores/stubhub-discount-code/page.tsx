import type { Metadata } from "next";
import { Suspense } from "react";
import StubHubCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "StubHub Discount Code: 10% OFF + $20 OFF | Jan 2027";
const DESCRIPTION =
  "Get the latest StubHub Discount Code and StubHub Promo Code for January 2027. Save 10% OFF orders over $40 or get $20 OFF your first ticket booking.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/stubhub-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/stubhub-discount-code",
      "x-default": "https://www.couponsbit.us/stores/stubhub-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/stubhub-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775923/stubhub-coupon-code_fplhay.webp",
        width: 1200,
        height: 630,
        alt: "StubHub Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1781775923/stubhub-coupon-code_fplhay.webp"],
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

const stubHubSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/stubhub-discount-code#brand", name: "StubHub", url: "https://www.stubhub.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/stubhub-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/stubhub-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/stubhub-discount-code#breadcrumb",
      },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/stubhub-discount-code#breadcrumb",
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
          name: "StubHub Coupons",
          item: "https://www.couponsbit.us/stores/stubhub-discount-code",
        },
      ],
    },

    {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does StubHub offer a first-order discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Occasionally. StubHub has run first-time buyer promotions in the past, but these aren't always active. The best way to find one is to create an account and check for a welcome offer in your dashboard or email within the first 24 hours of signing up."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use a StubHub promo code on any event?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most codes have restrictions — specific event categories, minimum order amounts, or expiration dates. After selecting your tickets and proceeding to payment, look for the field labeled \"Add a gift code or promo code\" and apply it there to see if the discount applies to your order."
      }
    },
    {
      "@type": "Question",
      "name": "Is StubHub safe to buy from?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. StubHub is one of the largest ticket resale platforms in the US, operating since 2000. Their FanProtect guarantee means you receive valid tickets or a full refund. Since May 2025, fees are shown upfront before checkout."
      }
    },
    {
      "@type": "Question",
      "name": "What's the best alternative if I can't find a working code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Compare the all-in price on TickPick (no buyer fees) against StubHub's total. For the same seats, TickPick's fee-free pricing often beats StubHub even without a promo code — especially on higher-priced tickets where the fee gap widens."
      }
    }
  ]
},
  ],
};

export default function StubHubStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(stubHubSchema),
        }}
      />
      <Suspense fallback={null}>
        <StubHubCouponsContent />
      </Suspense>
    </>
  );
}