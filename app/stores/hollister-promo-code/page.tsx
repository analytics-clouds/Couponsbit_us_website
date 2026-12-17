import type { Metadata } from "next";
import { Suspense } from "react";
import { HOLLISTER_COUPONS } from "./_components/offers";
import HollisterCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Hollister Promo Code: Up to 60% Off Clearance | Dec 2026";
const DESCRIPTION =
  "Save with a Hollister Promo Code and Hollister Discount Code to get up to 60% off clearance and 10% loyalty rewards. Verified deals for Dec 2026.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/stores/hollister-promo-code",
    languages: {
      en: "https://www.couponsbit.us/stores/hollister-promo-code",
      "x-default": "https://www.couponsbit.us/stores/hollister-promo-code",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/hollister-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [{ url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp", width: 1200, height: 630, alt: "Hollister Discount Code & Promo Codes – Couponsbit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp"],
    site: "@couponsbit",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

const hollisterSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/hollister-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/hollister-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-16",
      datePublished: "2026-12-16",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/hollister-promo-code#breadcrumb" },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/hollister-promo-code#offerlist",
      name: "Hollister Discount Codes & Promo Codes",
      description: "Latest verified Hollister promo codes, discount codes, and coupon codes.",
      url: "https://www.couponsbit.us/stores/hollister-promo-code",
      numberOfItems: HOLLISTER_COUPONS.length,
      itemListElement: HOLLISTER_COUPONS.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Offer",
          name: c.title,
          description: c.description,
          url: "https://www.couponsbit.us/stores/hollister-promo-code",
          seller: { "@type": "Organization", name: "Hollister Co.", url: "https://www.hollisterco.com" },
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
      "@id": "https://www.couponsbit.us/stores/hollister-promo-code#brand",
      name: "Hollister Co.",
      url: "https://www.hollisterco.com",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/hollister-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Hollister Coupons", item: "https://www.couponsbit.us/stores/hollister-promo-code" },
      ],
    },
    {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/hollister-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Where can I find Hollister promo codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can visit CouponsBit to explore available Hollister promo codes, discount offers, and clothing deals. Check the offer details to understand the applicable conditions before using a code."
      }
    },
    {
      "@type": "Question",
      "name": "Does Hollister offer a student discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Hollister has a dedicated student discount page on its US website. Students can check the page for current offers, eligibility requirements, and verification instructions."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I buy Hollister swimsuits and bikinis?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can shop for Hollister swimsuits, bikinis, and other swimwear through the official Hollister website. The collection includes different styles, prints, and designs for various preferences."
      }
    },
    {
      "@type": "Question",
      "name": "Does Hollister have an outlet?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Hollister has outlet locations at selected shopping destinations, along with online sale and clearance sections. Use the official store locator to check nearby outlet locations."
      }
    },
    {
      "@type": "Question",
      "name": "What types of jeans does Hollister sell?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Hollister offers several denim styles, including baggy, straight, bootcut, flare, slim, and loose-fit jeans. Availability and fits vary across men's and women's collections."
      }
    },
    {
      "@type": "Question",
      "name": "Can I find Hollister hoodies and sweaters on sale?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Selected Hollister hoodies, sweatshirts, sweaters, and other clothing items may feature discounts during seasonal promotions and clearance sales. Check the official sale section and CouponsBit for available offers."
      }
    },
    {
      "@type": "Question",
      "name": "Does Hollister offer clothing for men and women?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Hollister offers clothing collections for both men and women, including jeans, tops, hoodies, jackets, swimwear, and other everyday essentials."
      }
    }
  ]
},
  ],
};

export default function HollisterStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hollisterSchema) }} />
      <Suspense fallback={null}>
        <HollisterCouponsContent />
      </Suspense>
    </>
  );
}
