import type { Metadata } from "next";
import SafeliteCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Safelite Promo Code: Save $100 on Auto Glass | Jan 2027",
  },
  description:
    "Safelite Promo Code and Safelite Discount Code offer $100 off replacements plus $45 repair savings. Get verified Jan 2027 deals and save now.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/safelite-promo-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/safelite-promo-code",
      "x-default": "https://www.couponsbit.us/stores/safelite-promo-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/safelite-promo-code",
    title: "Safelite Promo Code: Save $100 on Auto Glass | Jan 2027",
    description:
      "Safelite Promo Code and Safelite Discount Code offer $100 off replacements plus $45 repair savings. Get verified Jan 2027 deals and save now.",
    siteName: "Couponsbit",
    locale: "en_US",
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1789994531/safelite-logo_szoht4.webp",
        width: 1200,
        height: 630,
        alt: "Safelite Promo Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Safelite Promo Code: Save $100 on Auto Glass | Jan 2027",
    description:
      "Safelite Promo Code and Safelite Discount Code offer $100 off replacements plus $45 repair savings. Get verified Jan 2027 deals and save now.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1789994531/safelite-logo_szoht4.webp"],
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

const safeliteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/safelite-promo-code#brand", name: "Safelite", url: "https://www.safelite.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/safelite-promo-code#webpage",
      url: "https://www.couponsbit.us/stores/safelite-promo-code",
      name: "Safelite Promo Code: Save $100 on Auto Glass | Jan 2027",
      description:
        "Safelite Promo Code and Safelite Discount Code offer $100 off replacements plus $45 repair savings. Get verified Jan 2027 deals and save now.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".store-description", ".top-offers", ".faq-section"] },
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/safelite-promo-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/safelite-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Safelite Coupons", item: "https://www.couponsbit.us/stores/safelite-promo-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/safelite-promo-code#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does Safelite have promo codes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Safelite offers promotional codes for eligible auto glass services. Offers can vary by service and may have restrictions relating to insurance, commercial or fleet services, eligibility, and booking method."
          }
        },
        {
          "@type": "Question",
          "name": "Where can I find a Safelite promo code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can check CouponsBit for available Safelite offers before visiting Safelite to get a quote or schedule service."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use a Safelite promo code with insurance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the promotion. Safelite's current promotional offers commonly specify that the code is not valid on insurance claims, so check the terms of the specific offer before booking."
          }
        },
        {
          "@type": "Question",
          "name": "Does Safelite offer mobile service?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Safelite offers mobile auto glass service in most areas, allowing eligible customers to have a technician come to their home, workplace, or another convenient location."
          }
        },
        {
          "@type": "Question",
          "name": "Does Safelite repair small windshield chips?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Safelite provides windshield repair for qualifying minor chips and cracks. The company says repair may be possible for damage under six inches, with no more than three chips or cracks, provided the damage does not interfere with cameras or sensors."
          }
        },
        {
          "@type": "Question",
          "name": "Does Safelite replace side windows?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Safelite provides side-window replacement along with windshield and rear-window services."
          }
        },
        {
          "@type": "Question",
          "name": "Does Safelite replace rear windshields?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Safelite offers back-glass and rear-window replacement services."
          }
        },
        {
          "@type": "Question",
          "name": "Does Safelite offer windshield recalibration?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Safelite provides recalibration for advanced safety systems connected to the windshield. Depending on the vehicle, these systems can include lane-keeping assistance, automatic emergency braking, and forward collision warning."
          }
        },
        {
          "@type": "Question",
          "name": "Does Safelite offer discounts for military members or first responders?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Safelite currently lists discounts for military members, AAA members, AARP members, and first responders, subject to eligibility verification and offer restrictions."
          }
        },
        {
          "@type": "Question",
          "name": "How do I know whether I need windshield repair or replacement?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The appropriate service depends on the size, location, and severity of the damage, as well as whether the damaged area affects cameras or sensors. Safelite can assess the damage and determine whether repair or replacement is appropriate."
          }
        }
      ]
    },
  ],
};

export default function SafeliteStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(safeliteSchema) }} />
      <SafeliteCouponsContent />
    </>
  );
}
