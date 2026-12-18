import type { Metadata } from "next";
import { Suspense } from "react";
import { PUMA_COUPONS } from "./_components/offers";
import PumaCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Puma Promo Code: 55% Off Sneakers + Extra 10% Off | Dec 2026";
const DESCRIPTION =
  "Save with the latest Puma promo code and Puma discount code to get 55% off Club Kayzer Sneakers plus an extra 10% off your first order. Verified deals, Dec 2026.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/stores/puma-promo-code",
    languages: {
      en: "https://www.couponsbit.us/stores/puma-promo-code",
      "x-default": "https://www.couponsbit.us/stores/puma-promo-code",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/puma-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [{ url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp", width: 1200, height: 630, alt: "Puma Discount Code & Promo Codes – Couponsbit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp"],
    site: "@couponsbit",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

const pumaSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/puma-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/puma-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-16",
      datePublished: "2026-12-16",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/puma-promo-code#breadcrumb" },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/puma-promo-code#offerlist",
      name: "Puma Discount Codes & Promo Codes",
      description: "Latest verified Puma promo codes, discount codes, and coupon codes.",
      url: "https://www.couponsbit.us/stores/puma-promo-code",
      numberOfItems: PUMA_COUPONS.length,
      itemListElement: PUMA_COUPONS.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Offer",
          name: c.title,
          description: c.description,
          url: "https://www.couponsbit.us/stores/puma-promo-code",
          seller: { "@type": "Organization", name: "Puma", url: "https://www.puma.com" },
        },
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
      logo: { "@type": "ImageObject", url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp", width: 200, height: 60 },
      contactPoint: { "@type": "ContactPoint", contactType: "Customer Support", availableLanguage: "English" },
    },
    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/puma-promo-code#brand",
      name: "Puma",
      url: "https://www.puma.com",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/puma-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Puma Coupons", item: "https://www.couponsbit.us/stores/puma-promo-code" },
      ],
    },
    {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/puma-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does PUMA offer a first-order discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. PUMA offers a one-time 20% discount to shoppers who sign up for its email and SMS updates. New PUMA RED members can also receive a 20% welcome discount. Check the applicable terms and exclusions before using either offer."
      }
    },
    {
      "@type": "Question",
      "name": "How can I get a PUMA discount code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can find available PUMA coupon codes on CouponsBit, sign up for PUMA email and SMS updates, or join PUMA RED to access member-only discounts and rewards."
      }
    },
    {
      "@type": "Question",
      "name": "Does PUMA have a student discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "PUMA's official US website does not currently advertise a dedicated student discount. Students can still explore available coupon codes, sale offers, and PUMA RED membership benefits."
      }
    },
    {
      "@type": "Question",
      "name": "Does PUMA offer free shipping?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. PUMA RED members receive free shipping on eligible US orders over $50. Non-members can qualify for free shipping on orders over $75. Check the shipping terms at checkout for applicable conditions."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use more than one PUMA promo code on an order?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "PUMA's promotional terms generally restrict combining a coupon with other promotional offers. Check the terms of your selected discount before checkout."
      }
    },
    {
      "@type": "Question",
      "name": "Does PUMA have a sale section?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. PUMA has a dedicated sale section where shoppers can find reduced prices on selected footwear, clothing, and accessories. Product availability and discounts vary."
      }
    },
    {
      "@type": "Question",
      "name": "What is PUMA RED?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "PUMA RED is PUMA's free membership program. Members can earn points on eligible purchases, access selected offers, receive birthday and welcome discounts, and enjoy other shopping benefits."
      }
    },
    {
      "@type": "Question",
      "name": "What is PUMA's return policy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "PUMA US generally accepts returns of eligible items within 30 days of delivery. Some products, including final-sale merchandise and selected exclusive releases, may have different return conditions. Check the product and return policy before purchasing."
      }
    }
  ]
},
  ],
};

export default function PumaStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pumaSchema) }} />
      <Suspense fallback={null}>
        <PumaCouponsContent />
      </Suspense>
    </>
  );
}
