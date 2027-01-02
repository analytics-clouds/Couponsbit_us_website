import type { Metadata } from "next";
import ArticleInteractive from "./_components/ArticleInteractive";

const SITE_URL = "https://www.couponsbit.us";
const PAGE_URL = `${SITE_URL}/blog/holiday-shopping-calendar-2026`;
const TITLE = "Holiday Shopping Calendar 2026 | Best USA Shopping Holidays & Sales";
const HEADLINE =
  "Holiday Shopping Calendar 2026: The Best Times to Shop & Save Money in the USA";
const DESCRIPTION =
  "Discover the complete Holiday Shopping Calendar 2026 for the USA. Learn the best time to buy electronics, fashion, furniture and more while saving with coupon codes and promo codes.";
const IMAGE =
  "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_1000,c_limit/v1783578422/holiday-shopping-calendar-2026_ak4cju.webp";
const PUBLISHED = "2026-07-09T00:00:00.000Z";
const MODIFIED = "2026-07-09T00:00:00.000Z";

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

export default function HolidayShoppingCalendar2026Page() {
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
