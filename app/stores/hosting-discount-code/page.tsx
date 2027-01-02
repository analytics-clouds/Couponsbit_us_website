import type { Metadata } from "next";
import { Suspense } from "react";
import HostingCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Hosting Promo Code: Save up to 75% on Web Hosting | Jan 2027";
const DESCRIPTION =
  "Use the latest Hosting promo code and discount code to get 75% off Starter Web Hosting or launch your website from just $2.99/month. Verified offers for Jan 2027.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/hosting-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/hosting-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/hosting-discount-code",
      "x-default": "https://www.couponsbit.us/stores/hosting-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/hosting-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002074/Hosting_logo_c17yhb.webp",
        width: 1200,
        height: 630,
        alt: "Hosting Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002074/Hosting_logo_c17yhb.webp"],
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

  other: {
    "geo.region": "US",
    "geo.country": "US",
    language: "en-US",
  },
};

const hostingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/hosting-discount-code#brand", name: "Hosting.com", url: "https://www.hosting.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/hosting-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/hosting-discount-code",
      name: "Hosting Discount Code: 75% Off at $2.99/mo | Jan 2027",
      description:
        "Find the latest Hosting discount codes and web hosting deals for January 2027. Get up to 75% off Starter hosting at $2.99/month, 70% off Pro at $6.99/month, plus Node.js, WordPress, email and AI hosting deals.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/hosting-discount-code#breadcrumb",
      },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/hosting-discount-code#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.couponsbit.us",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Stores",
          item: "https://www.couponsbit.us/stores",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Hosting Coupons",
          item: "https://www.couponsbit.us/stores/hosting-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/hosting-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is web hosting?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Web hosting is a service that stores your website's files and makes them accessible to visitors online.",
          },
        },
        {
          "@type": "Question",
          name: "What type of hosting is best for a new website?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shared hosting is often suitable for smaller websites and beginners because it generally offers an affordable way to get started. Your requirements may change as your website grows.",
          },
        },
        {
          "@type": "Question",
          name: "Is WordPress hosting different from regular hosting?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "WordPress hosting is specifically configured or packaged for WordPress websites. Depending on the provider, it may include tools and features designed to simplify WordPress management.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find a hosting promo code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can check CouponsBit for the latest hosting promo code, hosting coupon code, hosting discount code, and voucher offers.",
          },
        },
        {
          "@type": "Question",
          name: "Are hosting promo codes available for existing customers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Some promotions are available only to new customers, while others may apply to existing users or specific products. Always review the terms of an individual offer before using it.",
          },
        },
        {
          "@type": "Question",
          name: "Should I choose monthly or annual hosting?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on your budget and how long you expect to use the service. Annual plans can sometimes offer a lower effective monthly cost, while monthly billing provides greater flexibility.",
          },
        },
        {
          "@type": "Question",
          name: "Do hosting plans include a domain name?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Some hosting packages include a domain registration or promotional domain offer, while others charge separately. Check the individual plan's inclusions before purchasing.",
          },
        },
        {
          "@type": "Question",
          name: "Is CouponsBit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. CouponsBit is free to use and helps shoppers find promo codes, coupon codes, vouchers, and discounts from various brands and services.",
          },
        },
      ],
    },
  ],
};

export default function HostingStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hostingSchema),
        }}
      />
      <Suspense fallback={null}>
        <HostingCouponsContent />
      </Suspense>
    </>
  );
}