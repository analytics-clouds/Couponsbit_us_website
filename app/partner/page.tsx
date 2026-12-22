import type { Metadata } from "next";
import PartnerPageContent from "./_components/PartnerPageContent";

const SITE_URL = "https://www.couponsbit.us";
const PAGE_URL = `${SITE_URL}/partner`;
const TITLE = "Partner With Couponsbit | Advertise Your Brand & Promo Codes";
const DESCRIPTION =
  "Partner with Couponsbit to list your brand, promo codes and discount codes in front of US online shoppers. Get in touch to start a partnership.";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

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
        alt: "Partner with Couponsbit – advertise your brand and promo codes",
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
const partnerSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      about: { "@id": `${PAGE_URL}#service` },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Brand Partnership & Advertising on Couponsbit",
      description:
        "List your brand, promo codes and discount codes on Couponsbit to reach US online shoppers.",
      url: PAGE_URL,
      provider: { "@id": `${SITE_URL}/#organization` },
      serviceType: "Coupon Website Partnership",
      areaServed: { "@type": "Country", name: "United States" },
      audience: {
        "@type": "Audience",
        audienceType: "Brands, Retailers, E-commerce Businesses",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Partner With Us", item: PAGE_URL },
      ],
    },
  ],
};

export default function PartnerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(partnerSchema).replace(/</g, "\\u003c"),
        }}
      />
      <PartnerPageContent />
    </>
  );
}