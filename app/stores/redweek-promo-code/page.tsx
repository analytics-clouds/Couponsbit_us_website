import type { Metadata } from "next";
import { Suspense } from "react";
import { REDWEEK_COUPONS } from "./_components/offers";
import RedWeekCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "RedWeek Promo Code: Save Up to 50% on Timeshare Rentals | Dec 2026";
const DESCRIPTION =
  "Find verified RedWeek promo codes and discount codes to save up to 50% on timeshare rentals. Browse member deals, full-service bookings, and limited-time offers for Dec 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/redweek-promo-code",
    languages: {
      "en": "https://www.couponsbit.us/stores/redweek-promo-code",
      "x-default": "https://www.couponsbit.us/stores/redweek-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/redweek-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797330318/redweek-logo.webp",
        width: 1200,
        height: 630,
        alt: "RedWeek Discount Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1797330318/redweek-logo.webp"],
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

  other: {
    "geo.region": "US",
    "geo.country": "US",
    language: "en-US",
  },
};

const redweekSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/redweek-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/redweek-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-15",
      datePublished: "2026-12-15",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/redweek-promo-code#breadcrumb" },
    },

    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/redweek-promo-code#offerlist",
      name: "RedWeek Discount Codes & Promo Codes",
      description: "Latest verified RedWeek promo codes, discount codes, and coupon codes.",
      url: "https://www.couponsbit.us/stores/redweek-promo-code",
      numberOfItems: REDWEEK_COUPONS.length,
      itemListElement: REDWEEK_COUPONS.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Offer",
          name: c.title,
          description: c.description,
          url: "https://www.couponsbit.us/stores/redweek-promo-code",
          seller: {
            "@type": "Organization",
            name: "RedWeek",
            url: "https://www.redweek.com",
          },
        },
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
      publisher: { "@id": "https://www.couponsbit.us/#organization" },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/#organization",
      name: "Couponsbit",
      url: "https://www.couponsbit.us",
      logo: {
        "@type": "ImageObject",
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp",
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
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/redweek-promo-code#brand",
      name: "RedWeek",
      url: "https://www.redweek.com",
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/redweek-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "RedWeek Coupons", item: "https://www.couponsbit.us/stores/redweek-promo-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/redweek-promo-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is RedWeek?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "RedWeek is the world's largest online timeshare rental and resale marketplace, connecting travelers with verified timeshare owners at thousands of resort properties worldwide.",
          },
        },
        {
          "@type": "Question",
          name: "How does RedWeek work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Travelers browse owner-listed timeshare rentals on RedWeek, contact owners directly, or book through RedWeek's Full-Service option where the company manages the entire transaction.",
          },
        },
        {
          "@type": "Question",
          name: "How much can I save with RedWeek?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Timeshare rentals on RedWeek are often priced 30% to 70% below standard hotel rates for the same destination, depending on the resort and travel dates.",
          },
        },
        {
          "@type": "Question",
          name: "What is the Full-Service rental option on RedWeek?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Full-Service is a managed booking option where RedWeek handles the rental agreement, payment processing, and dispute resolution on your behalf, providing added security for both renters and owners.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find a RedWeek promo code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest RedWeek promo code, discount code, voucher, and coupon code offers on CouponsBit before completing your timeshare rental booking.",
          },
        },
        {
          "@type": "Question",
          name: "Is CouponsBit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. CouponsBit is completely free and helps travelers find verified discount codes, promo codes, and coupon offers from RedWeek and hundreds of other trusted brands.",
          },
        },
      ],
    },
  ],
};

export default function RedWeekStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(redweekSchema) }}
      />
      <Suspense fallback={null}>
        <RedWeekCouponsContent />
      </Suspense>
    </>
  );
}
