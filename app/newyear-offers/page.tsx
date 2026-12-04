import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { NEWYEAR_OFFERS } from "./_components/offers";

const NewYearOffersContent = dynamic(
  () => import("./_components/NewYearOffersContent"),
  { ssr: false }
);

const TITLE = "New Year 2027 Deals & Offers – Best Promo Codes | Couponsbit";
const DESCRIPTION =
  "Start 2027 with verified New Year deals, promo codes, and massive discounts on fitness, fashion, tech, travel, and lifestyle essentials. Save more this New Year.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.couponsbit.us/newyear-offers",
    languages: {
      "en-US": "https://www.couponsbit.us/newyear-offers",
      "x-default": "https://www.couponsbit.us/newyear-offers",
    },
  },
  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/newyear-offers",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp",
        width: 1200,
        height: 630,
        alt: "New Year 2027 Deals & Offers – Couponsbit",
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

const newyearOffersSchema = NEWYEAR_OFFERS.map((offer) => ({
  "@type": "Offer",
  name: offer.title,
  description: offer.description,
  url: `https://www.couponsbit.us/newyear-offers#${offer.id}`,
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
      "@id": "https://www.couponsbit.us/newyear-offers#webpage",
      url: "https://www.couponsbit.us/newyear-offers",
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
        "@id": "https://www.couponsbit.us/newyear-offers#breadcrumb",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/newyear-offers#offerlist",
      name: "Top New Year Offers & Deals 2027",
      description: DESCRIPTION,
      url: "https://www.couponsbit.us/newyear-offers",
      numberOfItems: NEWYEAR_OFFERS.length,
      itemListElement: newyearOffersSchema.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/newyear-offers#breadcrumb",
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
          name: "New Year Offers",
          item: "https://www.couponsbit.us/newyear-offers",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/newyear-offers#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "When is New Year's Eve 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "New Year's Eve 2027 will fall on Friday, December 31, 2027. It marks the final day of 2027, with celebrations continuing into New Year's Day on January 1, 2028.",
          },
        },
        {
          "@type": "Question",
          name: "What are the best things to buy for New Year's Eve celebrations?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Popular New Year's Eve shopping choices include party outfits, footwear, jewellery, beauty products, decorations, speakers, kitchen essentials, and gifts. Your shopping list can depend on whether you're hosting a party, attending an event, or celebrating at home.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find New Year 2027 deals and discounts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can explore New Year shopping deals and brand-specific promotional offers on CouponsBit. Browse different shopping categories, check available coupon codes, and discover discounts from popular US retailers.",
          },
        },
        {
          "@type": "Question",
          name: "How can I save money on New Year's Eve shopping?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Compare prices across retailers, look for seasonal promotions, plan your purchases in advance, and apply eligible promo codes at checkout. CouponsBit helps you discover available discount codes and brand offers for different shopping needs.",
          },
        },
        {
          "@type": "Question",
          name: "What should I wear for a New Year's Eve party?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Popular New Year's Eve outfit choices include sequin dresses, party tops, stylish suits, statement footwear, and festive accessories. Choose an outfit that suits the event, venue, and your personal style.",
          },
        },
        {
          "@type": "Question",
          name: "What are some affordable New Year's Eve party ideas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can host a budget-friendly celebration at home with DIY decorations, homemade snacks, simple party games, music, and a countdown gathering with friends and family. Shopping for party essentials during promotional sales can also help manage expenses.",
          },
        },
        {
          "@type": "Question",
          name: "Are there New Year promo codes available on CouponsBit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CouponsBit features brand-specific coupon codes, promotional offers, and discount deals when available. Check individual brand pages for active offers and their applicable terms before making a purchase.",
          },
        },
        {
          "@type": "Question",
          name: "What is the difference between New Year's Eve and New Year's Day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "New Year's Eve is celebrated on December 31, marking the final evening of the year. New Year's Day falls on January 1 and marks the beginning of the new calendar year. New Year's Eve is generally associated with parties and countdown celebrations, while New Year's Day often focuses on fresh starts and resolutions.",
          },
        },
      ],
    },
  ],
};

export default function NewYearOffersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageSchema),
        }}
      />
      <NewYearOffersContent />
    </>
  );
}
