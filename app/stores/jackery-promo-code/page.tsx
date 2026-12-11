import type { Metadata } from "next";
import { Suspense } from "react";
import JackeryCouponsContent from "./_components/StoreCouponsContent";
import { JACKERY_COUPONS } from "./_components/offers";

const TITLE = "Jackery Promo Code: Save $1,600 + 52% Off Power Stations | Dec 2026";
const DESCRIPTION =
  "Jackery Promo Code saves you 52% on Explorer 2000 v2 and $1,600 on HomePower 3000. Grab verified Jackery Discount Code deals in Dec 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  keywords: "Jackery promo code, Jackery discount code, Jackery coupon, Jackery deals, Jackery offer, portable power coupon",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/jackery-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/jackery-promo-code",
      "en-CA": "https://www.couponsbit.us/stores/jackery-promo-code",
      "en-PT": "https://www.couponsbit.us/stores/jackery-promo-code",
      "en-PR": "https://www.couponsbit.us/stores/jackery-promo-code",
      "x-default": "https://www.couponsbit.us/stores/jackery-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/jackery-promo-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904960/jackery-logo.webp",
        width: 1200,
        height: 630,
        alt: "Jackery Promo Code & Discount Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/zzlsqavg/image/upload/v1796904960/jackery-logo.webp"],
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

const jackeryOffers = JACKERY_COUPONS.map((coupon) => ({
  "@type": "Offer",
  name: `Jackery ${coupon.topLabel} ${coupon.mainValue} ${coupon.offText}`.trim(),
  description: coupon.description,
  url: `https://www.couponsbit.us/stores/jackery-promo-code#${coupon.id}`,
  priceCurrency: "USD",
  availability: "https://schema.org/InStock",
  seller: { "@type": "Organization", name: "Jackery", url: "https://ca.jackery.com/" },
}));

const jackerySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/jackery-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/jackery-promo-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2026-12-10",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/jackery-promo-code#breadcrumb",
      },
    },

    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/stores/jackery-promo-code#brand",
      name: "Jackery",
      url: "https://ca.jackery.com/",
    },

    {
      "@type": "ItemList",
      "@id": "https://www.couponsbit.us/stores/jackery-promo-code#offerlist",
      name: "Jackery Promo Codes & Discount Offers",
      description:
        "Use verified Jackery deals to save up to 52% off power stations, get bundle discounts on solar generators, and explore limited-time markdowns on the Explorer series. Updated December 2026.",
      url: "https://www.couponsbit.us/stores/jackery-promo-code",
      numberOfItems: JACKERY_COUPONS.length,
      itemListElement: jackeryOffers.map((offer, index) => ({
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
      "@id": "https://www.couponsbit.us/stores/jackery-promo-code#breadcrumb",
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
          name: "Jackery Promo Code",
          item: "https://www.couponsbit.us/stores/jackery-promo-code",
        },
      ],
    },

    {
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/jackery-promo-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Jackery?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jackery is a leading portable power brand offering power stations, solar generators, and solar panels for camping, outdoor adventures, and emergency home backup."
      }
    },
    {
      "@type": "Question",
      "name": "How much can I save at Jackery?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Current deals include 52% off the Explorer 2000 v2, $1,600 off the HomePower 3000, and over $2,000 off select solar generator bundles. Savings vary by product and promotion."
      }
    },
    {
      "@type": "Question",
      "name": "Does Jackery offer discount codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jackery offers various promotional deals and seasonal discounts. Check Couponsbit for the latest available Jackery offers before placing your order."
      }
    },
    {
      "@type": "Question",
      "name": "Does Jackery offer free shipping?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Jackery offers free shipping on selected qualifying orders. Check the offer terms on the Jackery website for eligibility details."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I find the latest Jackery promo codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Visit the Jackery store page on Couponsbit to discover the latest promo codes, discount deals, and seasonal offers before checkout."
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
      "name": "What products does Jackery sell?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jackery sells portable power stations (Explorer series), home backup power systems (HomePower series), solar generators, solar panels (SolarSaga series), and power accessories."
      }
    },
    {
      "@type": "Question",
      "name": "Do Jackery power stations come with a warranty?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Jackery power stations typically come with a manufacturer warranty. Check the product page on the Jackery website for specific warranty terms and duration."
      }
    },
    {
      "@type": "Question",
      "name": "Are Jackery solar panels compatible with all Jackery power stations?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most Jackery solar panels are compatible with Jackery power stations. Check the compatibility section on each product page to confirm before purchasing a bundle."
      }
    },
    {
      "@type": "Question",
      "name": "How often are Jackery deals updated on Couponsbit?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Couponsbit updates Jackery deals regularly to reflect the latest available offers. Check back frequently to find new seasonal promotions and limited-time discounts."
      }
    },
    {
      "@type": "Question",
      "name": "Does Jackery offer promo codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Jackery features promotional discounts, seasonal sales, and special offers throughout the year. You can check CouponsBit for available Jackery promo codes and deals."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I find the latest Jackery discount codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can visit CouponsBit to explore the latest Jackery coupon codes, promotional offers, and seasonal discounts. Check the listed terms to confirm which products qualify."
      }
    },
    {
      "@type": "Question",
      "name": "What products can I buy from Jackery?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jackery offers portable power stations, solar generators, SolarSaga solar panels, battery packs, and accessories. Its product range includes options for camping, RV travel, outdoor activities, and home backup."
      }
    },
    {
      "@type": "Question",
      "name": "Are Jackery solar generators suitable for home backup?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jackery offers larger-capacity solar generator and home backup systems designed to power selected household appliances and essential devices. The right system depends on your home's energy requirements, appliance wattage, and desired backup duration."
      }
    },
    {
      "@type": "Question",
      "name": "Can Jackery power stations be charged using solar panels?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Compatible Jackery power stations can be recharged using Jackery solar panels, along with other supported charging methods such as AC outlets and car charging. Check the specifications of your model for compatibility."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between a portable power station and a solar generator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A portable power station is a rechargeable battery unit that stores electricity and supplies power to compatible devices. A solar generator generally combines a portable power station with solar panels, allowing you to recharge the battery using sunlight."
      }
    },
    {
      "@type": "Question",
      "name": "Does Jackery offer accessories for its power stations?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Jackery offers accessories such as compatible battery packs, charging cables, adapters, protective cases, and solar panels. Product compatibility varies by model."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use a Jackery promo code during a sale?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "This depends on the specific promotion. Some discounts may be combined with other offers, while others may have restrictions. Review the terms of the promo code and sale before checking out."
      }
    }
  ]
},
  ],
};

export default function JackeryPromoCodePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jackerySchema),
        }}
      />
      <Suspense fallback={null}>
        <JackeryCouponsContent />
      </Suspense>
    </>
  );
}
