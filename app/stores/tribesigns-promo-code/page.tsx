import type { Metadata } from "next";
import { Suspense } from "react";
import TribesignsCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Tribesigns Promo Code CB12: Extra 12% Off |January 2027";
const DESCRIPTION =
  "Use Tribesigns promo code CB12 for an extra 12% off eligible furniture. Get the latest Tribesigns discount code and January 2027 deals on desks and tables.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/stores/tribesigns-promo-code",
    languages: {
      en: "https://www.couponsbit.us/stores/tribesigns-promo-code",
      "x-default": "https://www.couponsbit.us/stores/tribesigns-promo-code",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/tribesigns-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [{ url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797592140/triibesigns.webp", width: 1200, height: 630, alt: "Tribesigns Discount Code & Promo Codes – Couponsbit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1797592140/triibesigns.webp"],
    site: "@couponsbit",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

const tribesignsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/tribesigns-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/tribesigns-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/tribesigns-promo-code#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/tribesigns-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Tribesigns Coupons", item: "https://www.couponsbit.us/stores/tribesigns-promo-code" },
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/tribesigns-promo-code#brand",
      name: "Tribesigns",
      url: "https://www.tribesigns.com",
    },
    {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/tribesigns-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the latest Tribesigns promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can use CB12 as the Tribesigns promo code for additional savings on eligible purchases. Check the terms at checkout to confirm its availability and applicable discount."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I find the latest Tribesigns deals?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can explore the latest Tribesigns discounts, sale offers and promo code updates on CouponsBit. Review the available deals before shopping to find an offer that suits your purchase."
      }
    },
    {
      "@type": "Question",
      "name": "Does Tribesigns offer a discount to new subscribers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Tribesigns offers a 15% discount when you subscribe to its email newsletter. Check the subscription terms and your welcome offer for eligibility details."
      }
    },
    {
      "@type": "Question",
      "name": "Does Tribesigns offer free shipping in the United States?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tribesigns provides free standard shipping across most US locations. However, certain destinations, including Alaska, Hawaii, Guam, Puerto Rico and APO/FPO/DPO addresses, are excluded."
      }
    },
    {
      "@type": "Question",
      "name": "Can I combine the Tribesigns promo code with other discounts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Whether promo code CB12 can be combined with another offer depends on the applicable terms. Review the conditions of each promotion and check the final order total before completing your purchase."
      }
    }
  ]
},
  ],
};

export default function TribesignsStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tribesignsSchema) }} />
      <Suspense fallback={null}>
        <TribesignsCouponsContent />
      </Suspense>
    </>
  );
}
