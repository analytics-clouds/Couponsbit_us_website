import type { Metadata } from "next";
import ArticleInteractive from "./_components/ArticleInteractive";

export const metadata: Metadata = {
  title: "Christmas Gift Ideas 2026: Best Presents for Everyone",
  description:
    "Looking for the perfect Christmas gift? Explore gift ideas for parents, partners, kids, friends, and coworkers with options for every budget.",

  alternates: {
    canonical: "https://www.couponsbit.us/blog/christmas-gift-ideas-2026",
    languages: {
      "en-US": "https://www.couponsbit.us/blog/christmas-gift-ideas-2026",
      "x-default": "https://www.couponsbit.us/blog/christmas-gift-ideas-2026",
    },
  },

  keywords: [
    "Christmas gift ideas 2026",
    "Christmas presents",
    "holiday gifts",
    "gifts for parents",
    "gifts for kids",
    "gifts for coworkers",
    "Christmas shopping",
    "holiday shopping deals",
  ],

  openGraph: {
    type: "article",
    url: "https://www.couponsbit.us/blog/christmas-gift-ideas-2026",
    title: "Christmas Gift Ideas 2026: Best Presents for Everyone",
    description:
      "Looking for the perfect Christmas gift? Explore gift ideas for parents, partners, kids, friends, and coworkers with options for every budget.",
    siteName: "Couponsbit",
    locale: "en_US",
    publishedTime: "2026-12-11T00:00:00.000Z",
    authors: ["Couponsbit"],
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796986478/Christmas_2026_Gift_Ideas_for_Everyone_on_Your_List.webp",
        width: 1200,
        height: 630,
        alt: "Christmas Gift Ideas 2026: Best Presents for Everyone on Your List",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Christmas Gift Ideas 2026: Best Presents for Everyone",
    description:
      "Looking for the perfect Christmas gift? Explore gift ideas for parents, partners, kids, friends, and coworkers with options for every budget.",
    images: [
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1796986478/Christmas_2026_Gift_Ideas_for_Everyone_on_Your_List.webp",
    ],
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
      "@id": "https://www.couponsbit.us/blog/christmas-gift-ideas-2026#article",
      headline: "Christmas 2026 Gift Ideas for Everyone on Your List",
      description:
        "Looking for the perfect Christmas gift? Explore gift ideas for parents, partners, kids, friends, and coworkers with options for every budget.",
      url: "https://www.couponsbit.us/blog/christmas-gift-ideas-2026",
      inLanguage: "en-US",
      datePublished: "2026-12-11T00:00:00.000Z",
      dateModified: "2026-12-11T00:00:00.000Z",
      author: {
        "@type": "Organization",
        name: "Couponsbit",
        url: "https://www.couponsbit.us",
      },
      publisher: {
        "@id": "https://www.couponsbit.us/#organization",
      },
      image: {
        "@type": "ImageObject",
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796986478/Christmas_2026_Gift_Ideas_for_Everyone_on_Your_List.webp",
        width: 1200,
        height: 630,
      },
      mainEntityOfPage: "https://www.couponsbit.us/blog/christmas-gift-ideas-2026",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/blog/christmas-gift-ideas-2026#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.couponsbit.us/blog" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Christmas Gift Ideas 2026",
          item: "https://www.couponsbit.us/blog/christmas-gift-ideas-2026",
        },
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/#organization",
      name: "Couponsbit",
      url: "https://www.couponsbit.us",
      logo: {
        "@type": "ImageObject",
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp",
        width: 200,
        height: 60,
      },
    },
  ],
};

export default function ChristmasGiftIdeas2026Page() {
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
