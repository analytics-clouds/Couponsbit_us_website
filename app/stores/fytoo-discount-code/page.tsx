import type { Metadata } from "next";
import { Suspense } from "react";
import FytooCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Fytoo Promo Code: Get 50% Off + 15% Extra | Jan 2027";
const DESCRIPTION =
  "Use Fytoo Promo Code XMAS15 to get 15% off orders over $90, plus enjoy Buy 1 Frame, Get the 2nd 50% Off during the Christmas Sale. Verified Jan 2027.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/fytoo-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/fytoo-discount-code",
      "en-CA": "https://www.couponsbit.us/stores/fytoo-discount-code",
      "en-PT": "https://www.couponsbit.us/stores/fytoo-discount-code",
      "en-PR": "https://www.couponsbit.us/stores/fytoo-discount-code",
      "x-default": "https://www.couponsbit.us/stores/fytoo-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/fytoo-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782114026/fytoo-logo_pp9aoo.webp",
        width: 1200,
        height: 630,
        alt: "Fytoo Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782114026/fytoo-logo_pp9aoo.webp"],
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

const fytooSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/fytoo-discount-code#brand", name: "Fytoo" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/fytoo-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/fytoo-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/fytoo-discount-code#breadcrumb",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/fytoo-discount-code#breadcrumb",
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
          name: "Fytoo Coupons",
          item: "https://www.couponsbit.us/stores/fytoo-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/fytoo-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is FYTOO?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "FYTOO is an online eyewear retailer that offers affordable prescription glasses, sunglasses, reading glasses, and customized lens options.",
          },
        },
        {
          "@type": "Question",
          name: "Does FYTOO sell prescription glasses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Customers can purchase prescription eyeglasses and customize lenses according to their vision requirements.",
          },
        },
        {
          "@type": "Question",
          name: "What types of lenses does FYTOO offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "FYTOO offers several lens options, including prescription lenses, progressive lenses, blue-light-blocking lenses, and other customized solutions.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find FYTOO coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest FYTOO coupon codes and promotional offers on Couponsbit.",
          },
        },
        {
          "@type": "Question",
          name: "Does FYTOO offer sunglasses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. FYTOO offers a variety of sunglasses in different styles and frame designs.",
          },
        },
        {
          "@type": "Question",
          name: "Is Couponsbit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Couponsbit is completely free and helps shoppers discover discounts, promo codes, and special offers from popular brands.",
          },
        },
      ],
    },
  ],
};

export default function FytooStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(fytooSchema),
        }}
      />
      <Suspense fallback={null}>
        <FytooCouponsContent />
      </Suspense>
    </>
  );
}
