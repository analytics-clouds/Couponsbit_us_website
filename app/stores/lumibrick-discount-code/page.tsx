import type { Metadata } from "next";
import LumibrickCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Lumibricks Promo Code: Get 40% OFF Storewide | Nov 202",
  },
  description:
    "Lumibricks Promo Code saves 40% storewide and Horse Stable Building Sets from $56.99. Find Lumibricks Discount Code deals with verified Jan 2027 savings.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/lumibrick-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/lumibrick-discount-code",
      "x-default": "https://www.couponsbit.us/stores/lumibrick-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/lumibrick-discount-code",
    title: "Lumibricks Promo Code: Get 40% OFF Storewide | Nov 202",
    description:
      "Lumibricks Promo Code saves 40% storewide and Horse Stable Building Sets from $56.99. Find Lumibricks Discount Code deals with verified Jan 2027 savings.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782730730/lumricks-logo_a84nyo.webp",
        width: 1200,
        height: 630,
        alt: "Lumibrick Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Lumibricks Promo Code: Get 40% OFF Storewide | Nov 202",
    description:
      "Lumibricks Promo Code saves 40% storewide and Horse Stable Building Sets from $56.99. Find Lumibricks Discount Code deals with verified Jan 2027 savings.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782730730/lumricks-logo_a84nyo.webp"],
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
};

const lumibrickSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/lumibrick-discount-code#brand", name: "Lumibrick" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/lumibrick-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/lumibrick-discount-code",
      name: "Lumibricks Promo Code: Get 40% OFF Storewide | Nov 202",
      description:
        "Lumibricks Promo Code saves 40% storewide and Horse Stable Building Sets from $56.99. Find Lumibricks Discount Code deals with verified Jan 2027 savings.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/lumibrick-discount-code#breadcrumb",
      },
    },




    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/lumibrick-discount-code#breadcrumb",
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
          name: "Lumibrick Coupons",
          item: "https://www.couponsbit.us/stores/lumibrick-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/lumibrick-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Lumibricks?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Lumibricks is a building block brand that creates premium construction sets with integrated LED lighting, designed primarily for adult builders and collectors.",
          },
        },
        {
          "@type": "Question",
          name: "What makes Lumibricks different?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Unlike many traditional building block brands, Lumibricks integrates lighting directly into its models, creating display pieces that look impressive both during the day and at night.",
          },
        },
        {
          "@type": "Question",
          name: "Are Lumibricks sets compatible with other building brick brands?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Lumibricks states that its products are compatible with many other brick systems available on the market.",
          },
        },
        {
          "@type": "Question",
          name: "What kinds of building sets does Lumibricks offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The company offers modular buildings, cyberpunk cities, medieval scenes, vehicles, art-inspired models, and other themed collections with built-in lighting.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Lumibricks coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest Lumibricks coupon codes, promo codes, and exclusive deals on Couponsbit.",
          },
        },
        {
          "@type": "Question",
          name: "Is Couponsbit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Couponsbit is completely free and helps shoppers discover verified coupon codes, discounts, and promotional offers from hundreds of trusted brands.",
          },
        },
      ],
    },
  ],
};

export default function LumibrickStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(lumibrickSchema),
        }}
      />
      <LumibrickCouponsContent />
    </>
  );
}