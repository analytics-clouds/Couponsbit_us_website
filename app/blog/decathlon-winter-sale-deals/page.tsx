import type { Metadata } from "next";
import ArticleInteractive from "./_components/ArticleInteractive";

export const metadata: Metadata = {
  title: "Decathlon Winter Sale 2026: Up to 40% OFF on Gear",
  description:
    "Shop Decathlon Winter Sale deals and save up to 40% on selected outdoor gear, winter jackets, running shoes, cycling equipment and more. Find the latest Decathlon promo codes on CouponsBit.",

  alternates: {
    canonical: "https://www.couponsbit.us/blog/decathlon-winter-sale-deals",
    languages: {
      "en-US": "https://www.couponsbit.us/blog/decathlon-winter-sale-deals",
      "x-default": "https://www.couponsbit.us/blog/decathlon-winter-sale-deals",
    },
  },

  keywords: [
    "Decathlon Winter Sale",
    "Decathlon promo code",
    "Decathlon discount code",
    "Decathlon Holiday Sale 2026",
    "outdoor gear deals",
    "winter jackets sale",
    "running shoes discount",
    "cycling equipment deals",
    "Decathlon coupon codes",
  ],

  openGraph: {
    type: "article",
    url: "https://www.couponsbit.us/blog/decathlon-winter-sale-deals",
    title: "Decathlon Winter Sale 2026: Up to 40% OFF on Outdoor Gear & More",
    description:
      "Shop Decathlon Winter Sale deals and save up to 40% on selected outdoor gear, winter jackets, running shoes, cycling equipment and more. Find the latest Decathlon promo codes on CouponsBit.",
    siteName: "Couponsbit",
    locale: "en_US",
    publishedTime: "2026-12-17T00:00:00.000Z",
    authors: ["Couponsbit"],
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797505607/decathlon-winter-sale-deals.webp",
        width: 1200,
        height: 630,
        alt: "Decathlon Winter Sale 2026: Up to 40% OFF on Outdoor Gear and More",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Decathlon Winter Sale 2026: Up to 40% OFF on Gear",
    description:
      "Shop Decathlon Winter Sale deals and save up to 40% on selected outdoor gear, winter jackets, running shoes, cycling equipment and more.",
    images: [
      "https://res.cloudinary.com/zzlsqavg/image/upload/v1797505607/decathlon-winter-sale-deals.webp",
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
      "@id": "https://www.couponsbit.us/blog/decathlon-winter-sale-deals#article",
      headline: "Decathlon Winter Sale 2026: Up to 40% OFF on Outdoor Gear & More",
      description:
        "Shop Decathlon Winter Sale deals and save up to 40% on selected outdoor gear, winter jackets, running shoes, cycling equipment and more. Find the latest Decathlon promo codes on CouponsBit.",
      url: "https://www.couponsbit.us/blog/decathlon-winter-sale-deals",
      inLanguage: "en-US",
      datePublished: "2026-12-17T00:00:00.000Z",
      dateModified: "2026-12-17T00:00:00.000Z",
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
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797505607/decathlon-winter-sale-deals.webp",
        width: 1200,
        height: 630,
      },
      mainEntityOfPage: "https://www.couponsbit.us/blog/decathlon-winter-sale-deals",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/blog/decathlon-winter-sale-deals#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.couponsbit.us/blog" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Decathlon Winter Sale 2026",
          item: "https://www.couponsbit.us/blog/decathlon-winter-sale-deals",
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

export default function DecathlonWinterSaleDealsPage() {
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
