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
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/carhartt-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Where can I find the latest Carhartt coupon codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can visit CouponsBit's Carhartt store page to explore the latest available coupon codes, promotional offers, and sale deals. Check the offer conditions before applying a discount at checkout."
      }
    },
    {
      "@type": "Question",
      "name": "Does Carhartt offer a military discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Carhartt offers a 15% discount to eligible military members, first responders, and nursing professionals through its ID.me verification programme. The discount applies to qualifying apparel and accessories, with certain exclusions."
      }
    },
    {
      "@type": "Question",
      "name": "Does Carhartt offer a student discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Carhartt does not currently advertise a dedicated student discount on its official US website. Students can explore seasonal promotions, clearance deals, and other available offers to save on eligible products."
      }
    },
    {
      "@type": "Question",
      "name": "Does Carhartt have a sale section?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Carhartt has dedicated sale and clearance sections featuring discounts on selected men's and women's apparel, jackets, sweatshirts, work pants, footwear, and accessories."
      }
    },
    {
      "@type": "Question",
      "name": "What is Carhartt known for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Carhartt is known for durable workwear, including duck canvas jackets, overalls, work pants, heavyweight hoodies, work shirts, and footwear. The brand also offers casual clothing and outdoor apparel."
      }
    },
    {
      "@type": "Question",
      "name": "What is the Carhartt Groundbreakers Loyalty Program?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Groundbreakers is Carhartt's free loyalty programme. Members earn 1 point for every $1 spent on qualifying purchases and receive a $5 reward for every 100 points. Other benefits include free shipping, early access to selected products, and extended returns."
      }
    },
    {
      "@type": "Question",
      "name": "Does Carhartt offer free shipping?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Groundbreakers members receive free US ground shipping on every order placed through Carhartt.com, with no minimum purchase requirement. Non-members may have different shipping thresholds and conditions."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use multiple Carhartt coupon codes on one order?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. According to Carhartt's official FAQ, only one promotional code can be applied to an order. Other exclusions and promotional conditions may also apply."
      }
    },
    {
      "@type": "Question",
      "name": "Does Carhartt sell women's workwear?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Carhartt has a dedicated women's collection featuring work pants, jackets, overalls, shirts, hoodies, sweatshirts, and other functional clothing."
      }
    },
    {
      "@type": "Question",
      "name": "What is Carhartt Reworked?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Carhartt Reworked is the brand's resale programme, offering pre-owned and gently used Carhartt gear. It gives shoppers another way to find Carhartt products while supporting the brand's efforts to reduce clothing waste."
      }
    }
  ]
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
