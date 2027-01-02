import type { Metadata } from "next";
import { Suspense } from "react";
import FirestoneCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Firestone Tire Promo Code: Up to 30% Off | Jan 2027";
const DESCRIPTION =
  "Save with a Firestone Tire Promo Code and Firestone Tire Discount Code to get up to 30% off and 25% off select tires. Verified deals for Jan 2027.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/stores/firestone-promo-code",
    languages: {
      en: "https://www.couponsbit.us/stores/firestone-promo-code",
      "x-default": "https://www.couponsbit.us/stores/firestone-promo-code",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/firestone-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [{ url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415764/firestone-logo.webp", width: 1200, height: 630, alt: "Firestone Discount Code & Promo Codes – Couponsbit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1797415764/firestone-logo.webp"],
    site: "@couponsbit",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

const firestoneSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/firestone-promo-code#brand", name: "Firestone Complete Auto Care", url: "https://www.firestonecompleteautocare.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/firestone-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/firestone-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/firestone-promo-code#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/firestone-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Firestone Coupons", item: "https://www.couponsbit.us/stores/firestone-promo-code" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/firestone-promo-code#faq",
      mainEntity: [
    {
      "@type": "Question",
      "name": "Where can I find Firestone promo codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can visit CouponsBit to explore available Firestone promo codes, tire discounts, and automotive service offers. Check the listing details for applicable terms and conditions before using a promotion."
      }
    },
    {
      "@type": "Question",
      "name": "Does Firestone offer discounts on tires?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Firestone periodically features tire promotions, rebates, and special offers on selected products. The availability and discount amount may vary depending on the tire model, location, and promotional period."
      }
    },
    {
      "@type": "Question",
      "name": "What is the Firestone Destination LE3?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Firestone Destination LE3 is an all-season highway tire designed for crossovers and SUVs. It is developed for everyday driving, with a focus on wet-weather traction and comfortable road performance."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between Firestone Destination and Firehawk tires?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Firestone Destination tires are primarily designed for SUVs, crossovers, and light trucks, with different models catering to highway and all-terrain driving. Firehawk tires focus more on performance-oriented driving, with options for responsive handling and specific performance requirements."
      }
    },
    {
      "@type": "Question",
      "name": "How can I check Firestone hours near me?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use the official Firestone Complete Auto Care store locator to find nearby locations and check their operating hours. Store schedules may vary depending on the location and day."
      }
    },
    {
      "@type": "Question",
      "name": "Can I schedule a Firestone appointment online?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can use the Firestone Complete Auto Care website to locate a participating service center, select an available service, and schedule an appointment online."
      }
    },
    {
      "@type": "Question",
      "name": "Does Firestone offer oil change services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Firestone Complete Auto Care offers oil and filter change services. The appropriate oil type and service interval depend on your vehicle's requirements."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I buy Firestone Transforce AT2 tires?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can explore Firestone Transforce AT2 tires through Firestone's official tire listings and check available sizes for your vehicle. Make sure to verify fitment before purchasing."
      }
    }
      ],
    },
  ],
};

export default function FirestoneStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(firestoneSchema) }} />
      <Suspense fallback={null}>
        <FirestoneCouponsContent />
      </Suspense>
    </>
  );
}
