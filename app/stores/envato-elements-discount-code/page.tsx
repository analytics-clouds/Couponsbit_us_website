import type { Metadata } from "next";
import { Suspense } from "react";
import EnvatoCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Envato Elements Discount Code: Get 50% OFF | Jan 2027";
const DESCRIPTION =
  "Get the latest Envato Elements Discount Code and Envato Elements Promo Code for January 2027. Save 50% OFF annual plans or enjoy unlimited downloads from $16.50/month.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/envato-elements-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/envato-elements-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/envato-elements-discount-code",
      "en-PK": "https://www.couponsbit.us/stores/envato-elements-discount-code",
      "x-default": "https://www.couponsbit.us/stores/envato-elements-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/envato-elements-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB", "en_PK"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775923/envato-coupon-code_rhfnbt.webp",
        width: 1200,
        height: 630,
        alt: "Envato Elements Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1781775923/envato-coupon-code_rhfnbt.webp"],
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


const envatoSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/envato-elements-discount-code#brand", name: "Envato Elements", url: "https://elements.envato.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/envato-elements-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/envato-elements-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/envato-elements-discount-code#breadcrumb",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/envato-elements-discount-code#breadcrumb",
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
          name: "Envato Elements Coupons",
          item: "https://www.couponsbit.us/stores/envato-elements-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/envato-elements-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Envato Elements offer coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Envato Elements occasionally offers promotional discounts and subscription deals throughout the year.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Envato Elements promo codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest Envato Elements coupon codes and subscription deals on Couponsbit.",
          },
        },
        {
          "@type": "Question",
          name: "Does Envato Elements allow unlimited downloads?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Subscribers can access unlimited downloads of eligible assets during an active subscription.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use Envato Elements assets for commercial projects?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Envato Elements provides commercial licensing that supports personal and professional projects.",
          },
        },
        {
          "@type": "Question",
          name: "Who should use Envato Elements?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The platform is ideal for designers, marketers, developers, agencies, freelancers, video creators, photographers, and businesses.",
          },
        },
        {
          "@type": "Question",
          name: "Is Couponsbit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Couponsbit is completely free and helps users discover verified discounts and promotional offers.",
          },
        },
      ],
    },
  ],
};

export default function EnvatoStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(envatoSchema),
        }}
      />
      <Suspense fallback={null}>
        <EnvatoCouponsContent />
      </Suspense>
    </>
  );
}