import type { Metadata } from "next";
import { Suspense } from "react";
import AmazonCouponsContent from "./_components/StoreCouponsContent";
import { AMAZON_COUPONS } from "./_components/offers";

const TITLE = "Amazon Promo Code: 70% Off COOLNUT Power Banks | Dec 2026";
const DESCRIPTION = "Use an Amazon Promo Code and Amazon Discount Code to get up to 70% off COOLNUT Power Banks and 50% off eligible products. Verified deals for Dec 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/amazon-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/amazon-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/amazon-discount-code",
      "en-IN": "https://www.couponsbit.us/stores/amazon-discount-code",
      "x-default": "https://www.couponsbit.us/stores/amazon-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/amazon-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB", "en_IN"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002074/amazon-logo_vt811s.webp",
        width: 1200,
        height: 630,
        alt: "Amazon Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002074/amazon-logo_vt811s.webp"],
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

const amazonSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/amazon-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/amazon-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      datePublished: "2026-01-01",
      dateModified: "2026-12-02",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/amazon-discount-code#breadcrumb",
      },
    },

    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/amazon-discount-code#offerlist",
      name: "Amazon Coupon Codes & Promo Codes",
      description:
        "Latest verified Amazon coupon codes, promo codes and discount codes.",
      url: "https://www.couponsbit.us/stores/amazon-discount-code",
      numberOfItems: AMAZON_COUPONS.length,
      itemListElement: AMAZON_COUPONS.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Offer",
          name: c.title,
          description: c.description,
          url: "https://www.couponsbit.us/stores/amazon-discount-code",
          seller: { "@type": "Organization", name: "Amazon", url: "https://www.amazon.com" },
        },
      })),
    },

    {
      "@type": "WebSite",
      "@id": "https://www.couponsbit.us/#website",
      url: "https://www.couponsbit.us",
      name: "Couponsbit",
      description:
        "Couponsbit is one of the best coupon websites offering verified coupons, deals, and coupon help for top brands worldwide.",
      inLanguage: "en-US",
      publisher: {
        "@id": "https://www.couponsbit.us/#organization",
      },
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
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Customer Support",
        availableLanguage: "English",
      },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/amazon-discount-code#brand",
      name: "Amazon",
      url: "https://www.amazon.com",
      sameAs: ["https://en.wikipedia.org/wiki/Amazon_(company)"],
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/amazon-discount-code#breadcrumb",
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
          name: "Amazon Coupons",
          item: "https://www.couponsbit.us/stores/amazon-discount-code",
        },
      ],
    },

    {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/amazon-discount-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Where can I find Amazon promo codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can visit CouponsBit to explore available Amazon promo codes, discount codes, and product-specific offers. Check each listing for eligible products, discount conditions, and expiry details."
      }
    },
    {
      "@type": "Question",
      "name": "Does Amazon offer discounts during Christmas?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Amazon features holiday shopping promotions and seasonal deals across categories such as electronics, toys, fashion, home, and gifts. Discounts and availability vary throughout the holiday season."
      }
    },
    {
      "@type": "Question",
      "name": "What is Amazon Prime Day?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Amazon Prime Day is an annual shopping event featuring special deals and discounts for Prime members. It covers multiple product categories, including electronics, home, fashion, beauty, and everyday essentials."
      }
    },
    {
      "@type": "Question",
      "name": "What is included with Amazon Prime shopping?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Amazon Prime combines eligible delivery benefits, exclusive shopping offers, entertainment, music, gaming, and other membership features. The exact benefits depend on the membership and location."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use Amazon promo codes on all products?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Amazon promo codes may apply only to selected products, categories, sellers, or qualifying orders. Review the promotion's terms and confirm the discount at checkout."
      }
    },
    {
      "@type": "Question",
      "name": "What is Amazon Music?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Amazon Music is a digital streaming service offering music, playlists, and podcasts. Some listening benefits are included with Prime, while additional features are available through Amazon Music Unlimited."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between Amazon Business and regular Amazon shopping?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Regular Amazon shopping is designed primarily for individual consumers, while Amazon Business provides purchasing tools and features tailored to organizations and professional buyers."
      }
    },
    {
      "@type": "Question",
      "name": "What is Amazon Associates?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Amazon Associates is Amazon's affiliate marketing program. It allows eligible website owners, publishers, and content creators to earn advertising fees by referring customers to qualifying products through affiliate links."
      }
    },
    {
      "@type": "Question",
      "name": "Does Amazon offer gift cards?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Amazon offers physical and digital gift cards in different denominations. Eligible gift card balances can be redeemed toward qualifying purchases on Amazon.com."
      }
    },
    {
      "@type": "Question",
      "name": "What is AWS cloud computing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "AWS, or Amazon Web Services, is Amazon's cloud computing platform. It provides businesses and developers with services for computing, storage, databases, networking, analytics, and more."
      }
    }
  ]
},
  ],
};

export default function AmazonStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(amazonSchema),
        }}
      />
      <Suspense fallback={null}>
        <AmazonCouponsContent />
      </Suspense>
    </>
  );
}