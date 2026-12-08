import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { SUPERBOWL_OFFERS } from "./_components/offers";

const SuperBowlOffersContent = dynamic(
  () => import("./_components/SuperBowlOffersContent"),
  { ssr: false }
);

const TITLE = "Super Bowl Deals & Offers 2027 – Best Game Day Promo Codes | Couponsbit";
const DESCRIPTION =
  "Score big savings for Super Bowl 2027 with verified deals and promo codes on 4K Smart TVs, soundbars, party snacks, fan gear, and streaming. Save up to 84% today.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/superbowl-offers",
    languages: {
      "en-US": "https://www.couponsbit.us/superbowl-offers",
      "x-default": "https://www.couponsbit.us/superbowl-offers",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/superbowl-offers",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp",
        width: 1200,
        height: 630,
        alt: "Super Bowl 2027 Deals & Offers – Couponsbit",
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

const superbowlOffersSchema = SUPERBOWL_OFFERS.map((offer) => ({
  "@type": "Offer",
  name: offer.title,
  description: offer.description,
  url: `https://www.couponsbit.us/superbowl-offers#${offer.id}`,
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
      "@id": "https://www.couponsbit.us/superbowl-offers#webpage",
      url: "https://www.couponsbit.us/superbowl-offers",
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
        "@id": "https://www.couponsbit.us/superbowl-offers#breadcrumb",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/superbowl-offers#offerlist",
      name: "Top Super Bowl Offers & Game Day Deals 2027",
      description: DESCRIPTION,
      url: "https://www.couponsbit.us/superbowl-offers",
      numberOfItems: SUPERBOWL_OFFERS.length,
      itemListElement: superbowlOffersSchema.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/superbowl-offers#breadcrumb",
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
          name: "Super Bowl Offers",
          item: "https://www.couponsbit.us/superbowl-offers",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/superbowl-offers#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "When is Super Bowl 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Super Bowl LXI will take place on Sunday, February 14, 2027, at SoFi Stadium in Inglewood, California.",
          },
        },
        {
          "@type": "Question",
          name: "What should I buy for a Super Bowl watch party?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Popular watch-party essentials include a television, speakers, snacks, kitchen appliances, disposable dinnerware, decorations, and comfortable seating.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Super Bowl deals in 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can explore available Super Bowl shopping deals and brand-specific discounts on CouponsBit. Check participating retailers for promotions across electronics, fashion, home, and lifestyle categories.",
          },
        },
        {
          "@type": "Question",
          name: "Are TVs discounted during Super Bowl season?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Some retailers may offer promotional pricing on televisions, soundbars, and home entertainment products around Super Bowl season. Compare available offers before purchasing.",
          },
        },
        {
          "@type": "Question",
          name: "How can I save money on Super Bowl party supplies?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Plan your shopping list, compare retailer offers, purchase essentials in advance, and apply eligible coupon codes at checkout.",
          },
        },
        {
          "@type": "Question",
          name: "Can I find sportswear and football merchandise deals on CouponsBit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CouponsBit features brand-specific deals and discount codes when available. Explore relevant sportswear and fashion store pages to find current offers.",
          },
        },
      ],
    },
  ],
};

export default function SuperBowlOffersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageSchema),
        }}
      />
      <SuperBowlOffersContent />
    </>
  );
}
