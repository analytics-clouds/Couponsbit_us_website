import type { Metadata } from "next";
import { Suspense } from "react";
import TyphurCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Typhur Promo Code: Up to 40% Off Fall Sale | Jan 2027",
  },
  description:
    "Typhur Promo Code and Typhur Discount Code offer $140 off Dome 2 Bundle plus 40% off kitchen products. Get verified Jan 2027 deals now.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/typhur-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/typhur-discount-code",
      "x-default": "https://www.couponsbit.us/stores/typhur-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/typhur-discount-code",
    title: "Typhur Promo Code: Up to 40% Off Fall Sale | Jan 2027",
    description:
      "Typhur Promo Code and Typhur Discount Code offer $140 off Dome 2 Bundle plus 40% off kitchen products. Get verified Jan 2027 deals now.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1790146959/typhur-logo_abminz.webp",
        width: 1200,
        height: 630,
        alt: "Typhur Discount Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Typhur Promo Code: Up to 40% Off Fall Sale | Jan 2027",
    description:
      "Typhur Promo Code and Typhur Discount Code offer $140 off Dome 2 Bundle plus 40% off kitchen products. Get verified Jan 2027 deals now.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1790146959/typhur-logo_abminz.webp"],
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
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

const typhurSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/typhur-discount-code#brand", name: "Typhur", url: "https://www.typhur.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/typhur-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/typhur-discount-code",
      name: "Typhur Promo Code: Up to 40% Off Fall Sale | Jan 2027",
      description:
        "Typhur Promo Code and Typhur Discount Code offer $140 off Dome 2 Bundle plus 40% off kitchen products. Get verified Jan 2027 deals now.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/typhur-discount-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/typhur-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Typhur Coupons", item: "https://www.couponsbit.us/stores/typhur-discount-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/typhur-discount-code#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does Typhur offer promo codes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Typhur regularly provides discount codes and promo codes for eligible smart kitchen appliances and accessories."
          }
        },
        {
          "@type": "Question",
          "name": "Where can I find a Typhur discount code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can check CouponsBit for available Typhur promotional offers, coupon codes, and deal updates before placing your order."
          }
        },
        {
          "@type": "Question",
          "name": "Can I combine multiple Typhur promo codes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Typhur states that promotional codes and discounts generally cannot be combined on a single order unless explicitly stated."
          }
        },
        {
          "@type": "Question",
          "name": "Does Typhur offer seasonal sale discounts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Typhur frequently runs limited-time seasonal and holiday sale campaigns featuring site-wide or product-specific savings."
          }
        },
        {
          "@type": "Question",
          "name": "How do I apply a Typhur coupon code at checkout?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Add your desired item to the cart, head to checkout, enter the code into the promo field, and verify the discount before completing payment."
          }
        }
      ]
    },
  ],
};

export default function TyphurStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(typhurSchema) }} />
      <Suspense fallback={null}><TyphurCouponsContent /></Suspense>
    </>
  );
}
