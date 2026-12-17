import type { Metadata } from "next";
import { Suspense } from "react";
import { JOCKEY_COUPONS } from "./_components/offers";
import JockeyCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Jockey Promo Code: Get 40% Off on Innerwear + Free Shipping | Dec 2026 ✅";
const DESCRIPTION =
  "Save with the latest Jockey promo code and Jockey discount code to get 40% off plus free shipping on eligible orders. Verified deals, Dec 2026.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/stores/jockey-promo-code",
    languages: {
      en: "https://www.couponsbit.us/stores/jockey-promo-code",
      "x-default": "https://www.couponsbit.us/stores/jockey-promo-code",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/jockey-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [{ url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797507705/jockey-logo.webp", width: 1200, height: 630, alt: "Jockey Discount Code & Promo Codes – Couponsbit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1797507705/jockey-logo.webp"],
    site: "@couponsbit",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

const jockeySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/jockey-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/jockey-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-17",
      datePublished: "2026-12-17",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/jockey-promo-code#breadcrumb" },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/jockey-promo-code#offerlist",
      name: "Jockey Discount Codes & Promo Codes",
      description: "Latest verified Jockey promo codes, discount codes, and coupon codes.",
      url: "https://www.couponsbit.us/stores/jockey-promo-code",
      numberOfItems: JOCKEY_COUPONS.length,
      itemListElement: JOCKEY_COUPONS.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Offer",
          name: c.title,
          description: c.description,
          url: "https://www.couponsbit.us/stores/jockey-promo-code",
          seller: { "@type": "Organization", name: "Jockey", url: "https://www.jockey.com" },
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
      "@id": "https://www.couponsbit.us/stores/jockey-promo-code#brand",
      name: "Jockey",
      url: "https://www.jockey.com",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/jockey-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Jockey Coupons", item: "https://www.couponsbit.us/stores/jockey-promo-code" },
      ],
    },
    {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/jockey-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Where can I find the latest Jockey coupon codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can visit CouponsBit's Jockey store page to explore the latest available coupon codes, promotional offers, and discounts. Check the offer terms before applying a code to your purchase."
      }
    },
    {
      "@type": "Question",
      "name": "Does Jockey offer discounts on men's underwear?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Jockey features promotional deals on selected men's underwear, including boxers, boxer briefs, briefs, trunks, and multipacks. The discounts and eligible products depend on ongoing promotions."
      }
    },
    {
      "@type": "Question",
      "name": "Can I find Jockey bras and women's underwear on sale?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Jockey regularly features promotional offers on selected women's bras, bralettes, bikinis, hipsters, briefs, and other underwear styles."
      }
    },
    {
      "@type": "Question",
      "name": "Does Jockey sell sleepwear and pyjamas?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Jockey offers sleepwear and loungewear for men and women, including sleep tops, pajama bottoms, and comfortable lounge clothing."
      }
    },
    {
      "@type": "Question",
      "name": "Does Jockey have a Marvel collection?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jockey has introduced Marvel-inspired merchandise, including Avengers graphic T-shirts and Spider-Man-themed underwear. The Doctor Doom designs are particularly relevant to Marvel fans anticipating Avengers: Doomsday. However, product availability varies by country, and the verified Marvel listings mentioned on this page are from Jockey India."
      }
    },
    {
      "@type": "Question",
      "name": "Does Jockey offer a rewards programme?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Jockey Rewards allows members to earn points through purchases and other eligible activities. Members can redeem accumulated points for dollar-off rewards and access additional membership benefits. Check the official website for current programme terms."
      }
    },
    {
      "@type": "Question",
      "name": "Does Jockey offer free shipping?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jockey USA advertises free standard shipping on qualifying orders. The website currently displays a $99 free-shipping threshold for general shoppers, while Jockey Rewards members may qualify for a lower threshold depending on their membership tier."
      }
    },
    {
      "@type": "Question",
      "name": "Can I combine Jockey coupon codes with other promotions?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Coupon stacking depends on the terms of the individual offer. Some promotional codes cannot be combined with other discounts, so check the applicable conditions before completing your purchase."
      }
    },
    {
      "@type": "Question",
      "name": "Does Jockey accept returns and exchanges?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jockey advertises free returns and exchanges every day. However, product eligibility and other conditions may apply. Review the official returns policy before initiating a return."
      }
    }
  ]
},
  ],
};

export default function JockeyStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jockeySchema) }} />
      <Suspense fallback={null}>
        <JockeyCouponsContent />
      </Suspense>
    </>
  );
}
