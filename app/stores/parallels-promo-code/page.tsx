import type { Metadata } from "next";
import { Suspense } from "react";
import ParallelsCouponsContent from "./_components/StoreCouponsContent";
import { PARALLELS_COUPONS } from "./_components/offers";

const TITLE = "Parallels Promo Code: 50% Off Desktop Software | Dec 2026";
const DESCRIPTION =
  "Parallels Promo Code saves 50% on Desktop Software and extra 10% off orders. Use verified Parallels Discount Code offers with Dec 2026 deals.";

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

const parallelsOffers = PARALLELS_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Parallels ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/parallels-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "Parallels",
    url: "https://www.parallels.com",
  },
}));

const parallelsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/parallels-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/parallels-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-02",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/parallels-promo-code#breadcrumb",
      },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/parallels-promo-code#brand",
      name: "Parallels",
      url: "https://www.parallels.com",
    },

    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/parallels-promo-code#offerlist",
      name: "Parallels Promo Codes & Discount Codes",
      description:
        "Latest verified Parallels promo codes, discount codes and deals on Parallels Desktop for Mac.",
      url: "https://www.couponsbit.us/stores/parallels-promo-code",
      numberOfItems: PARALLELS_COUPONS.length,
      itemListElement: parallelsOffers.map((offer, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: offer,
      })),
    },

    {
      "@type": "WebSite",
      "@id": "https://www.couponsbit.us/#website",
      url: "https://www.couponsbit.us",
      name: "Couponsbit",
      description:
        "Couponsbit is one of the best coupon websites offering verified coupons, deals, and coupon help for top brands worldwide.",
      inLanguage: "en-US",
      publisher: {
        "@id": "https://www.couponsbit.us/#organization",
      },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/#organization",
      name: "Couponsbit",
      url: "https://www.couponsbit.us",
      logo: {
        "@type": "ImageObject",
        url: "https://www.couponsbit.us/logo.png",
        width: 200,
        height: 60,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Customer Support",
        availableLanguage: "English",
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
