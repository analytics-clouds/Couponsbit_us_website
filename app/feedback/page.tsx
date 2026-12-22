import type { Metadata } from "next";
import FeedbackPageContent from "./_components/FeedbackPageContent";

const PAGE_URL = "https://www.couponsbit.us/feedback";
const TITLE = "Share Your Feedback | Couponsbit";
const DESCRIPTION =
  "Tell us about your experience with Couponsbit and help us improve our promo codes and discount codes for US shoppers.";
const OG_IMAGE = "https://www.couponsbit.us/og-image.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Couponsbit",
    locale: "en_US",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Couponsbit feedback" }],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
    site: "@couponsbit",
  },

  // Is page se ranking nahi aayegi. Chahe to index: false kar de.
  robots: {
    index: true,
    follow: true,
  },

  // Geo meta: Google ignore karta hai, harmless hai
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

// WebSite aur Organization layout.tsx me hain
// AggregateRating jaan-boojh ke hata diya (self-serving review markup allowed nahi hai)
const feedbackSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Feedback", item: PAGE_URL },
      ],
    },
  ],
};

export default function FeedbackPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(feedbackSchema).replace(/</g, "\\u003c"),
        }}
      />
      <FeedbackPageContent />
    </>
  );
}