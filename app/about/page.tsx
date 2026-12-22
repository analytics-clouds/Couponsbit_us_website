import type { Metadata } from "next";
import AboutUsContent from "./_components/AboutUsContent";

const PAGE_URL = "https://www.couponsbit.us/about";
// Primary: promo code | Secondary: discount code
const TITLE = "About Couponsbit | Promo Codes & Discount Codes for US Shoppers";
const DESCRIPTION =
  "Couponsbit is a coupon and deals website for US shoppers. Learn how we list promo codes and discount codes, and how we earn commissions.";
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
        alt: "About Couponsbit – promo codes and discount codes for US shoppers",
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

// WebSite aur Organization (areaServed: United States, sameAs) layout.tsx me hain
const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${PAGE_URL}#aboutpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      about: { "@id": "https://www.couponsbit.us/#organization" },
      mainEntity: { "@id": "https://www.couponsbit.us/#organization" },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "About Us", item: PAGE_URL },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutSchema).replace(/</g, "\\u003c"),
        }}
      />
      <AboutUsContent />
    </>
  );
}