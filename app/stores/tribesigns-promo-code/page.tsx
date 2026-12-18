import type { Metadata } from "next";
import { Suspense } from "react";
import { TRIBESIGNS_COUPONS } from "./_components/offers";
import TribesignsCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Tribesigns Promo Code: Up to 80% Off on Clearance | Dec 2026";
const DESCRIPTION =
  "Use the latest Tribesigns promo code and Tribesigns discount code to get up to 80% off clearance and 54% off jute area rugs. Verified deals for Dec 2026.";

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
      dateModified: "2026-12-18",
      datePublished: "2026-12-18",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/tribesigns-promo-code#breadcrumb" },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/tribesigns-promo-code#offerlist",
      name: "Tribesigns Discount Codes & Promo Codes",
      description: "Latest verified Tribesigns promo codes, discount codes, and coupon codes.",
      url: "https://www.couponsbit.us/stores/tribesigns-promo-code",
      numberOfItems: TRIBESIGNS_COUPONS.length,
      itemListElement: TRIBESIGNS_COUPONS.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Offer",
          name: c.title,
          description: c.description,
          url: "https://www.couponsbit.us/stores/tribesigns-promo-code",
          seller: { "@type": "Organization", name: "Tribesigns", url: "https://www.tribesigns.com" },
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
      "@id": "https://www.couponsbit.us/stores/tribesigns-promo-code#brand",
      name: "Tribesigns",
      url: "https://www.tribesigns.com",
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
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/tribesigns-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Tribesigns offer a discount code for new customers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Tribesigns advertises a 15% discount for shoppers who subscribe to its email updates. Check the official website for the current signup offer and applicable conditions."
      }
    },
    {
      "@type": "Question",
      "name": "How can I get a Tribesigns coupon code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can check CouponsBit for available Tribesigns coupon codes and deals. You can also subscribe to the brand's email updates or join its free rewards program to explore additional savings opportunities."
      }
    },
    {
      "@type": "Question",
      "name": "Does Tribesigns offer free shipping?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Tribesigns offers free standard shipping to most locations in the United States. However, certain destinations, including Alaska, Hawaii, Guam, Puerto Rico, and APO/FPO/DPO addresses, may be excluded. Confirm the shipping cost at checkout."
      }
    },
    {
      "@type": "Question",
      "name": "What is the Tribesigns return policy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tribesigns offers a 30-day return policy for eligible products. Items must generally be unused and returned in their original packaging. For personal-reason returns, customers are responsible for return shipping costs. Tribesigns covers return shipping for damaged, defective, or incorrectly shipped products. Customized orders are excluded from the standard 30-day return policy."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use multiple Tribesigns discount codes on one order?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Generally, only one primary discount code can be applied per order. However, eligible members may be able to combine a cash voucher with an applied discount code. Check the current promotional terms before checkout."
      }
    },
    {
      "@type": "Question",
      "name": "Does Tribesigns have a rewards program?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Tribesigns offers a free rewards program where shoppers can earn points through eligible purchases, referrals, reviews, and other activities. You can redeem 100 points for a $1 discount."
      }
    },
    {
      "@type": "Question",
      "name": "What types of furniture does Tribesigns sell?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tribesigns sells a variety of home and office furniture, including executive desks, computer desks, dining tables, console tables, bookcases, coffee tables, shoe cabinets, nightstands, sideboards, and storage furniture."
      }
    },
    {
      "@type": "Question",
      "name": "Does Tribesigns offer a warranty?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Tribesigns lists an 18-month warranty for board products, such as desktops and shelves, and a 12-month warranty for lighting products. Check the individual product's warranty terms for details."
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
