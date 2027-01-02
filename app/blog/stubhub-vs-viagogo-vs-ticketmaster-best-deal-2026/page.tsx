import type { Metadata } from "next";
import ArticleInteractive from "./_components/ArticleInteractive";

const SITE_URL = "https://www.couponsbit.us";
const PAGE_URL = `${SITE_URL}/blog/stubhub-vs-viagogo-vs-ticketmaster-best-deal-2026`;
const TITLE = "StubHub vs Viagogo vs Ticketmaster: Best Deal in 2026?";
const HEADLINE =
  "StubHub vs Viagogo vs Ticketmaster: Which Site Gives You the Best Deal in 2026?";
const DESCRIPTION =
  "Buying tickets in 2026? We compare StubHub, Viagogo & Ticketmaster on fees, buyer protection & deals. Find out which site saves you the most money.";
const IMAGE =
  "https://res.cloudinary.com/zzlsqavg/image/upload/v1796290800/StubHub_vs_Viagogo_vs_Ticketmaster_Deals.webp";
const PUBLISHED = "2026-12-03T00:00:00.000Z";
const MODIFIED = "2026-12-03T00:00:00.000Z";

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

export default function StubHubVsViagogoVsTicketmasterPage() {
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
