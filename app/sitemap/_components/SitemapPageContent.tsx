"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { allStores } from "@/lib/stores-data";

const MAIN_PAGES = [
  { name: "Home", href: "/" },
  { name: "Today's Deals", href: "/deals" },
  { name: "Deals of the Day", href: "/deals-of-the-day" },
  { name: "Deals of the Week", href: "/deals-of-the-week" },
  { name: "All Stores", href: "/stores" },
  { name: "All Categories", href: "/categories" },
  { name: "Blog", href: "/blog" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
  { name: "Customer Reviews & Feedback", href: "/feedback" },
  { name: "Partner With Us", href: "/partner" },
  { name: "FAQs", href: "/faqs" },
  { name: "Careers", href: "/careers" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms of Use", href: "/terms-of-use" },
];

const CATEGORIES = [
  { name: "Automotive", href: "/categories/automotive" },
  { name: "Baby & Maternity", href: "/categories/baby" },
  { name: "Electronics", href: "/categories/electronics" },
  { name: "Entertainment", href: "/categories/entertainment" },
  { name: "Eyewear", href: "/categories/eyewear" },
  { name: "Fashion", href: "/categories/fashion" },
  { name: "Food & Dining", href: "/categories/food" },
  { name: "Gaming & Digital Goods", href: "/categories/gaming" },
  { name: "Gifts", href: "/categories/gift" },
  { name: "Health & Wellness", href: "/categories/health" },
  { name: "Home & Lifestyle", href: "/categories/home" },
  { name: "Hotels & Accommodation", href: "/categories/hotels" },
  { name: "Mobile & Telecom", href: "/categories/mobile" },
  { name: "Software & Digital", href: "/categories/software" },
  { name: "Travel", href: "/categories/travel" },
];

const BLOG_POSTS = [
  { name: "Veterans Day 2026: Ways to Honour Our Heroes", href: "/blog/veterans-day-2026-ways-to-honour-veterans" },
  { name: "Shopping on Amazon? Find Better Deals and Save More", href: "/blog/amazon-shopping-tips-find-better-deals" },
  { name: "Halloween Is Almost Here: Fun Ideas for Everyone", href: "/blog/halloween-fun-ideas-costumes-parties" },
  { name: "Spirit Halloween vs Amazon vs Wish: Halloween Deals 2026", href: "/blog/spirit-halloween-vs-amazon-vs-wish-budget-halloween-costumes" },
  { name: "Best Web Hosting Coupons 2026: Bluehost vs Hostinger", href: "/blog/best-web-hosting-coupons-2026" },
  { name: "Vivid Seats Discount Code: Best Ticket Deals 2026", href: "/blog/vivid-seats-discount-code-best-ticket-deals-2026" },
  { name: "Halloween Shopping Guide 2026", href: "/blog/halloween-shopping-guide-2026" },
  { name: "Couponsbit Shopping & Savings Guide", href: "/blog/couponsbit-shopping-savings-guide" },
  { name: "How to Save Money While Shopping Online in 2026", href: "/blog/how-to-save-money-shopping-online" },
  { name: "Holiday Shopping Calendar 2026", href: "/blog/holiday-shopping-calendar-2026" },
  { name: "The Biggest U.S. Sales Coming Up in 2026", href: "/blog/upcoming-sales-2026" },
  { name: "GamsGo Discount Code: Save More on Digital Subscriptions", href: "/blog/how-to-use-gamsgo-discount-code" },
  { name: "AMD vs NVIDIA: Is the AI Chip War Changing?", href: "/blog/amd-vs-nvidia-ai-chip-war" },
  { name: "Christmas 2026 Deals: Best Holiday Offers & Promo Code", href: "/blog/best-christmas-offers-2026" },
  { name: "Black Friday 2026: US Shopping Trends and Insights", href: "/blog/black-friday-2026-us-shopping-trends" },
  { name: "Christmas Gift Ideas 2026: Best Presents for Everyone", href: "/blog/christmas-gift-ideas-2026" },
  { name: "Decathlon Winter Sale 2026: Up to 40% OFF on Gear", href: "/blog/decathlon-winter-sale-deals" },
  { name: "iPhone Duo: Apple's Commitment and Consumer Reactions", href: "/blog/iphone-duo-apple-commitment-consumer-reactions" },
  { name: "5 Reasons to Shop During the Black Friday Sale", href: "/blog/reasons-to-shop-black-friday-sale" },
  { name: "Top 5 Reasons to Use a Promo Code Before Shopping", href: "/blog/reasons-to-use-promo-code-before-buying" },
  { name: "StubHub vs Viagogo vs Ticketmaster: Best Deal in 2026?", href: "/blog/stubhub-vs-viagogo-vs-ticketmaster-best-deal-2026" },
  { name: "Why You Should Shop Through Coupon & Cashback Websites", href: "/blog/why-shop-through-coupon-and-cashback-websites" },
  { name: "Why Are Americans Cutting Back on Holiday Spending in 2026?", href: "/blog/americans-cutting-back-holiday-spending-2026" },
];

function LinkGrid({ items }: { items: { name: string; href: string }[] }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-3">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="text-gray-600 font-semibold text-sm hover:text-[#056bfa] hover:underline transition-colors">
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function SitemapPageContent() {
  const sortedStores = [...allStores].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      <main>
        <section className="bg-[#f5f5f5] py-12 border-b border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <h1 className="text-black font-black text-3xl md:text-4xl mb-3">Sitemap</h1>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl">
              A complete list of every page on Couponsbit — stores, categories, deals, blog posts, and info pages — all in one place.
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="container mx-auto px-4 max-w-7xl space-y-14">
            <div>
              <h2 className="text-black font-black text-xl mb-6">Main Pages</h2>
              <LinkGrid items={MAIN_PAGES} />
            </div>

            <div>
              <h2 className="text-black font-black text-xl mb-6">Categories</h2>
              <LinkGrid items={CATEGORIES} />
            </div>

            <div>
              <h2 className="text-black font-black text-xl mb-6">All Stores ({sortedStores.length})</h2>
              <LinkGrid items={sortedStores.map((store) => ({ name: store.name, href: `/stores/${store.id}` }))} />
            </div>

            <div>
              <h2 className="text-black font-black text-xl mb-6">Festive Offers</h2>
              <LinkGrid items={[
                { name: "Christmas Offers",       href: "/christmas-offers" },
                { name: "New Year Offers",        href: "/newyear-offers" },
                { name: "Super Bowl Offers",      href: "/superbowl-offers" },
                { name: "Valentine's Day Offers", href: "/valentinesday-offers" },
                { name: "Easter Offers",          href: "/easter-offers" },
                { name: "Mother's Day Offers",    href: "/mothersday-offers" },
                { name: "Memorial Day Offers",    href: "/memorialday-offers" },
              ]} />
            </div>

            <div>
              <h2 className="text-black font-black text-xl mb-6">Blog</h2>
              <LinkGrid items={BLOG_POSTS} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
