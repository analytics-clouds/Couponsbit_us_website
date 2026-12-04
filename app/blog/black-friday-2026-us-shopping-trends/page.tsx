import type { Metadata } from "next";
import ArticleInteractive from "./_components/ArticleInteractive";

const SLUG = "black-friday-2026-us-shopping-trends";
const BASE = "https://www.couponsbit.us";
const CANONICAL = `${BASE}/blog/${SLUG}`;
const IMAGE = "https://res.cloudinary.com/zzlsqavg/image/upload/v1796370602/black-friday-2026-us-shopping-trends.webp";
const TITLE = "Black Friday 2026: US Shopping Trends and Insights";
const DESCRIPTION = "Explore Black Friday 2026 US sales, popular shopping categories, AI-driven retail trends and changing consumer behaviour.";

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
    "Black Friday 2026",
    "US shopping trends 2026",
    "Cyber Monday 2026",
    "online sales Black Friday",
    "AI shopping trends",
    "holiday spending 2026",
    "Cyber Week sales",
  ],

  openGraph: {
    type: "article",
    url: CANONICAL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    publishedTime: "2026-12-04T00:00:00.000Z",
    authors: ["Couponsbit"],
    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        alt: "Black Friday 2026: US Shopping Trends and Insights",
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
      headline: TITLE,
      description: DESCRIPTION,
      url: CANONICAL,
      inLanguage: "en-US",
      datePublished: "2026-12-04T00:00:00.000Z",
      dateModified: "2026-12-04T00:00:00.000Z",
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
          name: "Black Friday 2026: US Shopping Trends",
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

export default function BlackFriday2026TrendsPage() {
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
