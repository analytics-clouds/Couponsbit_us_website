import type { Metadata } from "next";
import { Suspense } from "react";
import BibaCouponsContent from "./_components/StoreCouponsContent";
import { BIBA_COUPONS } from "./_components/offers";

const TITLE = "Biba Promo Code: Up to 60% Off Ethnic Wear | Dec 2026";
const DESCRIPTION =
  "Use a Biba promo code to save up to 60% on ethnic wear, including Anarkali suits from ₹2,599. Find the latest discount code deals in Dec 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/biba-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/biba-promo-code",
      "x-default": "https://www.couponsbit.us/stores/biba-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/biba-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/biba-logo.webp",
        width: 1200,
        height: 630,
        alt: "Biba Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/biba-logo.webp"],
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

const bibaOffers = BIBA_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Biba ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/biba-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "Biba",
    url: "https://www.biba.in",
  },
}));

const bibaSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/biba-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/biba-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-02",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/biba-promo-code#breadcrumb" },
    },
    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/biba-promo-code#brand",
      name: "Biba",
      url: "https://www.biba.in",
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/biba-promo-code#offerlist",
      name: "Biba Promo Codes & Discount Codes",
      description: "Latest verified Biba promo codes, discount codes and deals on ethnic wear and fashion.",
      url: "https://www.couponsbit.us/stores/biba-promo-code",
      numberOfItems: BIBA_COUPONS.length,
      itemListElement: bibaOffers.map((offer, index) => ({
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
      "@id": "https://www.couponsbit.us/stores/biba-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Biba Coupons", item: "https://www.couponsbit.us/stores/biba-promo-code" },
      ],
    },
    {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does BIBA ship to the USA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "BIBA products are available to US shoppers through selected online shopping channels and retailers. Shipping availability, delivery timelines, and return policies depend on the platform through which you place your order."
      }
    },
    {
      "@type": "Question",
      "name": "What type of clothing does BIBA sell?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "BIBA offers Indian ethnic and contemporary clothing, including kurtas, kurta sets, salwar suits, lehengas, dresses, co-ord sets, dupattas, and selected clothing for girls."
      }
    },
    {
      "@type": "Question",
      "name": "Can I find BIBA coupon codes in the USA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you can check CouponsBit for available BIBA coupon codes, promotional offers, and discounts that may be applicable to purchases made by US shoppers."
      }
    },
    {
      "@type": "Question",
      "name": "Does BIBA have outfits for weddings and festivals?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. BIBA offers ethnic and festive clothing suitable for weddings, Diwali celebrations, Eid, family gatherings, cultural events, and other special occasions."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use a BIBA promo code on sale items?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on the coupon's terms and conditions. Some promotional codes may apply to sale items, while others may be restricted to full-priced products or selected collections."
      }
    },
    {
      "@type": "Question",
      "name": "What are the best BIBA outfits for everyday wear?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Printed cotton kurtas, casual kurta sets, lightweight ethnic dresses, and relaxed co-ord styles are worth exploring for everyday wear, depending on the collection available."
      }
    },
    {
      "@type": "Question",
      "name": "How can I save money on BIBA purchases?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can save by shopping during seasonal sales, comparing prices, checking eligible payment offers, and using a valid BIBA coupon code from CouponsBit before checkout."
      }
    }
  ]
},
  ],
};

export default function BibaStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(bibaSchema),
        }}
      />
      <Suspense fallback={null}>
        <BibaCouponsContent />
      </Suspense>
    </>
  );
}
