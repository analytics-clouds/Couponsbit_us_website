import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { MOTHERSDAY_OFFERS } from "./_components/offers";

const MothersDayOffersContent = dynamic(
  () => import("./_components/MothersDayOffersContent"),
  { ssr: false }
);

const TITLE = "Mother's Day Deals & Offers 2027 – Best Gift Promo Codes | Couponsbit";
const DESCRIPTION =
  "Celebrate Mother's Day 2027 with verified deals, promo codes, and discounts on flowers, jewelry, beauty gift sets, fashion, and home gifts. Save up to 84% today.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/mothersday-offers",
    languages: {
      "en-US": "https://www.couponsbit.us/mothersday-offers",
      "x-default": "https://www.couponsbit.us/mothersday-offers",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/mothersday-offers",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp",
        width: 1200,
        height: 630,
        alt: "Mother's Day 2027 Deals & Offers – Couponsbit",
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

const mothersDayOffersSchema = MOTHERSDAY_OFFERS.map((offer) => ({
  "@type": "Offer",
  name: offer.title,
  description: offer.description,
  url: `https://www.couponsbit.us/mothersday-offers#${offer.id}`,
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
      "@id": "https://www.couponsbit.us/mothersday-offers#webpage",
      url: "https://www.couponsbit.us/mothersday-offers",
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
        "@id": "https://www.couponsbit.us/mothersday-offers#breadcrumb",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/mothersday-offers#offerlist",
      name: "Top Mother's Day Offers & Gift Deals 2027",
      description: DESCRIPTION,
      url: "https://www.couponsbit.us/mothersday-offers",
      numberOfItems: MOTHERSDAY_OFFERS.length,
      itemListElement: mothersDayOffersSchema.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/mothersday-offers#breadcrumb",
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
          name: "Mother's Day Offers",
          item: "https://www.couponsbit.us/mothersday-offers",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/mothersday-offers#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "When is Mother's Day 2027 in the USA?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Mother's Day in the United States will be celebrated on Sunday, May 9, 2027. It is observed on the second Sunday of May every year.",
          },
        },
        {
          "@type": "Question",
          name: "What are the best Mother's Day gifts for 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Popular gift ideas include jewellery, handbags, fragrances, skincare sets, flowers, personalised accessories, kitchen appliances, and electronics.",
          },
        },
        {
          "@type": "Question",
          name: "What are some affordable Mother's Day gift ideas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Affordable options include personalised mugs, photo frames, books, candles, skincare products, small accessories, and handmade gift baskets.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Mother's Day deals in 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can explore available Mother's Day promotions and discount codes on CouponsBit across fashion, beauty, jewellery, electronics, and home categories.",
          },
        },
        {
          "@type": "Question",
          name: "How can I save money on Mother's Day gifts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Compare prices across retailers, shop ahead of time, explore seasonal promotions, and use eligible coupon codes at checkout. CouponsBit helps you discover available brand discounts.",
          },
        },
        {
          "@type": "Question",
          name: "What can I gift my mom if she already has everything?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Consider personalised keepsakes, experience gifts, subscription services, photo albums, hobby-related products, or something that supports her favourite activities.",
          },
        },
        {
          "@type": "Question",
          name: "Are Mother's Day promo codes available on CouponsBit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CouponsBit features brand-specific promo codes and discounts when available. Visit relevant store pages to check active offers, product eligibility, and redemption conditions.",
          },
        },
      ],
    },
  ],
};

export default function MothersDayOffersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageSchema),
        }}
      />
      <MothersDayOffersContent />
    </>
  );
}
