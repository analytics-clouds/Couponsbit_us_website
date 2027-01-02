import type { Metadata } from "next";
import { Suspense } from "react";
import PickYourTrailContent from "./_components/StoreCouponsContent";

const TITLE = "Pickyourtrail Promo Code: 16% Off Bali Escape | Jan 2027";
const DESCRIPTION =
  "Pickyourtrail Promo Code unlocks ₹25,000 bank savings and 16% off Bali trips. Use Pickyourtrail Discount Code offers with verified Jan 2027 deals.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/pick-your-trail-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/pick-your-trail-promo-code",
      "x-default": "https://www.couponsbit.us/stores/pick-your-trail-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/pick-your-trail-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/Pick_Your_Trail-logo.webp",
        width: 1200,
        height: 630,
        alt: "Pick Your Trail Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/Pick_Your_Trail-logo.webp"],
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

const pickYourTrailSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/pick-your-trail-promo-code#brand", name: "Pickyourtrail", url: "https://pickyourtrail.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/pick-your-trail-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/pick-your-trail-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/pick-your-trail-promo-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/pick-your-trail-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Pick Your Trail Coupons", item: "https://www.couponsbit.us/stores/pick-your-trail-promo-code" },
      ],
    },

    {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Pickyourtrail?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pickyourtrail is an online travel company that specialises in customised holiday packages and international travel planning. It helps travellers create itineraries based on their destinations, budgets, interests, and preferred travel dates."
      }
    },
    {
      "@type": "Question",
      "name": "Does Pickyourtrail offer promo codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pickyourtrail may run promotional campaigns and offer discounts on selected holiday packages. You can check CouponsBit for available Pickyourtrail promo codes and travel deals."
      }
    },
    {
      "@type": "Question",
      "name": "What destinations can I explore with Pickyourtrail?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can explore holiday packages across destinations such as the Maldives, Bali, Thailand, Singapore, Vietnam, Japan, Switzerland, France, Australia, and New Zealand. Destination availability may vary."
      }
    },
    {
      "@type": "Question",
      "name": "Can I customise a Pickyourtrail holiday package?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Pickyourtrail specialises in customised itineraries. Depending on the package, you can explore options for accommodation, activities, transfers, destinations, and trip duration."
      }
    },
    {
      "@type": "Question",
      "name": "Does Pickyourtrail offer honeymoon and family packages?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The platform features holiday options for couples, honeymooners, families, friends, solo travellers, and luxury vacationers."
      }
    },
    {
      "@type": "Question",
      "name": "Does Pickyourtrail include flights and hotels in its packages?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Package inclusions vary. Some itineraries may include accommodation, flights, transfers, and activities, while others may offer different combinations. Review the package details before booking."
      }
    },
    {
      "@type": "Question",
      "name": "Can US travellers book holidays through Pickyourtrail?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Travellers should check Pickyourtrail's booking options and payment requirements for their country of residence. International travel packages may have destination-specific terms, currency options, and booking conditions."
      }
    },
    {
      "@type": "Question",
      "name": "How can I find the latest Pickyourtrail discount codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Visit CouponsBit's Pickyourtrail coupon page to explore available promo codes, holiday discounts, and promotional offers before booking your trip."
      }
    }
  ]
},
  ],
};

export default function PickYourTrailStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pickYourTrailSchema) }}
      />
      <Suspense fallback={null}>
        <PickYourTrailContent />
      </Suspense>
    </>
  );
}
