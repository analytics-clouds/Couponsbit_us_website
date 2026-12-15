import type { Metadata } from "next";
import ArticleInteractive from "./_components/ArticleInteractive";

export const metadata: Metadata = {
  title: "Christmas 2026 Deals: Best Holiday Offers & Promo Code",
  description:
    "Explore Christmas 2026 deals from Fytoo, Factor, OutIn, ANTA and Jackery. Find holiday discounts, promo codes and limited-time offers.",

  alternates: {
    canonical: "https://www.couponsbit.us/blog/best-christmas-offers-2026",
    languages: {
      "en-US": "https://www.couponsbit.us/blog/best-christmas-offers-2026",
      "x-default": "https://www.couponsbit.us/blog/best-christmas-offers-2026",
    },
  },

  keywords: [
    "Christmas 2026 deals",
    "Christmas offers 2026",
    "holiday deals",
    "Christmas promo codes",
    "holiday discounts",
    "Fytoo Christmas sale",
    "Factor Christmas offer",
    "ANTA Christmas deals",
    "Jackery Christmas sale",
  ],

  openGraph: {
    type: "article",
    url: "https://www.couponsbit.us/blog/best-christmas-offers-2026",
    title: "Christmas 2026 Deals: Best Holiday Offers & Promo Code",
    description:
      "Explore Christmas 2026 deals from Fytoo, Factor, OutIn, ANTA and Jackery. Find holiday discounts, promo codes and limited-time offers.",
    siteName: "Couponsbit",
    locale: "en_US",
    publishedTime: "2026-12-15T00:00:00.000Z",
    authors: ["Couponsbit"],
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797330379/CouponsBit_Christmas_Deals_Banner.webp",
        width: 1200,
        height: 630,
        alt: "Christmas 2026 Deals: Best Holiday Offers and Promo Codes from Top Brands",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Christmas 2026 Deals: Best Holiday Offers & Promo Code",
    description:
      "Explore Christmas 2026 deals from Fytoo, Factor, OutIn, ANTA and Jackery. Find holiday discounts, promo codes and limited-time offers.",
    images: [
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1797330379/CouponsBit_Christmas_Deals_Banner.webp",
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
      "@id": "https://www.couponsbit.us/blog/best-christmas-offers-2026#article",
      headline: "Christmas 2026 Deals: Best Holiday Offers and Promo Codes from Top Brands",
      description:
        "Explore Christmas 2026 deals from Fytoo, Factor, OutIn, ANTA and Jackery. Find holiday discounts, promo codes and limited-time offers.",
      url: "https://www.couponsbit.us/blog/best-christmas-offers-2026",
      inLanguage: "en-US",
      datePublished: "2026-12-15T00:00:00.000Z",
      dateModified: "2026-12-15T00:00:00.000Z",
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
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797330379/CouponsBit_Christmas_Deals_Banner.webp",
        width: 1200,
        height: 630,
      },
      mainEntityOfPage: "https://www.couponsbit.us/blog/best-christmas-offers-2026",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/blog/best-christmas-offers-2026#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.couponsbit.us/blog" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Christmas 2026 Deals",
          item: "https://www.couponsbit.us/blog/best-christmas-offers-2026",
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

export default function BestChristmasOffers2026Page() {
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
