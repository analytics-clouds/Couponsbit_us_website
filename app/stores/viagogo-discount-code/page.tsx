import type { Metadata } from "next";
import { Suspense } from "react";
import ViaggogoCouponsContent from "./_components/StoreCouponsContent";
import { VIAGOGO_COUPONS } from "./_components/offers";

const TITLE = "Viagogo Discount Code: Tickets From $49 | Nov 2026";
const DESCRIPTION =
  "Get the latest Viagogo Discount Code and Viagogo Promo Code for November 2026. Book event tickets from $49, plus save on concerts, festivals, sports, and theater events.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    
    canonical: "https://www.couponsbit.us/stores/viagogo-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/viagogo-discount-code",
      "x-default": "https://www.couponsbit.us/stores/viagogo-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/viagogo-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775923/viagogo-coupon-code_t65aol.webp",
        width: 1200,
        height: 630,
        alt: "Viagogo Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1781775923/viagogo-coupon-code_t65aol.webp"],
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

const viagogoOffers = VIAGOGO_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Viagogo ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/viagogo-discount-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "Viagogo",
    url: "https://www.viagogo.com",
  },
}));

const viagogoSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/viagogo-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/viagogo-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-11-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/viagogo-discount-code#breadcrumb",
      },
    },

    // Brand Organization schema for Viagogo
    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/viagogo-discount-code#brand",
      name: "Viagogo",
      url: "https://www.viagogo.com",
    },

    // ItemList — dynamic from VIAGOGO_COUPONS
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/viagogo-discount-code#offerlist",
      name: "Viagogo Coupon Codes & Promo Codes",
      description:
        "Latest verified Viagogo coupon codes, promo codes and discount codes for tickets.",
      url: "https://www.couponsbit.us/stores/viagogo-discount-code",
      numberOfItems: VIAGOGO_COUPONS.length,
      itemListElement: viagogoOffers.map((offer, index) => ({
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
      description:
        "Couponsbit is one of the best coupon websites offering verified coupons, deals, and coupon help for top brands worldwide.",
      inLanguage: "en-US",
      publisher: {
        "@id": "https://www.couponsbit.us/#organization",
      },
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
      "@id": "https://www.couponsbit.us/stores/viagogo-discount-code#breadcrumb",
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
          name: "Viagogo Coupons",
          item: "https://www.couponsbit.us/stores/viagogo-discount-code",
        },
      ],
    },

    {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does viagogo have a first-time buyer discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Some codes are restricted to first-time customers — if you're a new user, it's worth trying a first-order code at checkout before assuming it won't work. These offers aren't always publicly announced."
      }
    },
    {
      "@type": "Question",
      "name": "Why isn't my viagogo promo code working?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Some sites list codes that have no active discount field on the viagogo checkout, particularly in certain regions. If the code field isn't visible or the code doesn't apply, it may be region-locked, expired, or tied to a specific event category your order doesn't match."
      }
    },
    {
      "@type": "Question",
      "name": "Does viagogo guarantee my tickets?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. viagogo's buyer guarantee covers you if tickets are invalid or don't arrive. If that happens, they will provide replacement tickets or a full refund. Document everything — save confirmation emails and any support chat transcripts if you need to follow up."
      }
    },
    {
      "@type": "Question",
      "name": "Is it safe to buy tickets on viagogo for US events?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "viagogo is a functioning marketplace, not a scam site. The risks are the same as with any secondary market: prices above face value, late ticket delivery, and occasional fulfillment issues. Using a credit card gives you chargeback protection as a backup if the guarantee process stalls."
      }
    }
  ]
},
  ],
};

export default function ViagogoStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(viagogoSchema),
        }}
      />
      <Suspense fallback={null}>
        <ViaggogoCouponsContent />
      </Suspense>
    </>
  );
}
