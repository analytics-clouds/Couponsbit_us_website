import type { Metadata } from "next";
import BlogContent from "./_components/BlogContent";

const PAGE_URL = "https://www.couponsbit.us/blog";
const BASE = "https://www.couponsbit.us/blog";

// Primary: promo code | Secondary: discount code
const TITLE = "Couponsbit Blog – Promo Code Guides & Online Shopping Tips";
const DESCRIPTION =
  "Read promo code guides, discount code tips, and practical ways to save money shopping online in the US.";

// TODO: ise shared file me move kar (BlogContent aur sitemap bhi yahi use kare)
const POSTS = [
  { slug: "americans-cutting-back-holiday-spending-2026", headline: "Why Are Americans Cutting Back on Holiday Spending in 2026?", date: "2026-12-28" },
  { slug: "reasons-to-shop-black-friday-sale", headline: "Top 5 Reasons to Shop During the Black Friday Sale", date: "2026-11-17" },
  { slug: "reasons-to-use-promo-code-before-buying", headline: "Top 5 Reasons to Use a Promo Code Before Buying Anything", date: "2026-11-13" },
  { slug: "veterans-day-2026-ways-to-honour-veterans", headline: "Veterans Day 2026: Ways to Honour Our Heroes", date: "2026-11-05" },
  { slug: "amazon-shopping-tips-find-better-deals", headline: "Shopping on Amazon? Find Better Deals and Save More", date: "2026-11-04" },
  { slug: "halloween-fun-ideas-costumes-parties", headline: "Halloween Is Almost Here: Fun Ideas for Everyone", date: "2026-10-30" },
  { slug: "iphone-duo-apple-commitment-consumer-reactions", headline: "iPhone Duo: Apple's Commitment and What Consumers Really Think", date: "2026-10-23" },
  { slug: "spirit-halloween-vs-amazon-vs-wish-budget-halloween-costumes", headline: "Spirit Halloween vs Amazon vs Wish: Halloween Deals 2026", date: "2026-10-23" },
  { slug: "best-web-hosting-coupons-2026", headline: "Best Web Hosting Coupons 2026: Bluehost vs Hostinger vs Scala — Who Wins?", date: "2026-10-16" },
  { slug: "vivid-seats-discount-code-best-ticket-deals-2026", headline: "Vivid Seats Discount Code: Best Deals on Concerts & Sports Tickets 2026", date: "2026-10-13" },
  { slug: "halloween-shopping-guide-2026", headline: "Halloween Shopping Guide 2026 | Best Halloween Coupon Codes & Deals", date: "2026-10-09" },
  { slug: "why-shop-through-coupon-and-cashback-websites", headline: "Why You Should Shop Through Coupon & Cashback Websites | Save More with CouponsBit", date: "2026-09-15" },
  { slug: "how-to-use-gamsgo-discount-code", headline: "GamsGo Discount Code: Save More on Digital Subscriptions", date: "2026-09-14" },
  { slug: "holiday-shopping-calendar-2026", headline: "Holiday Shopping Calendar 2026: The Best Times to Shop & Save Money in the USA", date: "2026-07-09" },
  { slug: "how-to-save-money-shopping-online", headline: "How to Save Money While Shopping Online in 2026", date: "2026-07-03" },
  { slug: "upcoming-sales-2026", headline: "The Biggest U.S. Sales Coming Up in 2026", date: "2026-06-23" },

  // TODO: US ke hisaab se rewrite karke wapas daal:
  // { slug: "couponsbit-shopping-savings-guide", headline: "10 Smart Ways to Save Money on Amazon India in 2026", date: "2026-05-12" },
  // TODO: "bank offers" India concept hai, check kar post live hai ya nahi:
  // { slug: "stack-coupons-bank-offers", headline: "How to Stack Coupons and Bank Offers for Maximum Savings", date: "2026-05-10" },

  // TODO: ye 4 posts sitemap me hain, inki real headline + date daal ke add kar:
  // amd-vs-nvidia-ai-chip-war
  // stubhub-vs-viagogo-vs-ticketmaster-best-deal-2026
  // black-friday-2026-us-shopping-trends
  // christmas-gift-ideas-2026
];

const sortedPosts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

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
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    site: "@couponsbit",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },

  // Geo meta: Google ignore karta hai, harmless hai
  other: { "geo.region": "US", "geo.country": "US", language: "en-US" },
};

// WebSite aur Organization layout.tsx me hain
const blogSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": `${PAGE_URL}#blog`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@id": "https://www.couponsbit.us/#website" },
      publisher: { "@id": "https://www.couponsbit.us/#organization" },
      blogPost: sortedPosts.map((post) => ({
        "@type": "BlogPosting",
        "@id": `${BASE}/${post.slug}#article`,
        headline: post.headline,
        url: `${BASE}/${post.slug}`,
        datePublished: post.date,
      })),
    },
    {
      "@type": "Organization",
      "@id": "https://www.couponsbit.us/#organization",
      name: "Couponsbit",
      url: "https://www.couponsbit.us",
      logo: {
        "@type": "ImageObject",
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp",
        width: 200,
        height: 60,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.couponsbit.us" },
        { "@type": "ListItem", position: 2, name: "Blog", item: PAGE_URL },
      ],
    },
  ],
};

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogSchema).replace(/</g, "\\u003c"),
        }}
      />
      <BlogContent />
    </>
  );
}