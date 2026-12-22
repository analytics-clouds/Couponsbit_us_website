import type { Metadata } from "next";
import DealsOfTheWeekContent from "./_components/DealsOfTheWeekContent";

const PAGE_URL = "https://www.couponsbit.us/deals-of-the-week";
// Primary: promo code | Secondary: discount code
const TITLE = "Deals of the Week – Promo Codes & Discount Codes | Couponsbit";
const DESCRIPTION =
  "Browse this week's featured online deals, promo codes and discount codes from popular US stores on Couponsbit.";
const OG_IMAGE = "https://www.couponsbit.us/og-image.png";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Couponsbit deals of the week – promo codes and discount codes",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
    site: "@couponsbit",
  },

  robots: {
    index: true,
    follow: true,
  },

  // Geo meta: Google ignore karta hai, harmless hai
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

// WebSite aur Organization layout.tsx me hain
const dealsOfTheWeekSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#collectionpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Deals of the Week", item: PAGE_URL },
      ],
    },
  ],
};

export default function DealsOfTheWeekPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dealsOfTheWeekSchema).replace(/</g, "\\u003c"),
        }}
      />
      <DealsOfTheWeekContent />
    </>
  );
}