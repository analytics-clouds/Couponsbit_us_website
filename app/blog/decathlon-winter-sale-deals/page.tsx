import type { Metadata } from "next";
import ArticleInteractive from "./_components/ArticleInteractive";

const SITE_URL = "https://www.couponsbit.us";
const PAGE_URL = `${SITE_URL}/blog/decathlon-winter-sale-deals`;
const TITLE = "Decathlon Winter Sale 2026: Up to 40% OFF on Gear";
const HEADLINE = "Decathlon Winter Sale 2026: Up to 40% OFF on Outdoor Gear & More";
const DESCRIPTION =
  "Shop Decathlon Winter Sale deals and save up to 40% on selected outdoor gear, winter jackets, running shoes, cycling equipment and more. Find the latest Decathlon promo codes on CouponsBit.";
const IMAGE =
  "https://res.cloudinary.com/zzlsqavg/image/upload/v1797505607/decathlon-winter-sale-deals.webp";
const PUBLISHED = "2026-12-17T00:00:00.000Z";
const MODIFIED = "2026-12-17T00:00:00.000Z";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    publishedTime: PUBLISHED,
    modifiedTime: MODIFIED,
    authors: ["Couponsbit"],
    images: [{ url: IMAGE, width: 1200, height: 630, alt: TITLE }],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
    site: "@couponsbit",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },

  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

// WebSite aur Organization layout.tsx me hain
const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${PAGE_URL}#article`,
      headline: HEADLINE,
      description: DESCRIPTION,
      url: PAGE_URL,
      inLanguage: "en-US",
      datePublished: PUBLISHED,
      dateModified: MODIFIED,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      image: {
        "@type": "ImageObject",
        url: IMAGE,
        width: 1200,
        height: 630,
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: HEADLINE, item: PAGE_URL },
      ],
    },
  ],
};

export default function DecathlonWinterSaleDealsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
      <ArticleInteractive />
    </>
  );
}
