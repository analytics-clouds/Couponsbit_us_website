import type { Metadata } from "next";
import { Suspense } from "react";
import TideweCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Tidewe Promo Code: Save 62% on Hunting Blinds | Jan 2027";
const DESCRIPTION =
  "Use a Tidewe promo code like CHEERS15 to save 15% on eligible gear or enjoy up to 62% off hunting blinds. Find the latest Tidewe discount code deals in Jan 2027.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/stores/tidewe-promo-code",
    languages: {
      en: "https://www.couponsbit.us/stores/tidewe-promo-code",
      "x-default": "https://www.couponsbit.us/stores/tidewe-promo-code",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/tidewe-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [{ url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797570890/tidewe-logo.webp", width: 1200, height: 630, alt: "Tidewe Discount Code & Promo Codes – Couponsbit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1797570890/tidewe-logo.webp"],
    site: "@couponsbit",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

const tideweSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/tidewe-promo-code#brand", name: "Tidewe", url: "https://www.tidewe.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/tidewe-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/tidewe-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/tidewe-promo-code#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/tidewe-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Tidewe Coupons", item: "https://www.couponsbit.us/stores/tidewe-promo-code" },
      ],
    },
    {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/tidewe-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does TIDEWE offer a military discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. TIDEWE advertises a 15% military discount for eligible military-affiliated shoppers. Verification is completed through GovX before accessing the offer."
      }
    },
    {
      "@type": "Question",
      "name": "How can I claim the TIDEWE military discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Visit TIDEWE's official military discount page, select the verification option, and complete the process through GovX. Once your affiliation is approved, follow the instructions to access the discount."
      }
    },
    {
      "@type": "Question",
      "name": "Does TIDEWE offer a student discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A dedicated student discount could not be verified on TIDEWE's official US website. Students can explore other available promotions, newsletter offers, and seasonal sales."
      }
    },
    {
      "@type": "Question",
      "name": "Is TIDEWE a military gear brand?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TIDEWE primarily specialises in hunting and outdoor equipment rather than military-issued tactical equipment. Its waterproof apparel, boots, heated clothing, and other outdoor products may appeal to military personnel and outdoor professionals looking for practical field-use gear."
      }
    },
    {
      "@type": "Question",
      "name": "What types of outdoor equipment does TIDEWE sell?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TIDEWE offers hunting blinds, waterproof waders, boots, heated vests, rain suits, rangefinders, camouflage apparel, and other outdoor accessories."
      }
    },
    {
      "@type": "Question",
      "name": "Does TIDEWE sell waterproof boots?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. TIDEWE offers selected waterproof hunting and outdoor boots. Product features vary by model, so check the specifications for insulation, traction, and waterproof construction."
      }
    },
    {
      "@type": "Question",
      "name": "Are TIDEWE heated vests suitable for cold-weather activities?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TIDEWE offers heated vests with model-dependent battery-powered heating features and adjustable temperature settings. They can be useful for cold-weather outdoor activities, provided the garment is suitable for the intended conditions."
      }
    },
    {
      "@type": "Question",
      "name": "Does TIDEWE offer seasonal discounts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. TIDEWE advertises seasonal promotions, flash sales, and discounts on selected outdoor equipment. The available savings and eligible products vary throughout the year."
      }
    },
    {
      "@type": "Question",
      "name": "Does TIDEWE provide a product warranty?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TIDEWE advertises a one-year warranty, subject to the applicable product coverage and warranty conditions. Check its official policy for details."
      }
    }
  ]
},
  ],
};

export default function TideweStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tideweSchema) }} />
      <Suspense fallback={null}>
        <TideweCouponsContent />
      </Suspense>
    </>
  );
}
