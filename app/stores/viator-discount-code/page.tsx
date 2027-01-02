import type { Metadata } from "next";
import { Suspense } from "react";
import ViatorCouponsContent from "./_components/StoreCouponsContent";

export const metadata: Metadata = {
  title: {
    absolute: "Viator Promo Code: 15% OFF Tours + Experiences From $39 | Jan 2027",
  },
  description:
    "Save with Viator Promo Code and Viator Discount Code. Get 15% off Valley of Fire tours and explore Las Vegas experiences from $39. Verified Jan 2027 deals.",

  alternates: {
    canonical: "https://www.couponsbit.us/stores/viator-discount-code",
    languages: {
      "en-US": "https://www.couponsbit.us/stores/viator-discount-code",
      "en-GB": "https://www.couponsbit.us/stores/viator-discount-code",
      "x-default": "https://www.couponsbit.us/stores/viator-discount-code",
    },
  },

  openGraph: {
    type: "website",
    url: "https://www.couponsbit.us/stores/viator-discount-code",
    title: "Viator Promo Code: 15% OFF Tours + Experiences From $39 | Jan 2027",
    description:
      "Save with Viator Promo Code and Viator Discount Code. Get 15% off Valley of Fire tours and explore Las Vegas experiences from $39. Verified Jan 2027 deals.",
    siteName: "Couponsbit",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1788951742/viator-logo_tvu8qa.webp",
        width: 1200,
        height: 630,
        alt: "Viator Discount Code & Coupon Codes – Couponsbit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Viator Promo Code: 15% OFF Tours + Experiences From $39 | Jan 2027",
    description:
      "Save with Viator Promo Code and Viator Discount Code. Get 15% off Valley of Fire tours and explore Las Vegas experiences from $39. Verified Jan 2027 deals.",
    images: ["https://res.cloudinary.com/couponsbit/image/upload/v1788951742/viator-logo_tvu8qa.webp"],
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
  other: { 'geo.region': 'US', 'geo.country': 'US', language: 'en-US' },
};


const viatorSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.couponsbit.us/stores/viator-discount-code#brand", name: "Viator", url: "https://www.viator.com" },
    {
      "@type": "WebPage",
      "@id": "https://www.couponsbit.us/stores/viator-discount-code#webpage",
      url: "https://www.couponsbit.us/stores/viator-discount-code",
      name: "Viator Promo Code: 15% OFF Tours + Experiences From $39 | Jan 2027",
      description:
        "Save with Viator Promo Code and Viator Discount Code. Get 15% off Valley of Fire tours and explore Las Vegas experiences from $39. Verified Jan 2027 deals.",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "Couponsbit", url: "https://www.couponsbit.us" },
      dateModified: "2027-01-01",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": "https://www.couponsbit.us/stores/viator-discount-code#breadcrumb" },
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.couponsbit.us/stores/viator-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.couponsbit.us/stores" },
        { "@type": "ListItem", position: 3, name: "Viator Coupons", item: "https://www.couponsbit.us/stores/viator-discount-code" },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.couponsbit.us/stores/viator-discount-code#faq",
      mainEntity: [
        { "@type": "Question", name: "What is Viator?", acceptedAnswer: { "@type": "Answer", text: "Viator is an online marketplace for booking tours, activities and attraction tickets around the world." } },
        { "@type": "Question", name: "Does Viator offer discount codes?", acceptedAnswer: { "@type": "Answer", text: "Yes. Viator runs promotions such as new customer offers, tour discounts and last-minute experience deals." } },
        { "@type": "Question", name: "Where can I find Viator discount codes?", acceptedAnswer: { "@type": "Answer", text: "You can find the latest Viator discount codes and offers on Couponsbit." } },
        { "@type": "Question", name: "Does Viator offer free cancellation?", acceptedAnswer: { "@type": "Answer", text: "Many Viator bookings offer free cancellation; exact terms vary by tour or activity." } },
        { "@type": "Question", name: "Can I book last-minute tours on Viator?", acceptedAnswer: { "@type": "Answer", text: "Yes. Viator offers select last-minute experience deals, though availability varies by destination." } },
        { "@type": "Question", name: "Is Couponsbit free to use?", acceptedAnswer: { "@type": "Answer", text: "Yes. Couponsbit is completely free and helps users discover verified discounts, coupon codes, and promotional offers." } },
      ],
    },
  ],
};

export default function ViatorStorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(viatorSchema) }} />
      <Suspense fallback={null}>
        <ViatorCouponsContent />
      </Suspense>
    </>
  );
}
