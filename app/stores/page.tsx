import type { Metadata } from "next";
import StoresPageContent from "./_components/StoresPageContent";
import { allStores } from "@/lib/stores-data";

const URL = "https://www.couponsbit.us/stores";
// Primary: promo code | Secondary: discount code
const TITLE = "Promo Codes & Discount Codes for All Stores | Couponsbit";
const DESCRIPTION = `Browse promo codes and discount codes for ${allStores.length} online stores. Find deals across fashion, travel, electronics, software and more.`;
const OG_IMAGE = "https://www.couponsbit.us/og-image.png";

// TODO: ek store ka id print kar ke check kar ki slug poora hai ya nahi
// (sitemap me URL aise hain: /stores/helium10-discount-code)
const storeUrl = (id: string) => `https://www.couponsbit.us/stores/${id}`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,

  alternates: {
    canonical: URL,
  },

  openGraph: {
    type: "website",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Promo codes and discount codes for all stores – Couponsbit",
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

// WebSite aur Organization layout.tsx me hain (areaServed: United States bhi wahin hai)
const storesPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      mainEntity: { "@id": `${URL}#storelist` },
    },
    {
      "@type": "ItemList",
      "@id": `${URL}#storelist`,
      name: "All Stores – Promo Codes & Discount Codes",
      numberOfItems: allStores.length,
      itemListOrder: "https://schema.org/ItemListUnordered",
      itemListElement: allStores.map((store, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${store.name} Promo Codes`,
        url: storeUrl(store.id),
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "All Stores", item: URL },
      ],
    },
  ],
};

export default function StoresPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(storesPageSchema).replace(/</g, "\\u003c"),
        }}
      />
      <StoresPageContent />
    </>
  );
}