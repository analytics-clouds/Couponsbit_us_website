"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ChevronRight,
  ChevronDown,
  Gift,
  Store,
  Tag,
  BookOpen,
  CheckCircle,
  ExternalLink,
  Plus,
  Minus,
  Send,
  TrendingUp,
  HelpCircle,
  LayoutGrid,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { MEMORIALDAY_OFFERS } from "./offers";

interface FaqItem {
  q: string;
  a: string;
}

interface RelatedStore {
  name: string;
  logo: string;
  href: string;
}

const RELATED_STORES: RelatedStore[] = [
  {
    name: "Amazon",
    logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002074/amazon-logo_vt811s.webp",
    href: "/stores/amazon-discount-code",
  },
  {
    name: "Walmart",
    logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787037375/walamrt-logo_upfxvc.webp",
    href: "/stores/walmart-promo-code",
  },
  {
    name: "Target",
    logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787124413/target-logo_ycjzpz.webp",
    href: "/stores/target-discount-code",
  },
  {
    name: "Apple",
    logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787205138/apple-logo_vrakxu.webp",
    href: "/stores/apple-discount-code",
  },
  {
    name: "Adidas",
    logo: "https://res.cloudinary.com/couponsbit/image/upload/v1788783181/adidas-logo_brulmo.webp",
    href: "/stores/adidas-promo-code",
  },
  {
    name: "Zara",
    logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787124413/zara-logo_ba1o0i.webp",
    href: "/stores/zara-discount-code",
  },
];

const FAQS: FaqItem[] = [
  {
    q: "When is Memorial Day 2027?",
    a: "Memorial Day in 2027 falls on Monday, May 31, 2027. Major retailers kick off Memorial Day Weekend sales starting up to 10 days before the holiday.",
  },
  {
    q: "What are the best items to buy during Memorial Day sales?",
    a: "Memorial Day is famous for deep discounts on mattresses, large kitchen appliances, outdoor patio furniture, grills, summer apparel, luggage, and spring clearance items.",
  },
  {
    q: "Where can I find the best Memorial Day deals in 2027?",
    a: "You can explore verified Memorial Day promo codes, seasonal sales, and weekend markdowns across leading US brands on CouponsBit.",
  },
  {
    q: "Are mattresses and home appliances cheaper on Memorial Day?",
    a: "Yes. Along with Black Friday and Labor Day, Memorial Day weekend is one of the strongest shopping events of the year for mattress bundles, refrigerators, washers, and patio sets.",
  },
  {
    q: "Can I stack Memorial Day promo codes with weekend sales?",
    a: "Many apparel, home goods, and lifestyle retailers allow you to apply sitewide promo codes on top of Memorial Day sale prices—always review code terms before checkout.",
  },
  {
    q: "How long do Memorial Day sales usually last?",
    a: "Most Memorial Day sales begin the Wednesday or Thursday before the long weekend and extend through Monday night, with select retailers running encore deals on Tuesday.",
  },
];

