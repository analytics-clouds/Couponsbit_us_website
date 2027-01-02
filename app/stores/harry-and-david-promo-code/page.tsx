import { Suspense } from "react";
import type { Metadata } from "next";
import HarryAndDavidCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Harry and David Promo Code: 30% OFF Cookie Box | Jan 2027",
  },
  description:
    "Harry and David Promo Code saves 30% on Cheryl's Cookie Flavor Box and 25% on Berry Breakfast Box. Find Harry and David Discount Code deals verified Jan 2027.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/harry-and-david-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/harry-and-david-promo-code",
      "x-default": "https://www.couponsbit.us/stores/harry-and-david-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/harry-and-david-promo-code",
    title: "Harry and David Promo Code: 30% OFF Cookie Box | Jan 2027",
    description:
      "Harry and David Promo Code saves 30% on Cheryl's Cookie Flavor Box and 25% on Berry Breakfast Box. Find Harry and David Discount Code deals verified Jan 2027.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1793688836/harryand-david-logo_psaq9y.webp",
        width: 1200,
        height: 630,
        alt: "Harry and David Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Harry and David Promo Code: 30% OFF Cookie Box | Jan 2027",
    description:
      "Harry and David Promo Code saves 30% on Cheryl's Cookie Flavor Box and 25% on Berry Breakfast Box. Find Harry and David Discount Code deals verified Jan 2027.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1793688836/harryand-david-logo_psaq9y.webp"],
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
    'geo.region': 'US',
    'geo.country': 'US',
    language: 'en-US',
  },
};

const harryAndDavidSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/harry-and-david-promo-code#brand", name: "Harry & David", url: "https://www.harryanddavid.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/harry-and-david-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/harry-and-david-promo-code",
      name: "Harry and David Promo Code: 30% OFF Cookie Box | Jan 2027",
      description:
        "Harry and David Promo Code saves 30% on Cheryl's Cookie Flavor Box and 25% on Berry Breakfast Box. Find Harry and David Discount Code deals verified Jan 2027.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/harry-and-david-promo-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/harry-and-david-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Harry and David Coupons", item: "https://www.couponsbit.us/stores/harry-and-david-promo-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/harry-and-david-promo-code#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Where can I find a Harry and David promo code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Visit the Harry and David page on CouponsBit to check available promo codes and discounts. You can also visit Harry and David's official website for current promotional offers."
          }
        },
        {
          "@type": "Question",
          "name": "Does Harry and David offer a first-order discount?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Harry and David offers new customers 20% off their first order when they sign up for emails. The offer applies to qualifying gift baskets and food items."
          }
        },
        {
          "@type": "Question",
          "name": "Does Harry and David offer free shipping?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Harry and David offers free shipping on qualifying orders. Check the current threshold and shipping terms on the Harry and David website for full details."
          }
        },
        {
          "@type": "Question",
          "name": "What is the Harry and David Gold Membership?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Harry and David Gold Membership is a loyalty programme that gives members 10% off every order year-round, along with exclusive member prices, birthday gifts, and other perks."
          }
        },
        {
          "@type": "Question",
          "name": "Can I personalise a Harry and David gift basket?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Harry and David offers personalisation options on many gift baskets and gift sets, including custom ribbon messages and selected product additions."
          }
        },
        {
          "@type": "Question",
          "name": "What is Harry and David's return policy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Harry and David stands behind its products and offers a satisfaction guarantee. If you are not satisfied with your purchase, contact customer service within a reasonable time frame for a replacement or refund."
          }
        },
        {
          "@type": "Question",
          "name": "Where do I enter a Harry and David promo code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Add your selected items to the cart and proceed to checkout. Enter your promo code in the promotional code field and click Apply to see the updated order total."
          }
        }
      ]
    },
  ],
};

export default function HarryAndDavidStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(harryAndDavidSchema) }} />
      <Suspense fallback={null}>
        <HarryAndDavidCouponsContent />
      </Suspense>
    </>
  );
}
