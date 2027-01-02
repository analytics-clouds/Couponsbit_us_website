import type { Metadata } from "next";
import { Suspense } from "react";
import EdibleArrangementsCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Edible Arrangements Promo Code: Save 25% + Free Shipping | Jan 2027",
  },
  description:
    "Save with an Edible Arrangements Promo Code and Edible Arrangements Discount Code. Get 25% off select orders with free shipping and $25 off bake platters. Verified Jan 2027.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/edible-arrangements-coupon-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/edible-arrangements-coupon-code",
      "en-GB": "https://www.couponsbit.us/stores/edible-arrangements-coupon-code",
      "en-SG": "https://www.couponsbit.us/stores/edible-arrangements-coupon-code",
      "x-default": "https://www.couponsbit.us/stores/edible-arrangements-coupon-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/edible-arrangements-coupon-code",
    title: "Edible Arrangements Promo Code: Save 25% + Free Shipping | Jan 2027",
    description:
      "Save with an Edible Arrangements Promo Code and Edible Arrangements Discount Code. Get 25% off select orders with free shipping and $25 off bake platters. Verified Jan 2027.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1793338496/edible_arrangements_logo_hcpsvl.webp",
        width: 1200,
        height: 630,
        alt: "Edible Arrangements Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Edible Arrangements Promo Code: Save 25% + Free Shipping | Jan 2027",
    description:
      "Save with an Edible Arrangements Promo Code and Edible Arrangements Discount Code. Get 25% off select orders with free shipping and $25 off bake platters. Verified Jan 2027.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1793338496/edible_arrangements_logo_hcpsvl.webp"],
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


const edibleArrangementsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/edible-arrangements-coupon-code#brand", name: "Edible Arrangements", url: "https://www.ediblearrangements.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/edible-arrangements-coupon-code#webpage",
      url: "https://www.couponsbit.us/stores/edible-arrangements-coupon-code",
      name: "Edible Arrangements Promo Code: Save 25% + Free Shipping | Jan 2027",
      description:
        "Save with an Edible Arrangements Promo Code and Edible Arrangements Discount Code. Get 25% off select orders with free shipping and $25 off bake platters. Verified Jan 2027.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/edible-arrangements-coupon-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/edible-arrangements-coupon-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Edible Arrangements Coupons", item: "https://www.couponsbit.us/stores/edible-arrangements-coupon-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/edible-arrangements-coupon-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Where can I find an Edible Arrangements coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Visit CouponsBit to check available Edible Arrangements coupon codes and promo codes. You can also sign up to the Edible Arrangements email list to receive exclusive offers directly.",
          },
        },
        {
          "@type": "Question",
          name: "Does Edible Arrangements offer free delivery?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Edible Arrangements offers free delivery on qualifying orders above a minimum spend. Delivery availability depends on your location and the timing of your order. Check EdibleArrangements.com for current delivery terms.",
          },
        },
        {
          "@type": "Question",
          name: "How do I use an Edible Arrangements promo code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Browse available arrangements on EdibleArrangements.com and add your selection to the cart. At checkout, enter your promo code in the discount field and confirm the saving before completing payment.",
          },
        },
        {
          "@type": "Question",
          name: "Can I order same-day delivery from Edible Arrangements?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Edible Arrangements offers same-day delivery in many areas, subject to availability and order cut-off times. Check your zip code on EdibleArrangements.com to confirm if same-day delivery is available in your location.",
          },
        },
        {
          "@type": "Question",
          name: "What occasions are Edible Arrangements gifts suited for?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Edible Arrangements gifts are popular for birthdays, anniversaries, get-well wishes, Mother's Day, Valentine's Day, holidays, and corporate gifting. The brand offers a range of arrangements to suit different occasions and budgets.",
          },
        },
      ],
    },
  ],
};

export default function EdibleArrangementsStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(edibleArrangementsSchema) }}
      />
      <Suspense fallback={null}><EdibleArrangementsCouponsContent /></Suspense>
    </>
  );
}
