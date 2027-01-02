import type { Metadata } from "next";
import { Suspense } from "react";
import VansCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Vans Promo Code: Extra 50% Off Sale Styles | Jan 2027";
const DESCRIPTION =
  "Save with a Vans Promo Code and Vans Discount Code to get an extra 50% off sale styles and 40% off apparel. Verified deals for Jan 2027.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/stores/vans-promo-code",
    languages: {
      en: "https://www.couponsbit.us/stores/vans-promo-code",
      "x-default": "https://www.couponsbit.us/stores/vans-promo-code",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/vans-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [{ url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp", width: 1200, height: 630, alt: "Vans Discount Code & Promo Codes – Couponsbit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp"],
    site: "@couponsbit",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

const vansSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/vans-promo-code#brand", name: "Vans", url: "https://www.vans.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/vans-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/vans-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/vans-promo-code#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/vans-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Vans Coupons", item: "https://www.couponsbit.us/stores/vans-promo-code" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/vans-promo-code#faq",
      mainEntity: [
    {
      "@type": "Question",
      "name": "Where can I find Vans coupon codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can explore available Vans coupon codes, promo offers, and discount deals on CouponsBit. Check the store page for updated promotions before placing your order."
      }
    },
    {
      "@type": "Question",
      "name": "Does Vans offer discounts on Old Skool shoes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Vans periodically features selected Old Skool styles in its sale section. Discounts and product availability vary, so check the official website for current offers."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I buy black Vans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can explore black Vans sneakers through the official Vans website. Popular options include black Old Skool, Authentic, and Sk8-Hi styles, subject to availability."
      }
    },
    {
      "@type": "Question",
      "name": "Does Vans have an outlet section?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Vans provides a sale section featuring selected discounted shoes, clothing, and accessories. You can also look for outlet deals and clearance promotions."
      }
    },
    {
      "@type": "Question",
      "name": "Are Vans MTE shoes suitable for outdoor activities?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Vans MTE footwear includes designs developed for different weather and outdoor conditions. Check the specifications of each style to understand its intended use and features."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use Vans promo codes on sale items?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on the individual promotion. Some promo codes may apply to selected sale products, while others have exclusions. Always check the offer terms before checkout."
      }
    }
      ],
    },
  ],
};

export default function VansStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(vansSchema) }} />
      <Suspense fallback={null}>
        <VansCouponsContent />
      </Suspense>
    </>
  );
}
