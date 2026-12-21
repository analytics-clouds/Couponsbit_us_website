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
      changeFrequency: "daily",
    },

    // Festive offers pages
    {
      url: `${BASE_URL}/christmas-offers`,
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/newyear-offers`,
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/superbowl-offers`,
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/valentinesday-offers`,
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/easter-offers`,
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/mothersday-offers`,
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/memorialday-offers`,
      changeFrequency: "weekly",
    },

    // High-traffic deal pages
    {
      url: `${BASE_URL}/deals`,
      changeFrequency: "daily",
    },
    {
      url: `${BASE_URL}/deals-of-the-day`,
      changeFrequency: "daily",
    },
    {
      url: `${BASE_URL}/deals-of-the-week`,
      changeFrequency: "weekly",
    },

    // Stores listing + all store pages (pulled from lib/stores-data.ts)
    {
      url: `${BASE_URL}/stores`,
      changeFrequency: "weekly",
    },
    ...allStores.map((store) => ({
      url: `${BASE_URL}/stores/${store.id}`,
      changeFrequency: "weekly" as const,
    })),
    // Nuagewear location pages
    ...NUAGEWEAR_LOCATIONS.map((slug) => ({
      url: `${BASE_URL}/stores/nuage-discount-code/${slug}`,
      changeFrequency: "weekly" as const,
    })),

    // Blog
    {
      url: `${BASE_URL}/blog`,
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/blog/couponsbit-shopping-savings-guide`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/how-to-save-money-shopping-online`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/holiday-shopping-calendar-2026`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/upcoming-sales-2026`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/how-to-use-gamsgo-discount-code`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/halloween-shopping-guide-2026`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/vivid-seats-discount-code-best-ticket-deals-2026`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/best-web-hosting-coupons-2026`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/why-shop-through-coupon-and-cashback-websites`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/spirit-halloween-vs-amazon-vs-wish-budget-halloween-costumes`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/iphone-duo-apple-commitment-consumer-reactions`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/halloween-fun-ideas-costumes-parties`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/veterans-day-2026-ways-to-honour-veterans`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/amazon-shopping-tips-find-better-deals`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/reasons-to-use-promo-code-before-buying`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/reasons-to-shop-black-friday-sale`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/amd-vs-nvidia-ai-chip-war`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/stubhub-vs-viagogo-vs-ticketmaster-best-deal-2026`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/black-friday-2026-us-shopping-trends`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/best-christmas-offers-2026`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/decathlon-winter-sale-deals`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blog/christmas-gift-ideas-2026`,
      changeFrequency: "monthly",
    },

    // Categories
    {
      url: `${BASE_URL}/categories`,
      changeFrequency: "weekly",
    },
    ...CATEGORIES.map((category) => ({
      url: `${BASE_URL}/categories/${category}`,
      changeFrequency: "weekly" as const,
    })),

    // Sitemap page
    {
      url: `${BASE_URL}/sitemap`,
      changeFrequency: "weekly",
    },

    // Info / support pages
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/feedback`,
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/partner`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/faqs`,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/careers`,
      changeFrequency: "monthly",
    },
    // Legal
    {
      url: `${BASE_URL}/privacy-policy`,
      changeFrequency: "yearly",
    },
    {
      url: `${BASE_URL}/terms-of-use`,
      changeFrequency: "yearly",
    },
  ];
}
