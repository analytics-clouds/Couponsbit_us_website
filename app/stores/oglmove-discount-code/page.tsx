import type { Metadata } from "next";
import { Suspense } from "react";
import OglmoveCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "OGLmove Promo Code: Up to 75% OFF Fashion Deals | Jan 2027";
const DESCRIPTION =
  "Save with OGLmove Promo Code and OGLmove Discount Code. Get up to 75% off fashion and free shipping over $69. Verified Jan 2027 deals.";
const CANONICAL = "https://www.couponsbit.us/stores/oglmove-discount-code";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: CANONICAL,
    languages: {
      "en-US": CANONICAL,
      "en-GB": CANONICAL,
      "x-default": CANONICAL,
    },
  },

  openGraph: {
    type: "website",
    url: CANONICAL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1788434147/ogl-logo_p8i400.webp",
        width: 1200,
        height: 630,
        alt: "OGLmove Discount Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1788434147/ogl-logo_p8i400.webp"],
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
  },
};

const oglmoveSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/oglmove-discount-code#brand", name: "OGLmove" },
    {
      "@type": "WebPage",
      "@id": `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": `${CANONICAL}#breadcrumb` },
    },

    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "OGLmove Coupons", item: CANONICAL },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": `${CANONICAL}#faq`,
      mainEntity: [
        { "@type": "Question", name: "What is OGLmove?", acceptedAnswer: { "@type": "Answer", text: "OGLmove is a women's fashion brand offering sustainable \"Everyday Comfortwear\" made from soft, breathable fabrics derived from eco-conscious materials." } },
        { "@type": "Question", name: "Does OGLmove offer discount codes?", acceptedAnswer: { "@type": "Answer", text: "Yes. OGLmove runs promotions such as comfortwear picks and sustainable fabric deals." } },
        { "@type": "Question", name: "Where can I find OGLmove discount codes?", acceptedAnswer: { "@type": "Answer", text: "You can find the latest OGLmove discount codes and offers on Couponsbit." } },
        { "@type": "Question", name: "What is OGLmove's Plantive fabric?", acceptedAnswer: { "@type": "Answer", text: "Plantive is OGLmove's patented biodegradable fabric, designed for softness, breathability and stretch." } },
        { "@type": "Question", name: "Is OGLmove a certified B Corp?", acceptedAnswer: { "@type": "Answer", text: "Yes. OGLmove is a certified B Corporation and commits to donating 1% of its annual revenue to environmental causes." } },
        { "@type": "Question", name: "Is Couponsbit free to use?", acceptedAnswer: { "@type": "Answer", text: "Yes. Couponsbit is completely free and helps users discover verified discounts, coupon codes, and promotional offers." } },
      ],
    },
  ],
};

export default function OglmoveStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(oglmoveSchema) }} />
      <Suspense fallback={null}>
        <OglmoveCouponsContent />
      </Suspense>
    </>
  );
}
