import type { Metadata } from "next";
import ArticleInteractive from "./_components/ArticleInteractive";

const SLUG = "stubhub-vs-viagogo-vs-ticketmaster-best-deal-2026";
const BASE = "https://www.couponsbit.us";
const CANONICAL = `${BASE}/blog/${SLUG}`;
const IMAGE = "https://res.cloudinary.com/zzlsqavg/image/upload/v1796290800/StubHub_vs_Viagogo_vs_Ticketmaster_Deals.webp";
const TITLE = "StubHub vs Viagogo vs Ticketmaster: Best Deal in 2026?";
const DESCRIPTION = "Buying tickets in 2026? We compare StubHub, Viagogo & Ticketmaster on fees, buyer protection & deals. Find out which site saves you the most money.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,

  alternates: {
    canonical: CANONICAL,
    languages: {
      "en-US": CANONICAL,
      "x-default": CANONICAL,
    },
  },

  keywords: [
    "StubHub discount code",
    "Viagogo promo code",
    "Ticketmaster fees",
    "ticket resale comparison 2026",
    "buy tickets online 2026",
    "StubHub vs Viagogo",
    "best ticket resale site",
  ],

  openGraph: {
    type: "article",
    url: CANONICAL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    publishedTime: "2026-12-03T00:00:00.000Z",
    authors: ["Couponsbit"],
    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        alt: "StubHub vs Viagogo vs Ticketmaster: Best Deal in 2026?",
      },
    ],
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
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${CANONICAL}#article`,
      headline: "StubHub vs Viagogo vs Ticketmaster: Which Site Gives You the Best Deal in 2026?",
      description: DESCRIPTION,
      url: CANONICAL,
      inLanguage: "en-US",
      datePublished: "2026-12-03T00:00:00.000Z",
      dateModified: "2026-12-03T00:00:00.000Z",
      author: {
        "@type": "Organization",
        name: "Couponsbit",
        url: BASE,
      },
      publisher: {
        "@id": `${BASE}/#organization`,
      },
      image: {
        "@type": "ImageObject",
        url: IMAGE,
        width: 1200,
        height: 630,
      },
      mainEntityOfPage: CANONICAL,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
        {
          "@type": "ListItem",
          position: 3,
          name: "StubHub vs Viagogo vs Ticketmaster",
          item: CANONICAL,
        },
      ],
    },
    {
      "@type": "Organization",
      "@id": `${BASE}/#organization`,
      name: "Couponsbit",
      url: BASE,
      logo: {
        "@type": "ImageObject",
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp",
        width: 200,
        height: 60,
      },
    },
  ],
};

export default function StubHubVsViagogoVsTicketmasterPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <ArticleInteractive />
    </>
  );
}
