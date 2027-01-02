import type { Metadata } from "next";
import { Suspense } from "react";
import ParallelsCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Parallels Promo Code: 50% Off Desktop Software | Jan 2027";
const DESCRIPTION =
  "Parallels Promo Code saves 50% on Desktop Software and extra 10% off orders. Use verified Parallels Discount Code offers with Jan 2027 deals.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/parallels-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/parallels-promo-code",
      "x-default": "https://www.couponsbit.us/stores/parallels-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/parallels-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/Parallels-logo.webp",
        width: 1200,
        height: 630,
        alt: "Parallels Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/Parallels-logo.webp"],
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
  other: { 'geo.region': 'US', 'geo.country': 'US', language: 'en-US' },
};

const parallelsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/parallels-promo-code#brand", name: "Parallels", url: "https://www.parallels.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/parallels-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/parallels-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/parallels-promo-code#breadcrumb",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/parallels-promo-code#breadcrumb",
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
          name: "Parallels Coupons",
          item: "https://www.couponsbit.us/stores/parallels-promo-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/parallels-promo-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Parallels Have a Promo Code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Parallels may offer promotional codes and subscription deals at different times. Check CouponsBit for currently available Parallels promo codes before purchasing Parallels Desktop.",
          },
        },
        {
          "@type": "Question",
          name: "Is Parallels Desktop Worth It?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Parallels Desktop is the leading Mac virtualization software, allowing Mac users to run Windows and other operating systems without rebooting. It is widely used by developers, designers, and professionals who need access to Windows apps on a Mac.",
          },
        },
        {
          "@type": "Question",
          name: "Does Parallels Offer a Student Discount?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Parallels offers a student and teacher discount of up to 50% on Parallels Desktop through their Education Store. Academic verification is required at checkout.",
          },
        },
      ],
    },
  ],
};

export default function ParallelsStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(parallelsSchema),
        }}
      />
      <Suspense fallback={null}>
        <ParallelsCouponsContent />
      </Suspense>
    </>
  );
}
