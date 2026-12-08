import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { EASTER_OFFERS } from "./_components/offers";

const EasterOffersContent = dynamic(
  () => import("./_components/EasterOffersContent"),
  { ssr: false }
);

const TITLE = "Easter Deals & Offers 2027 – Best Spring & Gift Promo Codes | Couponsbit";
const DESCRIPTION =
  "Celebrate Easter 2027 with verified deals, promo codes, and discounts on Easter baskets, chocolates, spring apparel, toys, and home décor. Save up to 84% today.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/easter-offers",
    languages: {
      "en-US": "https://www.couponsbit.us/easter-offers",
      "x-default": "https://www.couponsbit.us/easter-offers",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/easter-offers",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp",
        width: 1200,
        height: 630,
        alt: "Easter 2027 Deals & Offers – Couponsbit",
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

const easterOffersSchema = EASTER_OFFERS.map((offer) => ({
  "@type": "Offer",
  name: offer.title,
  description: offer.description,
  url: `https://www.couponsbit.us/easter-offers#${offer.id}`,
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
      "@id": "https://www.couponsbit.us/easter-offers#webpage",
      url: "https://www.couponsbit.us/easter-offers",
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
        "@id": "https://www.couponsbit.us/easter-offers#breadcrumb",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/easter-offers#offerlist",
      name: "Top Easter Offers & Spring Deals 2027",
      description: DESCRIPTION,
      url: "https://www.couponsbit.us/easter-offers",
      numberOfItems: EASTER_OFFERS.length,
      itemListElement: easterOffersSchema.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/easter-offers#breadcrumb",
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
          name: "Easter Offers",
          item: "https://www.couponsbit.us/easter-offers",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/easter-offers#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "When is Easter 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Easter Sunday will be celebrated on March 28, 2027. It is a popular occasion for family gatherings, Easter egg hunts, festive meals, and gift exchanges.",
          },
        },
        {
          "@type": "Question",
          name: "What are the best things to buy for Easter 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Popular Easter purchases include Easter baskets, chocolates, toys, decorations, children's gifts, table accessories, and festive clothing.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Easter deals in 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can explore available Easter promotions and seasonal shopping discounts on CouponsBit. Browse participating brands across fashion, beauty, home, toys, and lifestyle categories.",
          },
        },
        {
          "@type": "Question",
          name: "What are some popular spring shopping categories?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Spring shopping commonly includes lightweight clothing, footwear, skincare, gardening supplies, outdoor furniture, travel accessories, and home décor.",
          },
        },
        {
          "@type": "Question",
          name: "How can I save money on spring shopping?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Compare retailer offers, plan seasonal purchases, look for promotional discounts, and apply eligible coupon codes before completing your orders.",
          },
        },
        {
          "@type": "Question",
          name: "What are some affordable Easter gift ideas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Affordable Easter gifts include chocolates, plush toys, books, personalised mugs, small accessories, stationery, and DIY gift baskets.",
          },
        },
        {
          "@type": "Question",
          name: "Are Easter and spring deals available on CouponsBit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CouponsBit features available brand-specific offers, coupon codes, and seasonal promotions. Check individual store pages for current deals and their terms.",
          },
        },
      ],
    },
  ],
};

export default function EasterOffersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageSchema),
        }}
      />
      <EasterOffersContent />
    </>
  );
}
