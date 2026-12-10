import type { Metadata } from "next";
import { Suspense } from "react";
import OutlnCouponsContent from "./_components/StoreCouponsContent";
import { OUTLN_COUPONS } from "./_components/offers";

const TITLE = "OutIn Promo Code: 29% Off Christmas Gift Sets | Dec 2026";
const DESCRIPTION =
  "Celebrate Christmas with OutIn Promo Code savings of 29% on gift sets and 20% on coffee machines. Grab verified OutIn Discount Code deals in Dec 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/outln-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/outln-promo-code",
      "en-CA": "https://www.couponsbit.us/stores/outln-promo-code",
      "en-PT": "https://www.couponsbit.us/stores/outln-promo-code",
      "en-PR": "https://www.couponsbit.us/stores/outln-promo-code",
      "x-default": "https://www.couponsbit.us/stores/outln-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/outln-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796889554/outln-logo.webp",
        width: 1200,
        height: 630,
        alt: "Outln Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796889554/outln-logo.webp"],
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

  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

const outlnOffers = OUTLN_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Outln ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/outln-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: { "@type": "Organization", name: "Outln", url: "https://www.outln.com/" },
}));

const outlnSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/outln-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/outln-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-10",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/outln-promo-code#breadcrumb",
      },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/outln-promo-code#brand",
      name: "Outln",
      url: "https://www.outln.com/",
    },

    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/outln-promo-code#offerlist",
      name: "Outln Promo Codes & Discount Offers",
      description:
        "Use verified Outln deals to save up to 30% off sitewide, get free shipping on selected orders, and explore seasonal fashion discounts. Updated December 2026.",
      url: "https://www.couponsbit.us/stores/outln-promo-code",
      numberOfItems: OUTLN_COUPONS.length,
      itemListElement: outlnOffers.map((offer, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: offer,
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
        url: "https://www.couponsbit.us/logo.png",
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
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/outln-promo-code#breadcrumb",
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
          name: "Outln Promo Code",
          item: "https://www.couponsbit.us/stores/outln-promo-code",
        },
      ],
    },

    {
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/outln-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Outln?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Outln is a fashion and apparel brand offering clothing, accessories, and lifestyle products for everyday shoppers."
      }
    },
    {
      "@type": "Question",
      "name": "Does Outln offer discount codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Outln offers various promotional deals and seasonal discounts. Check CouponsBit for the latest available Outln offers before placing your order."
      }
    },
    {
      "@type": "Question",
      "name": "How much can I save at Outln?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can save up to 30% sitewide, up to 25% on new arrivals, and up to 50% on clearance items depending on the available offers."
      }
    },
    {
      "@type": "Question",
      "name": "Does Outln offer free shipping?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Outln offers free shipping on selected qualifying orders. Check the offer terms on the Outln website for eligibility details."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I find the latest Outln promo codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Visit the Outln store page on CouponsBit to discover the latest promo codes, discount deals, and seasonal offers before checkout."
      }
    },
    {
      "@type": "Question",
      "name": "Is Couponsbit free to use?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. Couponsbit is completely free and helps shoppers discover discounts, promo codes, and special offers from popular brands."
      }
    },
    {
      "@type": "Question",
      "name": "Does OutIn offer promo codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "OutIn may offer promotional discounts, seasonal sales, and special product deals throughout the year. Check CouponsBit for currently available promo codes and offers."
      }
    },
    {
      "@type": "Question",
      "name": "What is the current OutIn sale?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The featured promotion on this page is OutIn's Last Big Coffee Sale of 2026, offering 20% off coffee machines, 15% off accessories, and up to 15% off exclusive gift sets. Sale details may change, so check the latest listing before ordering."
      }
    },
    {
      "@type": "Question",
      "name": "Can I get a discount on OutIn espresso machines?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "OutIn periodically features discounts on its portable espresso machines. Check the current sale section on CouponsBit to see which models and offers are available."
      }
    },
    {
      "@type": "Question",
      "name": "Does OutIn sell products other than espresso machines?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Its product range also includes coffee grinders, coffee scales, milk frothers, brewing accessories, drinkware, protective cases, and gift sets."
      }
    },
    {
      "@type": "Question",
      "name": "Does OutIn offer gift sets?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. OutIn offers different coffee gift sets featuring selected machines and accessories. The available collections and discounts may vary by season."
      }
    },
    {
      "@type": "Question",
      "name": "How do I apply an OutIn promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Choose your products, proceed to checkout, and enter your eligible promo code in the designated field. Confirm that the discount appears in your order summary before completing your purchase."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I find the latest OutIn coupon offers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can visit CouponsBit to check the latest OutIn promo codes, seasonal sales, and available discounts. Review the offer details to confirm eligibility before checkout."
      }
    }
  ]
},

  ],
};

export default function OutlnStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(outlnSchema),
        }}
      />
      <Suspense fallback={null}>
        <OutlnCouponsContent />
      </Suspense>
    </>
  );
}
