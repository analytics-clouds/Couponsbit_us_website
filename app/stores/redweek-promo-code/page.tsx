import type { Metadata } from "next";
import { Suspense } from "react";
import { REDWEEK_COUPONS } from "./_components/offers";
import RedWeekCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "RedWeek Promo Code: Rentals From $1 & $50 Off | Dec 2026";
const DESCRIPTION =
  "Find the latest RedWeek Promo Code and Discount Code with rentals from $1, $50 off eligible bookings, and timeshare resales from $1. Verified deals for Dec 2026.";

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
            text: "RedWeek is an online marketplace where timeshare and vacation club owners list resort stays they cannot use. Travellers can browse and book these accommodations, often at rates 30–60% below resort prices.",
          },
        },
        {
          "@type": "Question",
          name: "Is RedWeek a legitimate website for booking timeshare vacations?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "RedWeek operates as a marketplace connecting timeshare owners with travellers looking for resort accommodations. As with any third-party booking platform, review the listing details, owner information, payment terms, and reservation conditions before confirming a booking.",
          },
        },
        {
          "@type": "Question",
          name: "How does RedWeek timeshare booking work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "RedWeek allows vacation club owners to list their unused resort stays. Travellers can browse available listings, compare accommodation options, check travel dates, and book a suitable stay through the marketplace.",
          },
        },
        {
          "@type": "Question",
          name: "Can I find Marriott resorts on RedWeek?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, travellers can search for Marriott-affiliated timeshare and resort listings on RedWeek. Searching for Marriott RedWeek or RedWeek Marriott can help you discover relevant accommodation options, depending on availability.",
          },
        },
        {
          "@type": "Question",
          name: "What is RedWeek Ko Olina?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "RedWeek Ko Olina refers to resort accommodation listings associated with the Ko Olina resort area in Oahu, Hawaii. Travellers can explore available timeshare stays in this destination through RedWeek.",
          },
        },
        {
          "@type": "Question",
          name: "Does RedWeek offer timeshare resales?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "RedWeek is known for its timeshare marketplace, which includes vacation rental and timeshare resale listings. Buyers interested in ownership opportunities can explore available RedWeek timeshare resales and review the associated listing details.",
          },
        },
        {
          "@type": "Question",
          name: "How much can I save when booking through RedWeek?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Resort stays listed on RedWeek typically cost 30–60% less than resort prices. Actual savings depend on the property, destination, travel dates, availability, and booking terms.",
          },
        },
        {
          "@type": "Question",
          name: "How can I find RedWeek promo codes and deals?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can visit CouponsBit to explore available RedWeek deals, promotional offers, and discounts. Check the applicable offer terms before booking to ensure you qualify for the promotion.",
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
