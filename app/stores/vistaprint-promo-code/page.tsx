import type { Metadata } from "next";
import VistaprintContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "VistaPrint Promo Code: 40% OFF Calendars + Free Ship | Jan 2027",
  },
  description:
    "VistaPrint Promo Code saves 40% on calendars and offers free shipping on $100+ orders. Use VistaPrint Discount Code deals with verified Jan 2027 savings.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/vistaprint-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/vistaprint-promo-code",
      "x-default": "https://www.couponsbit.us/stores/vistaprint-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/vistaprint-promo-code",
    title: "VistaPrint Promo Code: 40% OFF Calendars + Free Ship | Jan 2027",
    description:
      "VistaPrint Promo Code saves 40% on calendars and offers free shipping on $100+ orders. Use VistaPrint Discount Code deals with verified Jan 2027 savings.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1790238446/vista-logo_xyfgde.webp",
        width: 1200,
        height: 630,
        alt: "Vistaprint Promo Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "VistaPrint Promo Code: 40% OFF Calendars + Free Ship | Jan 2027",
    description:
      "VistaPrint Promo Code saves 40% on calendars and offers free shipping on $100+ orders. Use VistaPrint Discount Code deals with verified Jan 2027 savings.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1790238446/vista-logo_xyfgde.webp"],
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

const vistaprintSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/vistaprint-promo-code#brand", name: "Vistaprint", url: "https://www.vistaprint.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/vistaprint-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/vistaprint-promo-code",
      name: "VistaPrint Promo Code: 40% OFF Calendars + Free Ship | Jan 2027",
      description:
        "VistaPrint Promo Code saves 40% on calendars and offers free shipping on $100+ orders. Use VistaPrint Discount Code deals with verified Jan 2027 savings.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/vistaprint-promo-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/vistaprint-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Vistaprint Coupons", item: "https://www.couponsbit.us/stores/vistaprint-promo-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/vistaprint-promo-code#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does VistaPrint offer promo codes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. VistaPrint regularly offers promotional codes and other discounts. Its official offers page currently lists multiple codes and category-specific promotions, with individual terms and expiration dates."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use a VistaPrint promo code on any product?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not necessarily. Promo codes can have product, category, customer, order-value, or date restrictions. Always check the terms associated with the specific offer."
          }
        },
        {
          "@type": "Question",
          "name": "Does VistaPrint offer discounts on business cards?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "VistaPrint regularly features promotions on business cards and other marketing materials. Available offers can change, so check the current deals before placing an order."
          }
        },
        {
          "@type": "Question",
          "name": "Can I get custom promotional products from VistaPrint?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. VistaPrint offers customizable promotional merchandise including drinkware, writing products, bags, clothing, technology products, hats, and other branded items."
          }
        },
        {
          "@type": "Question",
          "name": "Does VistaPrint offer custom apparel?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can customize products such as T-shirts, hoodies, hats, jackets, and bags, including selected products from well-known apparel brands."
          }
        },
        {
          "@type": "Question",
          "name": "Does VistaPrint offer design services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. VistaPrint offers professional design services across areas such as business cards, packaging, marketing materials, signage, clothing, stationery, and other projects."
          }
        },
        {
          "@type": "Question",
          "name": "Can I order personalized invitations from VistaPrint?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. VistaPrint offers invitations, announcements, save-the-date cards, RSVP cards, wedding stationery, and other personalized event products."
          }
        },
        {
          "@type": "Question",
          "name": "Does VistaPrint have offers for new customers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "VistaPrint currently advertises a first-purchase promotion on its offers page. Because eligibility and expiration dates can change, check the current offer before ordering."
          }
        }
      ]
    },
  ],
};

export default function VistaprintPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(vistaprintSchema) }} />
      <VistaprintContent />
    </>
  );
}
