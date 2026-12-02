import type { Metadata } from "next";
import { Suspense } from "react";
import StarbucksCouponsContent from "./_components/StoreCouponsContent";
import { STARBUCKS_COUPONS } from "./_components/offers";

const TITLE = "Starbucks Promo Code: Up to 50% Off Selected Items | Dec 2026";
const DESCRIPTION =
  "Starbucks Promo Code saves up to 50% on selected items and 20% off holiday merchandise. Grab verified Starbucks Deals with Dec 2026 offers.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/starbucks-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/starbucks-promo-code",
      "x-default": "https://www.couponsbit.us/stores/starbucks-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/starbucks-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796107716/starbucks-logo.webp",
        width: 1200,
        height: 630,
        alt: "Starbucks Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796107716/starbucks-logo.webp"],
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

const starbucksOffers = STARBUCKS_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Starbucks ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/starbucks-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: "Starbucks",
    url: "https://www.starbucks.com",
  },
}));

const starbucksSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/starbucks-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/starbucks-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-02",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/starbucks-promo-code#breadcrumb",
      },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/starbucks-promo-code#brand",
      name: "Starbucks",
      url: "https://www.starbucks.com",
    },

    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/starbucks-promo-code#offerlist",
      name: "Starbucks Promo Codes & Discount Codes",
      description:
        "Latest verified Starbucks promo codes, discount codes and Rewards deals on drinks, food, and gift cards.",
      url: "https://www.couponsbit.us/stores/starbucks-promo-code",
      numberOfItems: STARBUCKS_COUPONS.length,
      itemListElement: starbucksOffers.map((offer, index) => ({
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
      "@id": "https://www.couponsbit.us/stores/starbucks-promo-code#breadcrumb",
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
          name: "Starbucks Coupons",
          item: "https://www.couponsbit.us/stores/starbucks-promo-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/starbucks-promo-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Starbucks Have a Promo Code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Starbucks offers deals and rewards primarily through the Starbucks Rewards programme rather than traditional promo codes. Check CouponsBit for currently available Starbucks discount codes and Rewards deals.",
          },
        },
        {
          "@type": "Question",
          name: "How Do I Join Starbucks Rewards?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can join Starbucks Rewards for free by downloading the Starbucks app or registering at Starbucks.com. Once enrolled, you earn Stars on every purchase that can be redeemed for free drinks and food.",
          },
        },
        {
          "@type": "Question",
          name: "Does Starbucks Offer a Birthday Discount?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Starbucks Rewards members receive a free drink of any size during their birthday month. The birthday reward is automatically added to your account and can be redeemed at participating Starbucks locations.",
          },
        },
      ],
    },
  ],
};

export default function StarbucksStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(starbucksSchema),
        }}
      />
      <Suspense fallback={null}>
        <StarbucksCouponsContent />
      </Suspense>
    </>
  );
}
