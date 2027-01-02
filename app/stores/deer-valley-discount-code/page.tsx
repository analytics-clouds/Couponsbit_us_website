import type { Metadata } from "next";
import { Suspense } from "react";
import DeerValleyCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "DeerValley Discount Code: Up to 60% OFF | Jan 2027",
  },
  description:
    "Get the latest DeerValley Discount Code and DeerValley Promo Code for January 2027. Save up to 60% OFF on toilets, sinks, vanity mirrors, and more.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/deer-valley-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/deer-valley-discount-code",
      "x-default": "https://www.couponsbit.us/stores/deer-valley-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/deer-valley-discount-code",
    title: "DeerValley Discount Code: Up to 60% OFF | Jan 2027",
    description:
      "Get the latest DeerValley Discount Code and DeerValley Promo Code for January 2027. Save up to 60% OFF on toilets, sinks, vanity mirrors, and more.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782451456/deervalley-coupon-code_yohcn4.jpg",
        width: 1200,
        height: 630,
        alt: "Deer Valley Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "DeerValley Discount Code: Up to 60% OFF | Jan 2027",
    description:
      "Get the latest DeerValley Discount Code and DeerValley Promo Code for January 2027. Save up to 60% OFF on toilets, sinks, vanity mirrors, and more.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782451456/deervalley-coupon-code_yohcn4.jpg"],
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


const deervalleySchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/deer-valley-discount-code#brand", name: "DeerValley", url: "https://www.deervalleybath.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/deer-valley-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/deer-valley-discount-code",
      name: "DeerValley Discount Code: Up to 60% OFF | Jan 2027",
      description:
        "Get the latest DeerValley Discount Code and DeerValley Promo Code for January 2027. Save up to 60% OFF on toilets, sinks, vanity mirrors, and more.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/deer-valley-discount-code#breadcrumb",
      },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/deer-valley-discount-code#breadcrumb",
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
          name: "Deer Valley Coupons",
          item: "https://www.couponsbit.us/stores/deer-valley-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/deer-valley-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Deer Valley Bath?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Deer Valley Bath is a home improvement brand offering bathroom and kitchen fixtures, including smart toilets, vanities, sinks, bathtubs, mirrors, and accessories.",
          },
        },
        {
          "@type": "Question",
          name: "Does Deer Valley Bath sell smart toilets?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The brand offers a range of smart toilets with features such as heated seats, automatic flushing, warm air dryers, self-cleaning nozzles, and adjustable washing functions.",
          },
        },
        {
          "@type": "Question",
          name: "What products are available from Deer Valley Bath?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Customers can shop for bathroom vanities, toilets, bathroom sinks, kitchen sinks, mirrors, bathtubs, shower doors, faucets, and accessories.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find Deer Valley Bath coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can browse the latest Deer Valley Bath coupon codes, promo offers, and home improvement deals on Couponsbit.",
          },
        },
        {
          "@type": "Question",
          name: "Is Deer Valley Bath suitable for home renovation projects?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The brand offers products designed for homeowners, contractors, remodelers, and interior designers working on both new construction and renovation projects.",
          },
        },
        {
          "@type": "Question",
          name: "Is Couponsbit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Couponsbit is completely free and helps shoppers discover verified coupon codes, promo offers, and discounts from trusted brands.",
          },
        },
      ],
    },
  ],
};

export default function DeerValleyStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(deervalleySchema),
        }}
      />
      <Suspense fallback={null}>
        <DeerValleyCouponsContent />
      </Suspense>
    </>
  );
}