import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { VALENTINESDAY_OFFERS } from "./_components/offers";

const ValentinesDayOffersContent = dynamic(
  () => import("./_components/ValentinesDayOffersContent"),
  { ssr: false }
);

const TITLE = "Valentine's Day Deals & Offers 2027 – Best Gift Promo Codes | Couponsbit";
const DESCRIPTION =
  "Celebrate Valentine's Day 2027 with verified deals, promo codes, and discounts on flowers, jewelry, chocolates, fragrances, and romantic gifts. Save up to 84% today.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/valentinesday-offers",
    languages: {
      "en-US": "https://www.couponsbit.us/valentinesday-offers",
      "x-default": "https://www.couponsbit.us/valentinesday-offers",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/valentinesday-offers",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp",
        width: 1200,
        height: 630,
        alt: "Valentine's Day 2027 Deals & Offers – Couponsbit",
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

const valentinesDayOffersSchema = VALENTINESDAY_OFFERS.map((offer) => ({
  "@type": "Offer",
  name: offer.title,
  description: offer.description,
  url: `https://www.couponsbit.us/valentinesday-offers#${offer.id}`,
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
      "@id": "https://www.couponsbit.us/valentinesday-offers#webpage",
      url: "https://www.couponsbit.us/valentinesday-offers",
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
        "@id": "https://www.couponsbit.us/valentinesday-offers#breadcrumb",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/valentinesday-offers#offerlist",
      name: "Top Valentine's Day Offers & Romantic Deals 2027",
      description: DESCRIPTION,
      url: "https://www.couponsbit.us/valentinesday-offers",
      numberOfItems: VALENTINESDAY_OFFERS.length,
      itemListElement: valentinesDayOffersSchema.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/valentinesday-offers#breadcrumb",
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
          name: "Valentine's Day Offers",
          item: "https://www.couponsbit.us/valentinesday-offers",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/valentinesday-offers#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "When is Valentine's Day 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Valentine's Day 2027 will be celebrated on Sunday, February 14, 2027.",
          },
        },
        {
          "@type": "Question",
          name: "What are the best Valentine's Day gifts for her?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Popular gift ideas include jewellery, handbags, fragrances, skincare products, makeup, personalised accessories, and romantic keepsakes.",
          },
        },
        {
          "@type": "Question",
          name: "What are the best Valentine's Day gifts for him?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Some popular options include watches, wallets, grooming kits, sneakers, fragrances, clothing, and electronics.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Valentine's Day deals in 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can explore available Valentine's Day promotions, brand discounts, and coupon codes on CouponsBit across fashion, beauty, electronics, jewellery, and other shopping categories.",
          },
        },
        {
          "@type": "Question",
          name: "How can I save money on Valentine's Day gifts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Compare products across retailers, shop early, look for seasonal promotions, and apply eligible coupon codes at checkout. CouponsBit helps you discover available brand offers.",
          },
        },
        {
          "@type": "Question",
          name: "What are some affordable Valentine's Day gift ideas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Affordable options include chocolates, books, personalised mugs, photo frames, flowers, accessories, and small self-care gifts.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use Valentine's Day promo codes on all products?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not necessarily. Promo codes may have product restrictions, minimum purchase requirements, or other conditions. Always check the terms before applying a code.",
          },
        },
      ],
    },
  ],
};

export default function ValentinesDayOffersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageSchema),
        }}
      />
      <ValentinesDayOffersContent />
    </>
  );
}
