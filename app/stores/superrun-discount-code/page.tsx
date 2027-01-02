import type { Metadata } from "next";
import { Suspense } from "react";
import SuperrunCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "Superun Promo Code: Up to 65% Off + Free Shipping | Jan 2027";
const DESCRIPTION =
  "Use a Superun Promo Code and Superun Discount Code to save up to 65% or enjoy free shipping storewide. Verified Jan 2027. Shop now.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/superrun-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/superrun-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/superrun-discount-code",
      "x-default": "https://www.couponsbit.us/stores/superrun-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/superrun-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1787037376/superrun_w6lj1n.webp",
        width: 1200,
        height: 630,
        alt: "Superrun Discount Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1787037376/superrun_w6lj1n.webp"],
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

const superrunSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/superrun-discount-code#brand", name: "Superrun" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/superrun-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/superrun-discount-code",
      name: "Superun Discount Code - Save $30 on treadmill + Save $20 | Jan 2027",
      description:
        "Find the latest Superun discount code, promo code, and treadmill deals for Jan 2027.  Save $30 on this Superun treadmill deal, Save $20 from the regular price and and $10 on the WALK Urban at $129.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/superrun-discount-code#breadcrumb" },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/superrun-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Superrun Coupons", item: "https://www.couponsbit.us/stores/superrun-discount-code" },
      ],
    },

    {
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/superrun-discount-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Superun Have Coupon Codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Current coupon listings show several Superun promotional offers, including percentage discounts, fixed-dollar discounts on selected products, sale offers, and free-shipping promotions. Availability can change, so check the current terms before purchasing."
      }
    },
    {
      "@type": "Question",
      "name": "Where Can I Find a Superun Promo Code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can check CouponsBit for available Superun promo codes, discount offers, and treadmill deals before placing your order."
      }
    },
    {
      "@type": "Question",
      "name": "Does Superun Sell Treadmills?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Superun is associated with treadmills and other home fitness equipment, including folding treadmill and walking pad products. A U.S. trademark application for the SUPERRUN mark also lists fitness equipment such as treadmills, running machines, stationary exercise bicycles, rowing machines, and related equipment. (Justia Trademarks)"
      }
    },
    {
      "@type": "Question",
      "name": "What Is a Superun Walking Pad?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A Superun walking pad is a compact indoor walking machine designed for home use. It can be useful for daily walking, light exercise, and adding movement to a home-office routine."
      }
    },
    {
      "@type": "Question",
      "name": "Does Superun Have an Under Desk Treadmill?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Superun promotional listings include under-desk treadmill offers and walking pad models designed for compact indoor use. Check the current product specifications to confirm whether a particular model is suitable for use beneath your standing desk."
      }
    },
    {
      "@type": "Question",
      "name": "Does Superun Offer Folding Treadmills?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Current listings include Superun folding treadmill products, including 2-in-1 models."
      }
    },
    {
      "@type": "Question",
      "name": "Can I Find Superun Walking Pad Deals?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Current promotional listings include discounts on selected Superun walking pad models, including BA03 and BA04 products."
      }
    },
    {
      "@type": "Question",
      "name": "Does Superun Offer Free Shipping?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Current third-party coupon listings advertise free shipping offers, but shipping conditions can change. Check the applicable terms at checkout before relying on a free-shipping promotion."
      }
    },
    {
      "@type": "Question",
      "name": "Is CouponsBit Free to Use?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CouponsBit is free to use. You can browse Superun coupon codes, discounts, and promotional offers without paying a fee."
      }
    }
  ]
},
  ],
};

export default function SuperrunStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(superrunSchema) }} />
      <Suspense fallback={null}>
        <SuperrunCouponsContent />
      </Suspense>
    </>
  );
}
