import type { Metadata } from "next";
import FAQsContent from "./_components/FAQsContent";

const PAGE_URL = "https://www.couponsbit.us/faqs";
// Primary: promo code | Secondary: discount code
const TITLE = "Couponsbit FAQs – How to Use Promo Codes & Discount Codes";
const DESCRIPTION =
  "Answers to common questions about using promo codes and discount codes on Couponsbit, how our offers work, and what to do if a code does not work.";
const OG_IMAGE = "https://www.couponsbit.us/og-image.png";

// TODO: ye array ek shared file me rakh aur FAQsContent me bhi wahi use kar,
// taaki page aur schema ke sawal-jawab hamesha same rahein
const FAQS = [
  {
    q: "How do I use a promo code on Couponsbit?",
    a: "Search for your preferred store on Couponsbit, click the offer to copy the promo code, and paste it at checkout on the retailer's website. If the code is accepted, the discount will show in your order total.",
  },
  {
    q: "Do the promo codes on Couponsbit always work?",
    a: "We review and update the codes we list, but retailers can change or end offers at any time, so a code may occasionally stop working. If a code does not work, check the offer's terms or contact our support team.",
  },
  {
    q: "How can I get help with a promo code?",
    a: "Visit this FAQs page for guidance, or contact our support team through the Contact page for help with promo codes, discount codes and deal information.",
  },
  {
    q: "Why is my promo code not working?",
    a: "A promo code may not work for several reasons. The offer could have expired, it may apply only to selected products, or a minimum purchase may be required. Some discount codes are also limited to first-time customers or specific regions.",
  },
  {
    q: "Is Couponsbit free to use?",
    a: "Yes. Couponsbit is free to use. You can browse promo codes, discount codes and deals without paying any subscription or membership fee.",
  },
  {
    q: "How does Couponsbit make money?",
    a: "Couponsbit may earn a commission when you buy through links on our site, at no extra cost to you.",
  },
  {
    q: "Does Couponsbit sell products directly?",
    a: "No. Couponsbit is a coupon and deals website that helps shoppers find savings at third-party retailers and brands. We do not sell products or services directly.",
  },
  {
    q: "Can I use multiple promo codes together?",
    a: "This depends on the retailer's policy. Some stores allow coupon stacking, while others permit only one promo code per order.",
  },
  {
    q: "What types of deals can I find on Couponsbit?",
    a: "You can find promo codes and discount codes for fashion, electronics, travel, software, food, gaming and seasonal shopping events.",
  },
  {
    q: "Does Couponsbit work outside the United States?",
    a: "Couponsbit is built for shoppers in the United States. Many offers are intended for US customers, and some retailers restrict codes by country, so check each store's terms for shipping and eligibility.",
  },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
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
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Couponsbit FAQs – how to use promo codes and discount codes",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
    site: "@couponsbit",
  },

  robots: {
    index: true,
    follow: true,
  },

  // Geo meta: Google ignore karta hai, harmless hai
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

// WebSite aur Organization layout.tsx me hain
const faqSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faqpage`,
      url: PAGE_URL,
      name: TITLE,
      inLanguage: "en-US",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "FAQs", item: PAGE_URL },
      ],
    },
  ],
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <FAQsContent />
    </>
  );
}