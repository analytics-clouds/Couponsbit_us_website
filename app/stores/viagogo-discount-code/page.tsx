import type { Metadata } from "next";
import { Suspense } from "react";
import ViaggogoCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Viagogo Discount Code: Tickets From $49 | Jan 2027";
const DESCRIPTION =
  "Get the latest Viagogo Discount Code and Viagogo Promo Code for January 2027. Book event tickets from $49, plus save on concerts, festivals, sports, and theater events.";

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
        alt: "Viagogo Coupon Code & Promo Codes â€“ Couponsbit",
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

const viagogoSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/viagogo-discount-code#brand", name: "viagogo", url: "https://www.viagogo.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/viagogo-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/viagogo-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/viagogo-discount-code#breadcrumb",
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
        "text": "Some codes are restricted to first-time customers â€” if you're a new user, it's worth trying a first-order code at checkout before assuming it won't work. These offers aren't always publicly announced."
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
        "text": "Yes. viagogo's buyer guarantee covers you if tickets are invalid or don't arrive. If that happens, they will provide replacement tickets or a full refund. Document everything â€” save confirmation emails and any support chat transcripts if you need to follow up."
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
