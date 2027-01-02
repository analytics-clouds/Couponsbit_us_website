import type { Metadata } from "next";
import { Suspense } from "react";
import JcpenneyCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "JCPenney Promo Code: Up to 70% Off Jewelry | Jan 2027",
  },
  description:
    "Use a JCPenney Promo Code to get up to 70% off fine jewelry and up to $500 off the Back-to-School Sale. Verified JCPenney Discount Code deals for Jan 2027.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/jcpenney-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/jcpenney-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/jcpenney-discount-code",
      "x-default": "https://www.couponsbit.us/stores/jcpenney-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/jcpenney-discount-code",
    title: "JCPenney Promo Code: Up to 70% Off Jewelry | Jan 2027",
    description:
      "Use a JCPenney Promo Code to get up to 70% off fine jewelry and up to $500 off the Back-to-School Sale. Verified JCPenney Discount Code deals for Jan 2027.",
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1787639269/jcpenny-logo_kra7ur.webp",
        width: 1200,
        height: 630,
        alt: "JCPenney Discount Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "JCPenney Promo Code: Up to 70% Off Jewelry | Jan 2027",
    description:
      "Use a JCPenney Promo Code to get up to 70% off fine jewelry and up to $500 off the Back-to-School Sale. Verified JCPenney Discount Code deals for Jan 2027.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1787639269/jcpenny-logo_kra7ur.webp"],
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


const jcpenneySchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/jcpenney-discount-code#brand", name: "JCPenney", url: "https://www.jcpenney.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/jcpenney-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/jcpenney-discount-code",
      name: "JCPenney Promo Code: Up to 70% Off Jewelry | Jan 2027",
      description:
        "Use a JCPenney Promo Code to get up to 70% off fine jewelry and up to $500 off the Back-to-School Sale. Verified JCPenney Discount Code deals for Jan 2027.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/jcpenney-discount-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/jcpenney-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "JCPenney Coupons", item: "https://www.couponsbit.us/stores/jcpenney-discount-code" },
      ],
    },

    {
  "@type": "FAQPage",
  "@id": "https://www.couponsbit.us/stores/jcpenney-discount-code#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is JCPenney?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "JCPenney is a department store retailer offering apparel for women, men and kids, along with home goods and salon services."
      }
    },
    {
      "@type": "Question",
      "name": "Does JCPenney offer coupon codes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. JCPenney regularly runs coupon codes and promotional campaigns across different categories, including apparel deals and new arrival picks."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I find a JCPenney coupon code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can check Couponsbit for current JCPenney coupon codes, promo codes, discount offers, vouchers, and other available deals before shopping."
      }
    },
    {
      "@type": "Question",
      "name": "How do I use a JCPenney coupon code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Add eligible products to your shopping bag, proceed to checkout, enter the applicable coupon code in the promotional field, and apply it. Check that the discount has been reflected before completing your order."
      }
    },
    {
      "@type": "Question",
      "name": "Why isn't my JCPenney coupon code working?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The coupon may have expired or may not apply to the products in your cart. Other restrictions can include minimum purchase requirements, excluded brands, sale merchandise, or category limitations."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use a JCPenney coupon code on clearance items?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "This depends on the individual offer. Some coupons may exclude clearance merchandise, while others may apply to selected markdowns. Always check the terms before purchasing."
      }
    },
    {
      "@type": "Question",
      "name": "Does JCPenney have clearance sales?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. JCPenney regularly marks down selected merchandise through clearance and seasonal markdowns. Availability can change as products sell out."
      }
    },
    {
      "@type": "Question",
      "name": "When does JCPenney have its biggest sales?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Major US shopping events such as Black Friday and Cyber Monday are important promotional periods. Memorial Day, Labor Day, back-to-school season, holiday shopping, and end-of-season sales can also bring significant offers."
      }
    },
    {
      "@type": "Question",
      "name": "Does JCPenney sell women's clothing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. JCPenney offers women's dresses, tops, jeans, pants, activewear, outerwear, sleepwear, swimwear, and other fashion categories."
      }
    },
    {
      "@type": "Question",
      "name": "Does JCPenney sell men's clothing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Men's merchandise includes casual clothing, jeans, shirts, sweaters, suits, formalwear, outerwear, underwear, footwear, and accessories."
      }
    },
    {
      "@type": "Question",
      "name": "Does JCPenney sell children's clothing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. JCPenney carries clothing and related products for babies, toddlers, kids, and teens."
      }
    },
    {
      "@type": "Question",
      "name": "Can I shop for home products at JCPenney?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. JCPenney's home selection includes bedding, bath products, furniture, kitchen and dining items, décor, storage, and other household essentials alongside its apparel collections."
      }
    },
    {
      "@type": "Question",
      "name": "Does JCPenney sell beauty products?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Customers can shop for beauty products including makeup, skincare, haircare, fragrances, personal care items, and beauty tools, depending on the current assortment."
      }
    },
    {
      "@type": "Question",
      "name": "Does JCPenney have salon services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. JCPenney offers salon and beauty services at participating store locations."
      }
    },
    {
      "@type": "Question",
      "name": "Is Couponsbit free to use?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Couponsbit is completely free and helps users discover verified discounts, coupon codes, and promotional offers."
      }
    },
    {
      "@type": "Question",
      "name": "How can I save more at JCPenney?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Start by checking Couponsbit for a current JCPenney coupon code, then compare it with sale prices, clearance offers, seasonal promotions, and eligible rewards benefits. Review the terms to determine which option offers the best value for your purchase."
      }
    }
  ]
},
  ],
};

export default function JcpenneyStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jcpenneySchema) }} />
      <Suspense fallback={null}><JcpenneyCouponsContent /></Suspense>
    </>
  );
}
