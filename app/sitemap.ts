import type { MetadataRoute } from "next";
import { allStores } from "@/lib/stores-data";

const BASE_URL = "https://www.couponsbit.us";

const CATEGORIES = ["electronics", "entertainment", "mobile", "software", "travel", "health", "home", "food", "gaming", "baby", "automotive", "hotels", "eyewear", "fashion", "gift"];

// Nuagewear location pages (state/city-specific sub-pages)
const NUAGEWEAR_LOCATIONS = [
  "new-york",
  "boston",
  "los-angeles",
  "san-francisco",
  "seattle",
  "austin",
  "miami",
  "dallas",
  "atlanta",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Homepage
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
    },

    // Festive offers pages
    {
      url: `${BASE_URL}/christmas-offers`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/newyear-offers`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/superbowl-offers`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/valentinesday-offers`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/easter-offers`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/mothersday-offers`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/memorialday-offers`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },

    // High-traffic deal pages
    {
      url: `${BASE_URL}/deals`,
      lastModified: new Date(),
      changeFrequency: "daily",
    },
    {
      url: `${BASE_URL}/deals-of-the-day`,
      lastModified: new Date(),
      changeFrequency: "daily",
    },
    {
      url: `${BASE_URL}/deals-of-the-week`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },

    // Stores listing + all store pages (pulled from lib/stores-data.ts)
    {
      url: `${BASE_URL}/stores`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },
    ...allStores.map((store) => ({
      url: `${BASE_URL}/stores/${store.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
    })),
    // Nuagewear location pages
    ...NUAGEWEAR_LOCATIONS.map((slug) => ({
      url: `${BASE_URL}/stores/nuage-discount-code/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
    })),

    // Blog
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/blog/couponsbit-shopping-savings-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/how-to-save-money-shopping-online`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/holiday-shopping-calendar-2026`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/upcoming-sales-2026`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/how-to-use-gamsgo-discount-code`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/halloween-shopping-guide-2026`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/vivid-seats-discount-code-best-ticket-deals-2026`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/best-web-hosting-coupons-2026`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/why-shop-through-coupon-and-cashback-websites`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/spirit-halloween-vs-amazon-vs-wish-budget-halloween-costumes`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/iphone-duo-apple-commitment-consumer-reactions`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/halloween-fun-ideas-costumes-parties`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/veterans-day-2026-ways-to-honour-veterans`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/amazon-shopping-tips-find-better-deals`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/reasons-to-use-promo-code-before-buying`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/reasons-to-shop-black-friday-sale`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/amd-vs-nvidia-ai-chip-war`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/stubhub-vs-viagogo-vs-ticketmaster-best-deal-2026`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/black-friday-2026-us-shopping-trends`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/best-christmas-offers-2026`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/decathlon-winter-sale-deals`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/christmas-gift-ideas-2026`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },

    // Categories
    {
      url: `${BASE_URL}/categories`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },
    ...CATEGORIES.map((category) => ({
      url: `${BASE_URL}/categories/${category}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
    })),

    // Sitemap page
    {
      url: `${BASE_URL}/sitemap`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },

    // Info / support pages
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/feedback`,
      lastModified: new Date(),
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/partner`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/faqs`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/careers`,
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    // Legal
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
    },
    {
      url: `${BASE_URL}/terms-of-use`,
      lastModified: new Date(),
      changeFrequency: "yearly",
    },
  ];
}
