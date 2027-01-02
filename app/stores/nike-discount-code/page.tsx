import type { Metadata } from "next";
import { Suspense } from "react";
import NikeCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Nike Promo Code: Save 60% Off on Leggings | Jan 2027",
  },
  description:
    "Grab a Nike Promo Code with 60% off Nike One Women’s High-Rise Leggings and 29% off Sportswear Women’s Track Shorts. Verified deals for Jan 2027.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/nike-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/nike-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/nike-discount-code",
      "x-default": "https://www.couponsbit.us/stores/nike-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/nike-discount-code",
    title: "Nike Promo Code: Save 60% Off on Leggings | Jan 2027",
    description:
      "Grab a Nike Promo Code with 60% off Nike One Women’s High-Rise Leggings and 29% off Sportswear Women’s Track Shorts. Verified deals for Jan 2027.",
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1787050069/nike-logo_loaadj.webp",
        width: 1200,
        height: 630,
        alt: "Nike Discount Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nike Promo Code: Save 60% Off on Leggings | Jan 2027",
    description:
      "Grab a Nike Promo Code with 60% off Nike One Women’s High-Rise Leggings and 29% off Sportswear Women’s Track Shorts. Verified deals for Jan 2027.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1787050069/nike-logo_loaadj.webp"],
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

const nikeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/nike-discount-code#brand", name: "Nike", url: "https://www.nike.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/nike-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/nike-discount-code",
      name: "Nike Promo Code: Save 60% Off on Leggings | Jan 2027",
      description:
        "Grab a Nike Promo Code with 60% off Nike One Women’s High-Rise Leggings and 29% off Sportswear Women’s Track Shorts. Verified deals for Jan 2027.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/nike-discount-code#breadcrumb" },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/nike-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Nike Coupons", item: "https://www.couponsbit.us/stores/nike-discount-code" },
      ],
    },

    {
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/nike-discount-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Nike offer discount codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nike occasionally provides promotional codes for eligible products and customers. Nike also offers member-only promotions and other discounts."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I find a Nike promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can check CouponsBit for available Nike offers and promo codes. Nike also recommends becoming a Nike Member to receive updates about exclusive promotions."
      }
    },
    {
      "@type": "Question",
      "name": "Does Nike have a student discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Eligible U.S. high school, college, and university students can receive 10% off most items on Nike.com and in the Nike App after verification."
      }
    },
    {
      "@type": "Question",
      "name": "Does Nike offer a military discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nike lists a 10% military discount among its official savings options in the U.S."
      }
    },
    {
      "@type": "Question",
      "name": "Can teachers get a Nike discount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nike lists a 10% discount for eligible educators on most items on Nike.com and in the Nike App."
      }
    },
    {
      "@type": "Question",
      "name": "Does Nike offer a discount for first responders?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Eligible first responders and medical professionals can receive 10% off most items through Nike's discount program."
      }
    },
    {
      "@type": "Question",
      "name": "How do I apply a Nike discount code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Add your eligible products to your bag, select the promo code option, enter your code, and click Apply. Nike says the discount will appear if the code is valid and the products qualify."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use more than one Nike promo code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nike's promo terms determine whether codes can be combined. Some promotional codes cannot be combined with other offers, so check the specific terms before checkout."
      }
    },
    {
      "@type": "Question",
      "name": "Does Nike have a sale section?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nike has dedicated sale categories covering shoes, clothing, best sellers, and other products."
      }
    },
    {
      "@type": "Question",
      "name": "Is CouponsBit free to use?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CouponsBit is free to use. You can browse Nike discounts, promo codes, and other savings opportunities without paying a fee."
      }
    }
  ]
},
  ],
};

export default function NikeStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(nikeSchema) }} />
      <Suspense fallback={null}>
        <NikeCouponsContent />
      </Suspense>
    </>
  );
}
