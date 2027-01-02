import type { Metadata } from "next";
import { Suspense } from "react";
import NewBalanceCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "New Balance Promo Code: Up to 70% Off Shoes | Jan 2027";
const DESCRIPTION =
  "Use a New Balance promo code to save up to 70% on shoes and enjoy the latest discount code offers, including 15% off your first order in Jan 2027.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/newbalance-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/newbalance-promo-code",
      "x-default": "https://www.couponsbit.us/stores/newbalance-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/newbalance-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1795168908/newbalance-logo.webp",
        width: 1200,
        height: 630,
        alt: "New Balance Promo Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1795168908/newbalance-logo.webp"],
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


const newBalanceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/newbalance-promo-code#brand", name: "New Balance", url: "https://www.newbalance.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/newbalance-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/newbalance-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/newbalance-promo-code#breadcrumb",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/newbalance-promo-code#breadcrumb",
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
          name: "New Balance Coupons",
          item: "https://www.couponsbit.us/stores/newbalance-promo-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/newbalance-promo-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does New Balance Have a Promo Code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "New Balance may offer promotional codes, sale events, and discount deals at different times. Check CouponsBit for currently available New Balance promo codes before making a purchase.",
          },
        },
        {
          "@type": "Question",
          name: "Does New Balance Offer Free Shipping?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "New Balance typically offers free standard shipping on orders that meet a minimum purchase threshold. Check the current terms on CouponsBit or at checkout before placing your order.",
          },
        },
        {
          "@type": "Question",
          name: "Can I Stack New Balance Coupons?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "New Balance generally allows one promotional code per order. Stacking multiple codes is usually not permitted, but free shipping and sale pricing may apply together depending on the offer terms.",
          },
        },
      ],
    },
  ],
};

export default function NewBalanceStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(newBalanceSchema),
        }}
      />
      <Suspense fallback={null}>
        <NewBalanceCouponsContent />
      </Suspense>
    </>
  );
}
