import { Suspense } from "react";
import type { Metadata } from "next";
import SaksFifthAvenueCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Saks Fifth Avenue Promo Code: 25% OFF Styles | Jan 2027",
  },
  description:
    "Saks Fifth Avenue Promo Code saves 25% on orders and 20% on $250+ purchases. Find Saks Fifth Avenue Discount Code deals with verified Jan 2027 savings.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/saks-fifth-avenue-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/saks-fifth-avenue-discount-code",
      "x-default": "https://www.couponsbit.us/stores/saks-fifth-avenue-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/saks-fifth-avenue-discount-code",
    title: "Saks Fifth Avenue Promo Code: 25% OFF Styles | Jan 2027",
    description:
      "Saks Fifth Avenue Promo Code saves 25% on orders and 20% on $250+ purchases. Find Saks Fifth Avenue Discount Code deals with verified Jan 2027 savings.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1793688836/saks-fifth-avenue_senmoo.webp",
        width: 1200,
        height: 630,
        alt: "Saks Fifth Avenue Discount Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Saks Fifth Avenue Promo Code: 25% OFF Styles | Jan 2027",
    description:
      "Saks Fifth Avenue Promo Code saves 25% on orders and 20% on $250+ purchases. Find Saks Fifth Avenue Discount Code deals with verified Jan 2027 savings.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1793688836/saks-fifth-avenue_senmoo.webp"],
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
    'geo.region': 'US',
    'geo.country': 'US',
    language: 'en-US',
  },
};

const saksFifthAvenueSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/saks-fifth-avenue-discount-code#brand", name: "Saks Fifth Avenue", url: "https://www.saksfifthavenue.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/saks-fifth-avenue-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/saks-fifth-avenue-discount-code",
      name: "Saks Fifth Avenue Promo Code: 25% OFF Styles | Jan 2027",
      description:
        "Saks Fifth Avenue Promo Code saves 25% on orders and 20% on $250+ purchases. Find Saks Fifth Avenue Discount Code deals with verified Jan 2027 savings.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/saks-fifth-avenue-discount-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/saks-fifth-avenue-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Saks Fifth Avenue Coupons", item: "https://www.couponsbit.us/stores/saks-fifth-avenue-discount-code" },
      ],
    },

    {


      
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/saks-fifth-avenue-discount-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Where can I find a Saks Fifth Avenue promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can visit CouponsBit to explore available Saks Fifth Avenue promo codes, coupons, and shopping deals. You can also check the official Saks website for seasonal promotions and selected designer offers."
      }
    },
    {
      "@type": "Question",
      "name": "Does Saks Fifth Avenue offer discounts on designer brands?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Saks features sale products and promotional offers on selected designer merchandise. However, some designers and product categories may be excluded from specific promotions. Check the offer conditions before purchasing."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use a Saks Fifth Avenue promo code on sale items?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on the promotion. Some codes apply only to selected full-price products, while others may include eligible sale merchandise. Review the terms to confirm whether your items qualify."
      }
    },
    {
      "@type": "Question",
      "name": "Does Saks Fifth Avenue offer a welcome discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Welcome promotions may be available to eligible shoppers from time to time. Check the official website and available CouponsBit offers for current eligibility requirements."
      }
    },
    {
      "@type": "Question",
      "name": "Why is my Saks Fifth Avenue promo code not working?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Your code may have expired, may require account sign-in, or may not apply to the products in your shopping bag. Selected designers, beauty products, fragrances, and other categories can be excluded from promotional offers."
      }
    },
    {
      "@type": "Question",
      "name": "What can I buy at Saks Fifth Avenue?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Saks Fifth Avenue offers designer clothing, shoes, handbags, jewellery, accessories, beauty products, children's fashion, gifts, and home merchandise."
      }
    }
  ]
},
  ],
};

export default function SaksFifthAvenueStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(saksFifthAvenueSchema) }} />
      <Suspense fallback={null}>
        <SaksFifthAvenueCouponsContent />
      </Suspense>
    </>
  );
}
