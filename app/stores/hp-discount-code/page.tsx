import type { Metadata } from "next";
import { Suspense } from "react";
import HPCouponsContent from "./_components/StoreCouponsContent";

const TITLE = "HP Discount Code: 71% Off + $30 Off on Printers | Jan 2027";
const DESCRIPTION =
  "Save up to 71% with the latest HP discount code. Get $30 off select HP LaserJet printers, plus verified deals on laptops, desktops, and accessories this Jan 2027."
export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,

  alternates: {
    canonical: "https://www.couponsbit.us/stores/hp-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/hp-discount-code",
      "x-default": "https://www.couponsbit.us/stores/hp-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/hp-discount-code",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1782890859/hp-coupon-code_vaogna.webp",
        width: 1200,
        height: 630,
        alt: "HP Coupon Code & Promo Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1782890859/hp-coupon-code_vaogna.webp"],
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

const hpSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/hp-discount-code#brand", name: "HP", url: "https://www.hp.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/hp-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/hp-discount-code",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: {
        "@id": "https://www.couponsbit.us/#website",
      },
      breadcrumb: {
        "@id": "https://www.couponsbit.us/stores/hp-discount-code#breadcrumb",
      },
    },





    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/hp-discount-code#breadcrumb",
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
          name: "HP Coupons",
          item: "https://www.couponsbit.us/stores/hp-discount-code",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/hp-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does HP sell?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "HP offers laptops, desktop computers, gaming PCs, printers, monitors, accessories, ink cartridges, business devices, and technology solutions for both consumers and organizations.",
          },
        },
        {
          "@type": "Question",
          name: "Does HP offer gaming laptops?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. HP's OMEN and Victus product lines are designed for gamers seeking high-performance laptops and desktop computers.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I find HP coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can find the latest HP coupon codes, promo codes, and exclusive technology deals on Couponsbit.",
          },
        },
        {
          "@type": "Question",
          name: "Does HP sell products for businesses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. HP provides commercial laptops, workstations, printers, enterprise solutions, and managed services for businesses of all sizes.",
          },
        },
        {
          "@type": "Question",
          name: "Can I buy HP accessories directly?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. HP offers a wide range of official accessories, including keyboards, mice, webcams, docking stations, monitors, backpacks, chargers, and more.",
          },
        },
        {
          "@type": "Question",
          name: "Is Couponsbit free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Couponsbit is completely free and helps shoppers discover verified coupon codes, promo offers, and discounts from trusted brands worldwide.",
          },
        },
      ],
    },
  ],
};

export default function HPStorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hpSchema),
        }}
      />
      <Suspense fallback={null}>
        <HPCouponsContent />
      </Suspense>
    </>
  );
}
