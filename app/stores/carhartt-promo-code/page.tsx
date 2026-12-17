import type { Metadata } from "next";
import { Suspense } from "react";
import { CARHARTT_COUPONS } from "./_components/offers";
import CarharttCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Carhartt Promo Code: Free Shipping + 15% Off on Workwear | Dec 2026";
const DESCRIPTION =
  "Use the latest Carhartt promo code and Carhartt discount code to save up to 15% plus get free shipping on $125+ orders. Verified deals, Dec 2026.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/stores/carhartt-promo-code",
    languages: {
      en: "https://www.couponsbit.us/stores/carhartt-promo-code",
      "x-default": "https://www.couponsbit.us/stores/carhartt-promo-code",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/carhartt-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [{ url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp", width: 1200, height: 630, alt: "Carhartt Discount Code & Promo Codes – Couponsbit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp"],
    site: "@couponsbit",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

const carharttSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/carhartt-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/carhartt-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-16",
      datePublished: "2026-12-16",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/carhartt-promo-code#breadcrumb" },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/carhartt-promo-code#offerlist",
      name: "Carhartt Discount Codes & Promo Codes",
      description: "Latest verified Carhartt promo codes, discount codes, and coupon codes.",
      url: "https://www.couponsbit.us/stores/carhartt-promo-code",
      numberOfItems: CARHARTT_COUPONS.length,
      itemListElement: CARHARTT_COUPONS.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Offer",
          name: c.title,
          description: c.description,
          url: "https://www.couponsbit.us/stores/carhartt-promo-code",
          seller: { "@type": "Organization", name: "Carhartt", url: "https://www.carhartt.com" },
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
      "@id": "https://www.couponsbit.us/stores/carhartt-promo-code#brand",
      name: "Carhartt",
      url: "https://www.carhartt.com",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/carhartt-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Carhartt Coupons", item: "https://www.couponsbit.us/stores/carhartt-promo-code" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/carhartt-promo-code#faq",
      mainEntity: [
        { "@type": "Question", name: "What is Carhartt?", acceptedAnswer: { "@type": "Answer", text: "Carhartt is an American workwear brand founded in 1889. It is known for durable, purpose-built clothing including duck canvas jackets, work pants, bibs, and thermal outerwear designed for demanding work environments." } },
        { "@type": "Question", name: "Where can I find a Carhartt Promo Code?", acceptedAnswer: { "@type": "Answer", text: "You can find verified Carhartt Promo Codes on CouponsBit. Our team regularly updates the available deals so you can save on workwear, outerwear, and accessories at carhartt.com." } },
        { "@type": "Question", name: "Does Carhartt offer a military discount?", acceptedAnswer: { "@type": "Answer", text: "Yes, Carhartt offers a 20% discount to active military members, veterans, and first responders. Eligibility is verified through ID.me or SheerID on the Carhartt website." } },
        { "@type": "Question", name: "Does Carhartt offer free shipping?", acceptedAnswer: { "@type": "Answer", text: "Yes, Carhartt offers free standard shipping on orders of $50 or more within the contiguous United States. No promotional code is required — the discount is applied automatically at checkout." } },
        { "@type": "Question", name: "What is the Carhartt loyalty programme?", acceptedAnswer: { "@type": "Answer", text: "Carhartt offers a loyalty programme where members earn points on qualifying purchases. Points can be redeemed for discounts on future orders. Members also receive access to exclusive offers and early sale access." } },
        { "@type": "Question", name: "Is Carhartt good for everyday wear?", acceptedAnswer: { "@type": "Answer", text: "Yes. While Carhartt was built for workwear, its sturdy construction and clean designs make it popular for everyday use. The Carhartt WIP (Work In Progress) line is particularly well-regarded in streetwear and fashion communities." } },
        { "@type": "Question", name: "What is Carhartt's return policy?", acceptedAnswer: { "@type": "Answer", text: "Carhartt accepts returns on unworn, unwashed items within their standard return window. Check the Carhartt website for the most current return policy details, as conditions may vary for sale and clearance items." } },
        { "@type": "Question", name: "How often are Carhartt deals updated on CouponsBit?", acceptedAnswer: { "@type": "Answer", text: "CouponsBit updates Carhartt deals and promo codes regularly. Check back frequently, especially before seasonal sales events, back-to-school periods, and winter workwear preparation." } },
      ],
    },
  ],
};

export default function CarharttStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(carharttSchema) }} />
      <Suspense fallback={null}>
        <CarharttCouponsContent />
      </Suspense>
    </>
  );
}
