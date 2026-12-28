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
    { url: BASE_URL },

    // Festive offers pages
    { url: `${BASE_URL}/christmas-offers` },
    { url: `${BASE_URL}/newyear-offers` },
    { url: `${BASE_URL}/superbowl-offers` },
    { url: `${BASE_URL}/valentinesday-offers` },
    { url: `${BASE_URL}/easter-offers` },
    { url: `${BASE_URL}/mothersday-offers` },
    { url: `${BASE_URL}/memorialday-offers` },

    // High-traffic deal pages
    { url: `${BASE_URL}/deals` },
    { url: `${BASE_URL}/deals-of-the-day` },
    { url: `${BASE_URL}/deals-of-the-week` },

    // Stores listing + all store pages (pulled from lib/stores-data.ts)
    { url: `${BASE_URL}/stores` },
    ...allStores.map((store) => ({
      url: `${BASE_URL}/stores/${store.id}`,
    })),
    // Nuagewear location pages
    ...NUAGEWEAR_LOCATIONS.map((slug) => ({
      url: `${BASE_URL}/stores/nuage-discount-code/${slug}`,
    })),

    // Blog
    { url: `${BASE_URL}/blog` },
    { url: `${BASE_URL}/blog/couponsbit-shopping-savings-guide` },
    { url: `${BASE_URL}/blog/how-to-save-money-shopping-online` },
    { url: `${BASE_URL}/blog/holiday-shopping-calendar-2026` },
    { url: `${BASE_URL}/blog/upcoming-sales-2026` },
    { url: `${BASE_URL}/blog/how-to-use-gamsgo-discount-code` },
    { url: `${BASE_URL}/blog/halloween-shopping-guide-2026` },
    { url: `${BASE_URL}/blog/vivid-seats-discount-code-best-ticket-deals-2026` },
    { url: `${BASE_URL}/blog/best-web-hosting-coupons-2026` },
    { url: `${BASE_URL}/blog/why-shop-through-coupon-and-cashback-websites` },
    { url: `${BASE_URL}/blog/spirit-halloween-vs-amazon-vs-wish-budget-halloween-costumes` },
    { url: `${BASE_URL}/blog/iphone-duo-apple-commitment-consumer-reactions` },
    { url: `${BASE_URL}/blog/halloween-fun-ideas-costumes-parties` },
    { url: `${BASE_URL}/blog/veterans-day-2026-ways-to-honour-veterans` },
    { url: `${BASE_URL}/blog/amazon-shopping-tips-find-better-deals` },
    { url: `${BASE_URL}/blog/reasons-to-use-promo-code-before-buying` },
    { url: `${BASE_URL}/blog/reasons-to-shop-black-friday-sale` },
    { url: `${BASE_URL}/blog/amd-vs-nvidia-ai-chip-war` },
    { url: `${BASE_URL}/blog/stubhub-vs-viagogo-vs-ticketmaster-best-deal-2026` },
    { url: `${BASE_URL}/blog/black-friday-2026-us-shopping-trends` },
    { url: `${BASE_URL}/blog/best-christmas-offers-2026` },
    { url: `${BASE_URL}/blog/decathlon-winter-sale-deals` },
    { url: `${BASE_URL}/blog/christmas-gift-ideas-2026` },
    { url: `${BASE_URL}/blog/americans-cutting-back-holiday-spending-2026` },

    // Categories
    { url: `${BASE_URL}/categories` },
    ...CATEGORIES.map((category) => ({
      url: `${BASE_URL}/categories/${category}`,
    })),

    // Sitemap page
    { url: `${BASE_URL}/sitemap` },

    // Info / support pages
    { url: `${BASE_URL}/about` },
    { url: `${BASE_URL}/contact` },
    { url: `${BASE_URL}/feedback` },
    { url: `${BASE_URL}/partner` },
    { url: `${BASE_URL}/faqs` },
    { url: `${BASE_URL}/careers` },

    // Legal
    { url: `${BASE_URL}/privacy-policy` },
    { url: `${BASE_URL}/terms-of-use` },
  ];
}
