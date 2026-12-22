import type { Metadata } from "next";
import CategoriesPageContent from "./_components/CategoriesPageContent";

const PAGE_URL = "https://www.couponsbit.us/categories";
// Primary: promo code | Secondary: discount code
const TITLE = "Promo Codes & Discount Codes by Category | Couponsbit";
const DESCRIPTION =
  "Browse promo codes and discount codes by category, including fashion, electronics, travel, software, gaming and more.";
const OG_IMAGE = "https://www.couponsbit.us/og-image.png";

// Slugs tere sitemap ke hisaab se hain.
// TODO: live category pages se confirm kar, aur ho sake to ise shared data file se import kar
const CATEGORIES = [
  { slug: "fashion", name: "Fashion" },
  { slug: "electronics", name: "Electronics" },
  { slug: "travel", name: "Travel" },
  { slug: "hotels", name: "Hotels" },
  { slug: "software", name: "Software" },
  { slug: "mobile", name: "Mobile" },
  { slug: "entertainment", name: "Entertainment" },
  { slug: "gaming", name: "Gaming" },
  { slug: "food", name: "Food & Dining" },
  { slug: "health", name: "Health" },
  { slug: "home", name: "Home" },
  { slug: "baby", name: "Baby" },
  { slug: "automotive", name: "Automotive" },
  { slug: "eyewear", name: "Eyewear" },
  { slug: "gift", name: "Gifts" },
];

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
        alt: "Couponsbit – promo codes and discount codes by category",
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
const categoriesSchema = {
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
      mainEntity: { "@id": `${PAGE_URL}#categorylist` },
    },
    {
      "@type": "ItemList",
      "@id": `${PAGE_URL}#categorylist`,
      name: "Promo Code & Discount Code Categories",
      numberOfItems: CATEGORIES.length,
      itemListElement: CATEGORIES.map((cat, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${cat.name} Promo Codes`,
        url: `${PAGE_URL}/${cat.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Categories", item: PAGE_URL },
      ],
    },
  ],
};

export default function CategoriesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(categoriesSchema).replace(/</g, "\\u003c"),
        }}
      />
      <CategoriesPageContent />
    </>
  );
}