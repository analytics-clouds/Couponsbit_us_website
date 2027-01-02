import type { Metadata } from "next";
import { Suspense } from "react";
import VooglamCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Vooglam Promo Code: Up to 20% Off | Jan 2027";
const DESCRIPTION = "Save with the latest Vooglam promo code and Vooglam discount code. Get 20% off Charisse Eyeglasses, eyeglasses from $65, and sunglasses from $100 this Jan 2027.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/vooglam-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/vooglam-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/vooglam-discount-code",
      "x-default": "https://www.couponsbit.us/stores/vooglam-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/vooglam-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1784699425/vooglam-logo_qe8mis.webp",
        width: 1200,
        height: 630,
        alt: "Vooglam Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1784699425/vooglam-logo_qe8mis.webp"],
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

const vooglamSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/vooglam-discount-code#brand", name: "Vooglam", url: "https://www.vooglam.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/vooglam-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/vooglam-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/vooglam-discount-code#breadcrumb" },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/vooglam-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Vooglam Coupons", item: "https://www.couponsbit.us/stores/vooglam-discount-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/vooglam-discount-code#faq",
      mainEntity: [
        { "@type": "Question", name: "What is Vooglam?", acceptedAnswer: { "@type": "Answer", text: "Vooglam is an online eyewear retailer offering fashionable prescription glasses, blue light glasses, sunglasses, and customizable lenses for customers worldwide." } },
        { "@type": "Question", name: "Does Vooglam sell prescription glasses?", acceptedAnswer: { "@type": "Answer", text: "Yes. Customers can order prescription eyeglasses and customize lenses according to their vision requirements." } },
        { "@type": "Question", name: "Can I buy blue light glasses from Vooglam?", acceptedAnswer: { "@type": "Answer", text: "Yes. Vooglam offers a variety of blue light filtering glasses designed for people who spend extended hours using digital devices." } },
        { "@type": "Question", name: "Does Vooglam offer sunglasses?", acceptedAnswer: { "@type": "Answer", text: "Absolutely. The brand offers both standard sunglasses and prescription sunglasses in a wide range of styles." } },
        { "@type": "Question", name: "Where can I find Vooglam coupon codes?", acceptedAnswer: { "@type": "Answer", text: "You can find the latest Vooglam coupon codes, promo codes, and exclusive eyewear deals on CouponsBit before placing your order." } },
        { "@type": "Question", name: "Is CouponsBit free to use?", acceptedAnswer: { "@type": "Answer", text: "Yes. CouponsBit is completely free and helps shoppers discover verified coupon codes and promotional offers from trusted online brands." } },
      ],
    },
  ],
};

export default function VooglamStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(vooglamSchema),
        }}
      />
      <Suspense fallback={null}>
        <VooglamCouponsContent />
      </Suspense>
    </>
  );
}
