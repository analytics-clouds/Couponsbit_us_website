import type { Metadata } from "next";
import { Suspense } from "react";
import GlasseslitCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "GlassesLit Promo Code: Save 43% on Eyeglasses | Jan 2027";
const DESCRIPTION =
  "Use a GlassesLit promo code to save 43% on spring hinge eyeglasses or enjoy BOGO 50% off. Find the latest GlassesLit discount code deals in Jan 2027.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/stores/glasseslit-promo-code",
    languages: {
      en: "https://www.couponsbit.us/stores/glasseslit-promo-code",
      "x-default": "https://www.couponsbit.us/stores/glasseslit-promo-code",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/glasseslit-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [{ url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1798530491/glasseslit.webp", width: 1200, height: 630, alt: "Glasseslit Promo Code & Coupon Codes – Couponsbit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1798530491/glasseslit.webp"],
    site: "@couponsbit",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

const glasseslitSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/glasseslit-promo-code#brand", name: "Glasseslit" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/glasseslit-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/glasseslit-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/glasseslit-promo-code#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/glasseslit-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Glasseslit Coupons", item: "https://www.couponsbit.us/stores/glasseslit-promo-code" },
      ],
    },
    {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/glasseslit-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does GlassesLit have a promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The featured GlassesLit offers on CouponsBit do not require a promo code. You can access eligible discounts directly through the store's shopping link and check the applicable savings at checkout."
      }
    },
    {
      "@type": "Question",
      "name": "What is the latest GlassesLit offer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The featured offers include up to 43% off selected eyeglasses and sunglasses, a Buy One, Get One 50% Off deal on qualifying frames with lenses, and free shipping on orders over $69."
      }
    },
    {
      "@type": "Question",
      "name": "Does GlassesLit offer a Buy One, Get One deal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. GlassesLit features a Buy One, Get One 50% Off promotion. Buy one qualifying pair of frames with lenses and get 50% off the second eligible pair. Check the product and offer terms before purchasing."
      }
    },
    {
      "@type": "Question",
      "name": "Does GlassesLit offer free shipping in the US?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. GlassesLit offers free shipping on orders over $69 across the US and Canada, subject to the applicable shipping terms."
      }
    },
    {
      "@type": "Question",
      "name": "Can I get prescription lenses with GlassesLit frames?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Several featured frames are suitable for prescription lenses. Some styles may also support fashion-only or blue-light lens options. Check the specifications of your selected frame before ordering."
      }
    }
  ]
},
  ],
};

export default function GlasseslitStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(glasseslitSchema) }} />
      <Suspense fallback={null}>
        <GlasseslitCouponsContent />
      </Suspense>
    </>
  );
}
