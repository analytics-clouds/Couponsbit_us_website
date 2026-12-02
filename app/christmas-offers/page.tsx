import type { Metadata } from "next";
import { Suspense } from "react";
import ChristmasOffersContent from "./_components/ChristmasOffersContent";
import { CHRISTMAS_OFFERS } from "./_components/offers";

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
          name: "When do Christmas sales 2026 start?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Christmas sales begin in late November right after Cyber Monday and peak through mid-December (Green Monday and Super Saturday). Final shipping deadlines typically fall between December 18 and December 21 for guaranteed Christmas Eve arrival.",
          },
        },
        {
          "@type": "Question",
          name: "Where is the best place to find Christmas gift deals online?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Top retailers like Amazon, Walmart, Target, Best Buy, and Macy's offer the widest holiday discounts across electronics, toys, apparel, and home decor. Checking verified coupon codes on Couponsbit ensures you don't miss out on stackable promo codes.",
          },
        },
        {
          "@type": "Question",
          name: "How can I get free shipping on holiday orders?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Many retailers offer free holiday shipping with low cart minimums (such as Amazon Prime, Walmart+ orders, or Target orders over $35). Look for special holiday free-shipping promo codes and order before carrier cut-off dates.",
          },
        },
        {
          "@type": "Question",
          name: "Are Christmas clearance sales better after December 25?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! Starting December 26 (Boxing Day), retailers heavily discount remaining seasonal inventory, gift sets, winter clothing, and holiday decorations at up to 70% to 90% off to clear shelf space for the new year.",
          },
        },
        {
          "@type": "Question",
          name: "Can I combine Christmas coupon codes with store sales?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "In many cases, yes. While some doorbuster electronics may restrict additional coupons, most apparel, home decor, beauty, and gift retailers allow you to stack sitewide promo codes with existing holiday markdowns.",
          },
        },
        {
          "@type": "Question",
          name: "What are the best days to shop during the Christmas season?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Key shopping dates include Cyber Week (late November), Green Monday (second Monday of December), Free Shipping Day (mid-December), and Super Saturday (the last Saturday before Christmas Eve).",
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
      <Suspense fallback={null}>
        <ChristmasOffersContent />
      </Suspense>
    </>
  );
}
