import type { Metadata } from "next";
import { Suspense } from "react";
import CarilohaCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Cariloha Discount Code: 50% OFF + Free Shipping | Jan 2027",
  },
  description:
    "Get the latest Cariloha Discount Code and Cariloha Promo Code for January 2027. Save up to 50% OFF, enjoy free shipping over $100, and shop premium bamboo bedding.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/cariloha-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/cariloha-discount-code",
      "x-default": "https://www.couponsbit.us/stores/cariloha-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/cariloha-discount-code",
    title: "Cariloha Discount Code: 50% OFF + Free Shipping | Jan 2027",
    description:
      "Get the latest Cariloha Discount Code and Cariloha Promo Code for January 2027. Save up to 50% OFF, enjoy free shipping over $100, and shop premium bamboo bedding.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782373660/cariloha-coupon-code_t4bwl4.jpg",
        width: 1200,
        height: 630,
        alt: "Cariloha Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Cariloha Discount Code: 50% OFF + Free Shipping | Jan 2027",
    description:
      "Get the latest Cariloha Discount Code and Cariloha Promo Code for January 2027. Save up to 50% OFF, enjoy free shipping over $100, and shop premium bamboo bedding.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782373660/cariloha-coupon-code_t4bwl4.jpg"],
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


const carilohaSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/cariloha-discount-code#brand", name: "Cariloha", url: "https://cariloha.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/cariloha-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/cariloha-discount-code",
      name: "Cariloha Discount Code: 50% OFF + Free Shipping | Jan 2027",
      description:
        "Get the latest Cariloha Discount Code and Cariloha Promo Code for January 2027. Save up to 50% OFF, enjoy free shipping over $100, and shop premium bamboo bedding.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/cariloha-discount-code#breadcrumb",
      },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/cariloha-discount-code#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.couponsbit.us",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Stores",
          item: "https://www.couponsbit.us/stores",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Cariloha Coupons",
          item: "https://www.couponsbit.us/stores/cariloha-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/cariloha-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Cariloha?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Cariloha is a lifestyle brand that specializes in bamboo-based bedding, bath products, apparel, and sleep accessories.",
          },
        },
        {
          "@type": "Question",
          name: "What is Cariloha best known for?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The brand is particularly recognized for its bamboo bed sheets and bedding collections.",
          },
        },
        {
          "@type": "Question",
          name: "Does Cariloha sell clothing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Cariloha offers men's and women's apparel, sleepwear, socks, underwear, and other bamboo-based clothing products.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Cariloha coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest Cariloha coupon codes, promo offers, and bedding discounts on CouponsBit.",
          },
        },
        {
          "@type": "Question",
          name: "Is CouponsBit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. CouponsBit is completely free and helps shoppers discover savings from hundreds of popular brands.",
          },
        },
      ],
    },
  ],
};

export default function CarilohaStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(carilohaSchema),
        }}
      />
      <Suspense fallback={null}>
        <CarilohaCouponsContent />
      </Suspense>
    </>
  );
}