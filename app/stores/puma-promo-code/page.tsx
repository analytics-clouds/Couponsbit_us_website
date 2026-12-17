import type { Metadata } from "next";
import { Suspense } from "react";
import { PUMA_COUPONS } from "./_components/offers";
import PumaCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Puma Promo Code: 55% Off Sneakers + Extra 10% Off | Dec 2026";
const DESCRIPTION =
  "Save with the latest Puma promo code and Puma discount code to get 55% off Club Kayzer Sneakers plus an extra 10% off your first order. Verified deals, Dec 2026.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/stores/puma-promo-code",
    languages: {
      en: "https://www.couponsbit.us/stores/puma-promo-code",
      "x-default": "https://www.couponsbit.us/stores/puma-promo-code",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/puma-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [{ url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp", width: 1200, height: 630, alt: "Puma Discount Code & Promo Codes – Couponsbit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp"],
    site: "@couponsbit",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

const pumaSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/puma-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/puma-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-16",
      datePublished: "2026-12-16",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/puma-promo-code#breadcrumb" },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/puma-promo-code#offerlist",
      name: "Puma Discount Codes & Promo Codes",
      description: "Latest verified Puma promo codes, discount codes, and coupon codes.",
      url: "https://www.couponsbit.us/stores/puma-promo-code",
      numberOfItems: PUMA_COUPONS.length,
      itemListElement: PUMA_COUPONS.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Offer",
          name: c.title,
          description: c.description,
          url: "https://www.couponsbit.us/stores/puma-promo-code",
          seller: { "@type": "Organization", name: "Puma", url: "https://www.puma.com" },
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
      "@id": "https://www.couponsbit.us/stores/puma-promo-code#brand",
      name: "Puma",
      url: "https://www.puma.com",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/puma-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Puma Coupons", item: "https://www.couponsbit.us/stores/puma-promo-code" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/puma-promo-code#faq",
      mainEntity: [
        { "@type": "Question", name: "What is Puma?", acceptedAnswer: { "@type": "Answer", text: "Puma is a German sportswear brand founded in 1948. It designs athletic footwear, apparel, and accessories for sports including football, running, training, golf, and motorsport, as well as lifestyle and streetwear collections." } },
        { "@type": "Question", name: "Where can I find a Puma Promo Code?", acceptedAnswer: { "@type": "Answer", text: "You can find verified Puma Promo Codes on CouponsBit. Our team regularly updates the available deals so you can save on footwear, apparel, and accessories at puma.com." } },
        { "@type": "Question", name: "Does Puma offer a student discount?", acceptedAnswer: { "@type": "Answer", text: "Yes, Puma offers a 15% student discount through UNiDAYS. Verify your student status on their website to unlock the discount on full-price purchases. The discount is usable once per month." } },
        { "@type": "Question", name: "How do I use a Puma discount code?", acceptedAnswer: { "@type": "Answer", text: "Add items to your cart at puma.com, proceed to checkout, and enter your discount code in the promo code field. The discount will be applied to qualifying items automatically." } },
        { "@type": "Question", name: "Does Puma offer free shipping?", acceptedAnswer: { "@type": "Answer", text: "Yes, Puma offers free standard shipping on orders of $50 or more within the United States. No promotional code is required — the shipping discount is applied automatically at checkout." } },
        { "@type": "Question", name: "What is Puma's return policy?", acceptedAnswer: { "@type": "Answer", text: "Puma accepts returns on unused items in original packaging within 30 days of delivery. Returns are free — initiate the process through the Puma website and use the prepaid return label provided." } },
        { "@type": "Question", name: "What are the most popular Puma shoe models?", acceptedAnswer: { "@type": "Answer", text: "Some of the most popular Puma models include the Suede, RS-X, Velocity Nitro, Future Rider, and Mayze. The brand also releases frequent collaborations with athletes and designers." } },
        { "@type": "Question", name: "How often are Puma deals updated on CouponsBit?", acceptedAnswer: { "@type": "Answer", text: "CouponsBit updates Puma deals and promo codes regularly. Check back frequently, especially before major sports seasons, back-to-school periods, and key shopping events like Black Friday." } },
      ],
    },
  ],
};

export default function PumaStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pumaSchema) }} />
      <Suspense fallback={null}>
        <PumaCouponsContent />
      </Suspense>
    </>
  );
}
