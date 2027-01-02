import type { Metadata } from "next";
import { Suspense } from "react";
import EmergentCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Emergent Promo Code: 85% Off Standard Pass | Jan 2027";
const DESCRIPTION =
  "se the latest Emergent promo code and Emergent discount code to get 85% off the 7-Day Standard Pass plus 20% off the Pro Plan. Verified offers, Jan 2027.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/emergent-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/emergent-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/emergent-discount-code",
      "x-default": "https://www.couponsbit.us/stores/emergent-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/emergent-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782198036/emergent-coupon-code_oeaxoh.webp",
        width: 1200,
        height: 630,
        alt: "Emergent Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782198036/emergent-coupon-code_oeaxoh.webp"],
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

const emergentSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/emergent-discount-code#brand", name: "Emergent" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/emergent-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/emergent-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/emergent-discount-code#breadcrumb",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/emergent-discount-code#breadcrumb",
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
          name: "Emergent Coupons",
          item: "https://www.couponsbit.us/stores/emergent-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/emergent-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Emergent?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Emergent is an AI-powered development platform that helps users create full-stack applications using natural-language prompts instead of traditional coding workflows.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need coding experience to use Emergent?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Emergent is designed to be accessible to both technical and non-technical users, making software creation easier for a wider audience.",
          },
        },
        {
          "@type": "Question",
          name: "What types of projects can I build?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Users can create SaaS products, business tools, dashboards, marketplaces, AI applications, and custom web solutions.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Emergent promo codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Couponsbit regularly features the latest Emergent promo codes, discount offers, and subscription savings opportunities.",
          },
        },
        {
          "@type": "Question",
          name: "Is Emergent suitable for startups?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Many founders and startups use AI-powered development platforms to build MVPs and validate ideas more efficiently.",
          },
        },
        {
          "@type": "Question",
          name: "Is Couponsbit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Couponsbit is completely free and helps shoppers discover coupon codes, promo offers, and discounts from leading brands and software platforms.",
          },
        },
      ],
    },
  ],
};

export default function EmergentStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(emergentSchema),
        }}
      />
      <Suspense fallback={null}>
        <EmergentCouponsContent />
      </Suspense>
    </>
  );
}
