import type { Metadata } from "next";
import { Suspense } from "react";
import AntaCouponsContent from "./_components/StoreCouponsContent";
import { ANTA_COUPONS } from "./_components/offers";

const TITLE = "ANTA Promo Code: Up to 60% Off Holiday Sale | Dec 2026";
const DESCRIPTION =
  "Save with ANTA Promo Code and get up to 60% off shoes, apparel, and gifts plus 25% extra off $350+ orders. Verified ANTA Discount Code deals in Dec 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  keywords: "Anta promo code, Anta discount code, Anta coupon, Anta deals, Anta offer, sports coupon code",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/anta-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/anta-promo-code",
      "en-CA": "https://www.couponsbit.us/stores/anta-promo-code",
      "en-PT": "https://www.couponsbit.us/stores/anta-promo-code",
      "en-PR": "https://www.couponsbit.us/stores/anta-promo-code",
      "x-default": "https://www.couponsbit.us/stores/anta-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/anta-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904710/anta-logo.webp",
        width: 1200,
        height: 630,
        alt: "Anta Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796904710/anta-logo.webp"],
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

  other: { "geo.region": "AU", "geo.country": "AU", language: "en-AU" },
};

const antaOffers = ANTA_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Anta ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/anta-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: { "@type": "Organization", name: "Anta", url: "https://anta.com/" },
}));

const antaSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/anta-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/anta-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-10",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/anta-promo-code#breadcrumb",
      },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/anta-promo-code#brand",
      name: "Anta",
      url: "https://anta.com/",
    },

    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/anta-promo-code#offerlist",
      name: "Anta Promo Codes & Discount Offers",
      description:
        "Use verified Anta deals to save up to 60% off sitewide, get extra discounts on larger orders, and explore seasonal sportswear sales. Updated December 2026.",
      url: "https://www.couponsbit.us/stores/anta-promo-code",
      numberOfItems: ANTA_COUPONS.length,
      itemListElement: antaOffers.map((offer, index) => ({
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
      "@id": "https://www.couponsbit.us/stores/anta-promo-code#breadcrumb",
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
          name: "Anta Promo Code",
          item: "https://www.couponsbit.us/stores/anta-promo-code",
        },
      ],
    },

    {
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/anta-promo-code#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does ANTA offer promo codes in Australia?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ANTA may offer promotional codes, seasonal discounts and special deals through its Australian store. Check CouponsBit for the latest listed ANTA promo codes and offers.",
      },
    },
    {
      "@type": "Question",
      name: "Where can I find the latest ANTA discount codes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can visit CouponsBit to check available ANTA promo codes, coupon offers and seasonal promotions. Review the terms to confirm product eligibility and validity.",
      },
    },
    {
      "@type": "Question",
      name: "What products can I buy from ANTA Australia?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ANTA Australia offers basketball shoes, running shoes, sportswear, apparel and accessories for men, women and unisex shoppers.",
      },
    },
    {
      "@type": "Question",
      name: "Does ANTA sell basketball shoes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ANTA has several basketball footwear collections, including KAI, KT, Shock Wave and Scalpel. Some collections are associated with professional basketball players such as Kyrie Irving and Klay Thompson.",
      },
    },
    {
      "@type": "Question",
      name: "Does ANTA offer running shoes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Its running footwear range includes collections such as C202, PG7, Zone and Fold. Compare the available models to find footwear suited to your running requirements.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use an ANTA promo code on sale products?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "This depends on the promotion's terms. Some codes may apply to selected sale products, while others may exclude discounted or specific items. Check the conditions before applying a code.",
      },
    },
    {
      "@type": "Question",
      name: "Does ANTA Australia have seasonal sales?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ANTA runs promotional campaigns throughout the year, including seasonal sales and selected product discounts. Check CouponsBit for updates when new offers become available.",
      },
    },
    {
      "@type": "Question",
      name: "How do I check my ANTA order discount?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "After entering a valid promo code at checkout, review your order summary. The applicable discount should appear before you complete payment.",
      },
    },
  ],
},
  ],
};

export default function AntaPromoCodePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(antaSchema),
        }}
      />
      <Suspense fallback={null}>
        <AntaCouponsContent />
      </Suspense>
    </>
  );
}
