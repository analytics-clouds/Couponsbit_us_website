import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { CHRISTMAS_OFFERS } from "./_components/offers";

const ChristmasOffersContent = dynamic(
  () => import("./_components/ChristmasOffersContent"),
  { ssr: false }
);

const TITLE = "Christmas Deals & Offers 2026 – Best Holiday Promo Codes | Couponsbit";
const DESCRIPTION =
  "Celebrate Christmas 2026 with verified holiday deals, promo codes, and massive discounts on gifts, Christmas trees, tech gadgets, fashion, and toys. Save up to 84% today.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/christmas-offers",
    languages: {
      "en-US": "https://www.couponsbit.us/christmas-offers",
      "x-default": "https://www.couponsbit.us/christmas-offers",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/christmas-offers",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp",
        width: 1200,
        height: 630,
        alt: "Christmas 2026 Deals & Offers – Couponsbit",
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

const christmasOffersSchema = CHRISTMAS_OFFERS.map((offer) => ({
  "@type": "Offer",
  name: offer.title,
  description: offer.description,
  url: `https://www.couponsbit.us/christmas-offers#${offer.id}`,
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
      "@id": "https://www.couponsbit.us/christmas-offers#webpage",
      url: "https://www.couponsbit.us/christmas-offers",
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
        "@id": "https://www.couponsbit.us/christmas-offers#breadcrumb",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/christmas-offers#offerlist",
      name: "Top Christmas Offers & Holiday Deals 2026",
      description: DESCRIPTION,
      url: "https://www.couponsbit.us/christmas-offers",
      numberOfItems: CHRISTMAS_OFFERS.length,
      itemListElement: christmasOffersSchema.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/christmas-offers#breadcrumb",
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
          name: "Christmas Offers",
          item: "https://www.couponsbit.us/christmas-offers",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/christmas-offers#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "When is Christmas 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Christmas 2026 will be celebrated on Friday, December 25, 2026. It is a popular holiday for exchanging gifts, spending time with family, and enjoying festive celebrations.",
          },
        },
        {
          "@type": "Question",
          name: "What are the best Christmas gifts to buy in 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Some popular Christmas gift ideas for 2026 include electronics, fashion accessories, beauty products, fragrances, toys, home décor, and personalised gifts. The best choice depends on the recipient's interests and preferences.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find the best Christmas deals in 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can explore Christmas deals across fashion, electronics, beauty, home, and lifestyle brands on CouponsBit. Check the available brand offers, discount codes, and promotional deals to find savings on your holiday purchases.",
          },
        },
        {
          "@type": "Question",
          name: "How can I save money on Christmas shopping?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can save on Christmas shopping by comparing brand offers, planning purchases in advance, looking for seasonal promotions, and applying eligible coupon codes or discount codes at checkout. CouponsBit helps you discover available savings across popular US retailers.",
          },
        },
        {
          "@type": "Question",
          name: "What are some affordable Christmas gift ideas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Affordable Christmas gifts include personalised accessories, skincare products, books, coffee mugs, fashion accessories, small gadgets, and home décor items. You can also look for promotional offers and coupon codes to stay within your budget.",
          },
        },
        {
          "@type": "Question",
          name: "Are there Christmas promo codes available in 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, retailers may offer Christmas-specific promo codes, holiday discounts, and seasonal promotions during the 2026 shopping season. Visit CouponsBit to explore available brand coupon codes and check their validity before using them.",
          },
        },
        {
          "@type": "Question",
          name: "What should I buy during the Christmas sales in 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Christmas sales are a good opportunity to shop for winter clothing, electronics, beauty products, toys, home essentials, and gifts. Prioritise products you need, compare available offers, and use applicable discount codes to make the most of your shopping budget.",
          },
        },
        {
          "@type": "Question",
          name: "How early should I start Christmas shopping?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Starting your Christmas shopping a few weeks before December 25 gives you more time to compare products, explore deals, and arrange deliveries. Shopping early can also help you avoid last-minute stock shortages and shipping delays.",
          },
        },
      ],
    },
  ],
};

export default function ChristmasOffersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageSchema),
        }}
      />
      <ChristmasOffersContent />
    </>
  );
}