export default function MemorialDayOffersContent() {
  const [expandedOfferId, setExpandedOfferId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [emailInput, setEmailInput] = useState<string>("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);

  const handleCopyCode = (code: string) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setToastMessage(`Copied code: ${code}`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setNewsletterSubscribed(true);
    setToastMessage("Subscribed to Memorial Day Deals!");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    setEmailInput("");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] font-sans selection:bg-[#056BFA] selection:text-white">
      <Navbar />

      {/* Floating Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-6 z-[70] bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 flex items-center gap-3 animate-in slide-in-from-right duration-300">
          <div className="bg-emerald-50 p-2 rounded-full">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <p className="font-extrabold text-gray-900 text-sm">Success!</p>
            <p className="text-gray-500 text-xs font-semibold">{toastMessage}</p>
          </div>
        </div>
      )}

      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl py-3.5">
          <nav className="flex items-center gap-2 text-sm font-medium text-gray-500">
            <Link href="/" className="text-[#056BFA] hover:underline">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <Link href="/deals" className="text-[#056BFA] hover:underline">
              Deals
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-gray-900 font-extrabold">Memorial Day Offers</span>
          </nav>
        </div>
      </div>

      <main className="container mx-auto px-4 max-w-7xl py-8 md:py-12 space-y-12">
        {/* ── Top Hero Banner Section ── */}
        <section className="bg-white rounded-[32px] p-6 md:p-10 shadow-sm border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 items-center">
            {/* Left: Text Summary */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#056BFA] font-black text-xs uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#056BFA]" />
                Memorial Day Weekend Special
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-tight">
                Memorial Day 2027 — Best Deals on Mattresses, Patio, Appliances &amp; Summer Gear
              </h1>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify">
                Memorial Day is Monday, May 31, 2027 — marking the unofficial start of summer and one of the year&apos;s
                biggest retail sales weekends. Major stores discount mattresses, patio furniture, grills, appliances,
                outdoor gear, and summer clothing across the long weekend. This page covers verified Memorial Day
                offers, smart savings stacks, and shopping strategies to help you save more.
              </p>
            </div>

            {/* Right: Hero Image */}
            <div className="relative rounded-[28px] overflow-hidden shadow-xl min-h-[260px]">
              <img
                src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796731205/4.webp"
                alt="Memorial Day 2027 Deals & Offers"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* ── Main Layout: Sidebar + Offers Section ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
          {/* Left Sidebar */}
          <aside className="space-y-6">
            {/* Quick Navigation Card */}
            <div className="bg-white rounded-[24px] border border-gray-100 p-5 shadow-sm space-y-2">
              <Link
                href="/categories"
                className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-gray-700 font-bold text-sm hover:bg-gray-50 hover:text-[#056BFA] transition-colors"
              >
                <Tag className="w-4 h-4 text-gray-400" />
                Categories
              </Link>
              <Link
                href="/stores"
                className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-gray-700 font-bold text-sm hover:bg-gray-50 hover:text-[#056BFA] transition-colors"
              >
                <Store className="w-4 h-4 text-gray-400" />
                Stores
              </Link>
              <Link
                href="/blog"
                className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-gray-700 font-bold text-sm hover:bg-gray-50 hover:text-[#056BFA] transition-colors"
              >
                <BookOpen className="w-4 h-4 text-gray-400" />
                Blog
              </Link>
            </div>

            {/* Newsletter Subscribe Card */}
            <div className="bg-gradient-to-b from-[#eef6ff] to-white rounded-[24px] border border-blue-100 p-6 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-blue-100 text-[#056BFA] flex items-center justify-center">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-gray-900 font-black text-base">Never Miss a Festival Deal!</h4>
                <p className="text-gray-500 font-medium text-xs mt-1 leading-relaxed">
                  Get the latest offers, deals, and Memorial Day updates delivered directly to your inbox.
                </p>
              </div>

              {newsletterSubscribed ? (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-emerald-800 text-xs font-bold">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  You are all set for Memorial Day deal alerts!
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#056BFA]"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#056BFA] hover:bg-[#0452c2] text-white font-black text-xs py-2.5 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-1.5"
                  >
                    Subscribe <Send className="w-3 h-3" />
                  </button>
                </form>
              )}
            </div>

            {/* More Stores Section */}
            <div className="bg-white rounded-[24px] border border-gray-100 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-1 border-b border-gray-100">
                <h4 className="text-gray-900 font-black text-sm">More Stores</h4>
                <Store className="w-4 h-4 text-[#056BFA]" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                {RELATED_STORES.map((store, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl border border-gray-100 bg-[#fafafa] flex flex-col items-center justify-between hover:border-[#056BFA] hover:shadow-sm transition-all text-center"
                  >
                    <div className="h-10 w-full flex items-center justify-center mb-2">
                      <img
                        src={store.logo}
                        alt={store.name}
                        className="max-h-7 max-w-[75px] w-auto object-contain"
                        loading="lazy"
                      />
                    </div>
                    <Link
                      href={store.href}
                      className="w-full bg-white hover:bg-[#056BFA] text-[#056BFA] hover:text-white border border-[#056BFA]/30 hover:border-[#056BFA] text-[11px] font-bold py-1.5 px-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      Visit <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                ))}
              </div>

              <Link
                href="/stores"
                className="w-full mt-2 inline-flex items-center justify-center gap-1.5 text-xs font-black text-[#056BFA] hover:text-[#0452c2] py-2.5 border border-[#056BFA]/20 rounded-xl hover:bg-blue-50/50 transition-colors"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                View More Stores
              </Link>
            </div>
          </aside>

          {/* Right Offers Column */}
          <section className="space-y-6">
            <div className="flex items-center gap-2.5 pb-2">
              <div className="w-7 h-7 rounded-xl bg-blue-50 text-[#056BFA] flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900">Top Memorial Day Offers</h2>
                <p className="text-gray-500 text-xs font-semibold">
                  Handpicked Memorial Day deals from top brands to help you save more this long weekend.
                </p>
              </div>
            </div>

            {/* Offers List */}
            <div className="space-y-5">
              {MEMORIALDAY_OFFERS.map((offer) => {
                const isExpanded = expandedOfferId === offer.id;
                return (
                  <div
                    key={offer.id}
                    id={offer.id}
                    className="bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden transition-shadow hover:shadow-md"
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Left Badge Pillar in #056BFA */}
                      <div className="w-full md:w-[170px] bg-[#056BFA] text-white flex flex-col items-center justify-center p-6 md:p-8 shrink-0 text-center relative">
                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-100">
                          {offer.badgeType}
                        </span>
                        <div className="text-3xl sm:text-4xl font-black tracking-tight leading-none my-1 text-white">
                          {offer.discountValue}
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-blue-100">
                          {offer.discountUnit}
                        </span>
                        <span className="mt-3 text-[9px] font-extrabold uppercase tracking-widest bg-white/15 px-2.5 py-0.5 rounded-full text-white">
                          {offer.category}
                        </span>
                      </div>

                      {/* Center Info Block */}
                      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-dashed border-gray-200 min-w-0">
                        <div>
                          {/* Tags */}
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700">
                              {offer.category}
                            </span>
                            {offer.verified && (
                              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 flex items-center gap-1">
                                <CheckCircle className="w-3 h-3 text-emerald-600" />
                                Verified
                              </span>
                            )}
                          </div>

                          <h3 className="text-base sm:text-lg font-black text-gray-900 leading-snug">
                            {offer.title}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                            {offer.description}
                          </p>

                          {/* Toggle Details Button */}
                          <button
                            type="button"
                            onClick={() => setExpandedOfferId(isExpanded ? null : offer.id)}
                            className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#056BFA] hover:text-[#0452c2] transition-colors"
                          >
                            <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                            <ChevronDown
                              className={cn(
                                "w-3.5 h-3.5 transition-transform duration-200",
                                isExpanded && "rotate-180"
                              )}
                            />
                          </button>

                          {/* Collapsible Details */}
                          <div
                            className={cn(
                              "overflow-hidden transition-all duration-300",
                              isExpanded ? "max-h-96 opacity-100 mt-3 pt-3 border-t border-gray-100" : "max-h-0 opacity-0"
                            )}
                          >
                            <ul className="space-y-1.5 text-xs text-gray-600 font-medium">
                              {offer.details.map((point, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="text-[#056BFA] font-black mt-0.5">•</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Optional Promo Code Display */}
                        {offer.code && (
                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
                            <span className="text-[11px] font-bold text-gray-500">Code:</span>
                            <button
                              onClick={() => handleCopyCode(offer.code!)}
                              className="px-3 py-1 bg-blue-50 hover:bg-blue-100 text-[#056BFA] font-mono text-xs font-black rounded-lg transition-colors inline-flex items-center gap-1.5"
                            >
                              <span>{offer.code}</span>
                              <span className="text-[10px] text-gray-500 font-sans">(Copy)</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Right Action Block */}
                      <div className="w-full md:w-[200px] p-5 sm:p-6 flex flex-col items-center justify-center gap-3 shrink-0 bg-white">
                        {/* Store Logo */}
                        <div className="h-10 flex items-center justify-center">
                          <img
                            src={offer.storeLogo}
                            alt={offer.storeName}
                            className="max-h-8 max-w-[110px] w-auto object-contain"
                            loading="lazy"
                          />
                        </div>

                        {/* Primary Deal Action in #056BFA */}
                        <a
                          href={offer.affiliateUrl}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          className="w-full bg-[#056BFA] hover:bg-[#ea4e30] text-white font-black text-xs sm:text-sm py-3 px-4 rounded-xl text-center shadow-sm transition-colors flex items-center justify-center gap-1"
                        >
                          Get Deal →
                        </a>

                        {/* Visit Store Link */}
                        <Link
                          href={offer.storeHref}
                          className="text-[11px] font-bold text-gray-500 hover:text-gray-900 inline-flex items-center gap-1 transition-colors"
                        >
                          Visit Store <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 items-start">
          {/* Left: Main Editorial Content */}
          <div className="bg-white rounded-[32px] p-6 md:p-10 border border-gray-100 shadow-sm space-y-6 text-left">
            <div className="border-l-4 border-[#056BFA] pl-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#056BFA]">
                Memorial Day 2027 • Monday, May 31, 2027 (USA)
              </span>
              <h2 className="text-2xl font-black text-gray-900 mt-1">
                Memorial Day 2027: Shop Holiday Sales, Deals &amp; Discounts
              </h2>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">
              Memorial Day weekend is one of the popular shopping periods in the United States, offering an opportunity to
              explore seasonal promotions across several retail categories. While Memorial Day is a time to honor and remember
              the military personnel who died while serving the country, the long weekend also marks the beginning of the
              summer shopping season for many Americans.
            </p>

            <p className="text-gray-600 text-sm leading-relaxed">
              From furniture and mattresses to electronics, appliances, fashion, and outdoor essentials, retailers often
              introduce special promotions around Memorial Day. Whether you&apos;re planning a home makeover, upgrading your
              appliances, preparing for summer, or shopping for everyday essentials, CouponsBit helps you discover available
              deals and discount codes.
            </p>

            <p className="text-gray-600 text-sm leading-relaxed">
              Explore Memorial Day 2027 sales and make your holiday shopping more rewarding.
            </p>

            <div className="pt-2 space-y-3">
              <h3 className="text-xl font-black text-gray-900">
                Shop Popular Memorial Day Sale Categories
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Memorial Day promotions can cover a wide range of products. Here are some shopping categories worth exploring
                during the holiday weekend.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong className="text-gray-900">Furniture and Home Décor:</strong> Refresh your living space with sofas,
                beds, dining furniture, rugs, lighting, mattresses, and decorative accessories.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong className="text-gray-900">Mattresses and Bedding:</strong> Explore mattresses, pillows, bed frames,
                comforters, and bedroom essentials for a more comfortable home.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong className="text-gray-900">Electronics and Appliances:</strong> Look for deals on televisions,
                laptops, refrigerators, washing machines, kitchen appliances, and smart home gadgets.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong className="text-gray-900">Fashion and Footwear:</strong> Get ready for summer with lightweight
                clothing, dresses, sneakers, sandals, handbags, and accessories.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong className="text-gray-900">Outdoor Furniture and Patio Essentials:</strong> Prepare your outdoor space
                with patio furniture, grills, garden tools, outdoor lighting, and accessories.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong className="text-gray-900">Travel and Summer Essentials:</strong> Discover luggage, backpacks, travel
                accessories, swimwear, and products for upcoming vacations.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong className="text-gray-900">Beauty and Personal Care:</strong> Explore skincare, sunscreen, makeup,
                fragrances, and summer personal care essentials.
              </p>
            </div>

            <div className="pt-2 space-y-3">
              <h3 className="text-xl font-black text-gray-900">
                Memorial Day Weekend Shopping Ideas
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Planning your purchases in advance can help you make better use of Memorial Day promotions.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                - For a Home Refresh: Shop for furniture, mattresses, bedding, rugs, and home accessories.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                - For Summer Preparation: Explore outdoor furniture, grills, gardening supplies, and patio essentials.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                - For Tech Upgrades: Compare offers on laptops, televisions, headphones, and smart home products.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                - For Your Wardrobe: Look for summer clothing, footwear, handbags, and accessories.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                - For Upcoming Travel: Find luggage, travel organizers, backpacks, and holiday essentials.
              </p>
            </div>

            <div className="pt-2 space-y-3">
              <h3 className="text-xl font-black text-gray-900">
                Memorial Day Sales and Promo Codes 2027
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Memorial Day weekend is a popular time for retailers to promote discounts across furniture, home improvement,
                electronics, appliances, fashion, and lifestyle products.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                CouponsBit makes it easier to discover available Memorial Day deals, brand-specific coupon codes, promotional
                offers, and discounts from popular US retailers.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Before making a purchase, compare available promotions and check their terms, minimum order requirements,
                product eligibility, and expiry dates. Combining an eligible coupon code with a retailer&apos;s promotional
                offer, where permitted, can help you get better value from your purchase.
              </p>
            </div>

            <div className="pt-2 space-y-3">
              <h3 className="text-xl font-black text-gray-900">
                Find More Memorial Day Savings with CouponsBit
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Whether you&apos;re upgrading your home, shopping for summer essentials, or planning purchases for the months
                ahead, Memorial Day is a good opportunity to explore seasonal deals.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                CouponsBit helps you discover savings across popular shopping categories and brands. Browse available offers,
                compare discounts, and check for applicable promo codes before completing your purchase.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Make smarter shopping decisions, find products that suit your needs, and enjoy more value during the Memorial
                Day 2027 shopping season.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Shop smarter, discover exciting holiday offers, and save more with CouponsBit this Memorial Day!
              </p>
            </div>
          </div>

          {/* Right: Holiday Sale & Savings Highlights Card */}
          <div className="bg-white rounded-[32px] p-6 md:p-8 border border-gray-100 shadow-sm space-y-5">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#056BFA]" />
              <h3 className="text-lg font-black text-gray-900">Memorial Day 2027 Highlights</h3>
            </div>
            <p className="text-gray-500 text-xs font-medium leading-relaxed">
              Top holiday categories, summer prep ideas, and promo code tips for May 31, 2027.
            </p>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-black text-gray-900">Home &amp; Tech Deals</p>
                  <p className="text-[11px] text-gray-500 font-medium">
                    Furniture, Mattresses, TVs &amp; Appliances
                  </p>
                </div>
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black">
                  ✓
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-black text-gray-900">Summer &amp; Patio Prep</p>
                  <p className="text-[11px] text-gray-500 font-medium">
                    Patio Gear, Grills, Travel, Fashion &amp; Sun Care
                  </p>
                </div>
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black">
                  ✓
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-black text-gray-900">CouponsBit Promo Codes</p>
                  <p className="text-[11px] text-gray-500 font-medium">
                    Check Eligibility, Min Spend &amp; Stack Rules
                  </p>
                </div>
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black">
                  ✓
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-gray-100">
              <p className="text-xs font-bold text-gray-700">Memorial Day 2027</p>
              <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                May 31, 2027
              </span>
            </div>
          </div>
        </section>

        {/* ── Frequently Asked Questions Section ── */}
        <section className="mt-8">
          <div className="bg-white rounded-[32px] p-6 md:p-10 border border-gray-100 shadow-sm space-y-5">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#056BFA]" />
              <h3 className="text-xl font-black text-gray-900">
                Frequently Asked Questions About Memorial Day 2027 Deals
              </h3>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="border border-gray-100 rounded-2xl overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full flex items-center justify-between p-4 text-left text-xs sm:text-sm font-extrabold text-gray-900 hover:text-[#056BFA] bg-gray-50/50 hover:bg-gray-50 transition-colors"
                    >
                      <span className="pr-4">{faq.q}</span>
                      <span className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0 text-gray-500">
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="p-4 pt-3 bg-white text-xs text-gray-600 font-medium leading-relaxed border-t border-gray-100">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>


      </main>

      <Footer />
    </div>
  );
}
