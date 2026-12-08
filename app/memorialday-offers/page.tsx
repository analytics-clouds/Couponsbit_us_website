import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { MEMORIALDAY_OFFERS } from "./_components/offers";

const MemorialDayOffersContent = dynamic(
  () => import("./_components/MemorialDayOffersContent"),
  { ssr: false }
);

const TITLE = "Memorial Day Deals & Offers 2027 – Best Weekend Promo Codes | Couponsbit";
const DESCRIPTION =
  "Save big during Memorial Day 2027 with verified deals and promo codes on mattresses, patio furniture, appliances, outdoor gear, and summer apparel. Save up to 84% today.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/memorialday-offers",
    languages: {
      "en-US": "https://www.couponsbit.us/memorialday-offers",
      "x-default": "https://www.couponsbit.us/memorialday-offers",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/memorialday-offers",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp",
        width: 1200,
        height: 630,
        alt: "Memorial Day 2027 Deals & Offers – Couponsbit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp"],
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
    "geo.region": "US",
    "geo.country": "US",
    language: "en-US",
  },
};

const memorialDayOffersSchema = MEMORIALDAY_OFFERS.map((offer) => ({
  "@type": "Offer",
  name: offer.title,
  description: offer.description,
  url: `https://www.couponsbit.us/memorialday-offers#${offer.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: offer.storeName,
  },
}));

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/memorialday-offers#webpage",
      url: "https://www.couponsbit.us/memorialday-offers",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: {
        "@type": "Organization",
        name: "Couponsbit",
        url: "https://www.couponsbit.us",
      },
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/memorialday-offers#breadcrumb",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/memorialday-offers#offerlist",
      name: "Top Memorial Day Offers & Weekend Deals 2027",
      description: DESCRIPTION,
      url: "https://www.couponsbit.us/memorialday-offers",
      numberOfItems: MEMORIALDAY_OFFERS.length,
      itemListElement: memorialDayOffersSchema.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/memorialday-offers#breadcrumb",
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
          name: "Deals",
          item: "https://www.couponsbit.us/deals",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Memorial Day Offers",
          item: "https://www.couponsbit.us/memorialday-offers",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/memorialday-offers#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "When is Memorial Day 2027 in the USA?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Memorial Day 2027 will be observed on Monday, May 31. It is a federal holiday in the United States and is observed on the last Monday of May.",
          },
        },
        {
          "@type": "Question",
          name: "What are the best things to buy during Memorial Day sales?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Popular Memorial Day shopping categories include furniture, mattresses, appliances, electronics, clothing, outdoor furniture, patio accessories, and summer essentials.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Memorial Day deals in 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can explore available Memorial Day sales, brand discounts, and coupon codes on CouponsBit. Browse participating retailers across home, electronics, fashion, travel, and lifestyle categories.",
          },
        },
        {
          "@type": "Question",
          name: "Are furniture and mattress sales common during Memorial Day weekend?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Furniture and mattress retailers commonly run promotional campaigns around Memorial Day weekend. You can compare available offers and check retailer-specific discounts before purchasing.",
          },
        },
        {
          "@type": "Question",
          name: "How can I save more during Memorial Day sales?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Compare prices across retailers, make a shopping list, look for seasonal promotions, and apply eligible coupon codes at checkout. Check whether discount codes can be combined with existing sale offers.",
          },
        },
        {
          "@type": "Question",
          name: "What should I buy during Memorial Day weekend for summer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Popular summer purchases include outdoor furniture, grills, swimwear, sunscreen, travel accessories, lightweight clothing, gardening supplies, and patio essentials.",
          },
        },
        {
          "@type": "Question",
          name: "Are Memorial Day promo codes available on CouponsBit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CouponsBit features brand-specific coupon codes and promotional offers when available. Visit individual store pages to find current discounts and check their terms before using them.",
          },
        },
        {
          "@type": "Question",
          name: "Is Memorial Day the same as Veterans Day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Memorial Day honors US military personnel who died while serving the country. Veterans Day honors military veterans who have served in the US Armed Forces.",
          },
        },
      ],
    },
  ],
};

export default function MemorialDayOffersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageSchema),
        }}
      />
      <MemorialDayOffersContent />
    </>
  );
}
