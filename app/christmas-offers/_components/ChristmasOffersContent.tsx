"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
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
import { CHRISTMAS_OFFERS, type ChristmasOffer } from "./offers";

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
    q: "When is Christmas 2026?",
    a: "Christmas 2026 will be celebrated on Friday, December 25, 2026. It is a popular holiday for exchanging gifts, spending time with family, and enjoying festive celebrations.",
  },
  {
    q: "What are the best Christmas gifts to buy in 2026?",
    a: "Some popular Christmas gift ideas for 2026 include electronics, fashion accessories, beauty products, fragrances, toys, home décor, and personalised gifts. The best choice depends on the recipient's interests and preferences.",
  },
  {
    q: "Where can I find the best Christmas deals in 2026?",
    a: "You can explore Christmas deals across fashion, electronics, beauty, home, and lifestyle brands on CouponsBit. Check the available brand offers, discount codes, and promotional deals to find savings on your holiday purchases.",
  },
  {
    q: "How can I save money on Christmas shopping?",
    a: "You can save on Christmas shopping by comparing brand offers, planning purchases in advance, looking for seasonal promotions, and applying eligible coupon codes or discount codes at checkout. CouponsBit helps you discover available savings across popular US retailers.",
  },
  {
    q: "What are some affordable Christmas gift ideas?",
    a: "Affordable Christmas gifts include personalised accessories, skincare products, books, coffee mugs, fashion accessories, small gadgets, and home décor items. You can also look for promotional offers and coupon codes to stay within your budget.",
  },
  {
    q: "Are there Christmas promo codes available in 2026?",
    a: "Yes, retailers may offer Christmas-specific promo codes, holiday discounts, and seasonal promotions during the 2026 shopping season. Visit CouponsBit to explore available brand coupon codes and check their validity before using them.",
  },
  {
    q: "What should I buy during the Christmas sales in 2026?",
    a: "Christmas sales are a good opportunity to shop for winter clothing, electronics, beauty products, toys, home essentials, and gifts. Prioritise products you need, compare available offers, and use applicable discount codes to make the most of your shopping budget.",
  },
  {
    q: "How early should I start Christmas shopping?",
    a: "Starting your Christmas shopping a few weeks before December 25 gives you more time to compare products, explore deals, and arrange deliveries. Shopping early can also help you avoid last-minute stock shortages and shipping delays.",
  },
];

export default function ChristmasOffersContent() {
  const [expandedOfferId, setExpandedOfferId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [emailInput, setEmailInput] = useState<string>("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);
  const [selectedStore, setSelectedStore] = useState<string | null>(null);
  const offersRef = useRef<HTMLElement>(null);

  const uniqueStores = Array.from(
    new Map(CHRISTMAS_OFFERS.map(o => [o.storeName, { name: o.storeName, logo: o.storeLogo }])).values()
  );

  const visibleOffers = selectedStore
    ? CHRISTMAS_OFFERS.filter(o => o.storeName === selectedStore)
    : CHRISTMAS_OFFERS;

  const handleStoreFilter = (name: string | null) => {
    setSelectedStore(name);
    setTimeout(() => {
      offersRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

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
    setToastMessage("Subscribed to Christmas Festival Deals!");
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
            <span className="text-gray-900 font-extrabold">Christmas Offers</span>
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
                Holiday Season Special
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-tight">
                Christmas Offers: Up to 70% Off on Holiday Deals & Gifts
              </h1>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify">
                Find the best Christmas Offers for holiday shopping with savings of up to 70% off on sports gear, winter essentials, gifts, and everyday products. Enjoy festive discounts, bank offers up to ₹3,000, and special seasonal promotions across popular categories. These Christmas Deals include budget-friendly gifts under ₹1,999, clothing, accessories, and outdoor essentials for everyone on your list. Verified offers are available in Dec 2026 and help shoppers save more while completing their holiday purchases before the festive sale ends.
              </p>
            </div>

            {/* Right: Hero Image */}
            <div className="relative rounded-[28px] overflow-hidden shadow-xl min-h-[260px]">
              <img
                src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796382763/christmas-offers.webp"
                alt="Christmas 2026 Deals & Offers"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* ── Main Layout: Sidebar + Offers Section ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
          {/* Left Sidebar */}
          <aside className="space-y-6">
            {/* Christmas Offers Brand Filter */}
            <div className="bg-white rounded-[24px] border border-gray-100 p-5 shadow-sm space-y-2">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                <Sparkles className="w-4 h-4 text-[#056BFA]" />
                <h4 className="text-gray-900 font-black text-sm">Christmas Offers</h4>
              </div>

              <button
                onClick={() => handleStoreFilter(null)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors",
                  selectedStore === null
                    ? "bg-[#056BFA] text-white"
                    : "text-gray-700 hover:bg-gray-50 hover:text-[#056BFA]"
                )}
              >
                All Brands
              </button>

              {uniqueStores.map(store => (
                <button
                  key={store.name}
                  onClick={() => handleStoreFilter(store.name)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors",
                    selectedStore === store.name
                      ? "bg-[#056BFA] text-white"
                      : "text-gray-700 hover:bg-gray-50 hover:text-[#056BFA]"
                  )}
                >
                  <img
                    src={store.logo}
                    alt={store.name}
                    className={cn("h-5 w-auto max-w-[60px] object-contain", selectedStore === store.name && "brightness-0 invert")}
                  />
                  <span>{store.name}</span>
                </button>
              ))}
            </div>

            {/* Newsletter Subscribe Card */}
            <div className="bg-gradient-to-b from-[#eef6ff] to-white rounded-[24px] border border-blue-100 p-6 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-blue-100 text-[#056BFA] flex items-center justify-center">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-gray-900 font-black text-base">Never Miss a Festival Deal!</h4>
                <p className="text-gray-500 font-medium text-xs mt-1 leading-relaxed">
                  Get the latest offers, deals, and holiday updates delivered directly to your inbox.
                </p>
              </div>

              {newsletterSubscribed ? (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-emerald-800 text-xs font-bold">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  You are all set for holiday deal alerts!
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

            {/* More Stores Section (2 columns grid, 6 stores, Visit button, View More Stores at bottom) */}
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
          <section ref={offersRef} className="space-y-6">
            <div className="flex items-center gap-2.5 pb-2">
              <div className="w-7 h-7 rounded-xl bg-blue-50 text-[#056BFA] flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900">Top Christmas Offers</h2>
                <p className="text-gray-500 text-xs font-semibold">
                  {selectedStore
                    ? `${visibleOffers.length} offer${visibleOffers.length !== 1 ? "s" : ""} from ${selectedStore}`
                    : "Handpicked Christmas deals from top brands to help you save more this festive season."}
                </p>
              </div>
            </div>

            {/* Offers List */}
            <div className="space-y-5">
              {visibleOffers.map((offer) => {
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

        {/* ── Overview & Savings Stack Grid Section ── */}
<section className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 items-start">
  {/* Left: Main Editorial & Gift Ideas Content */}
  <div className="bg-white rounded-[32px] p-6 md:p-10 border border-gray-100 shadow-sm space-y-6 text-justify">
    <div className="border-l-4 border-[#056BFA] pl-3">
      <span className="text-[10px] font-black uppercase tracking-widest text-[#056BFA]">
        Christmas 2026 Overview
      </span>
      <h2 className="text-2xl font-black text-gray-900 mt-1">
        Christmas 2026: Find the Best Gifts, Deals &amp; Holiday Savings
      </h2>
    </div>

    <p className="text-gray-600 text-sm leading-relaxed">
      Christmas is the perfect time to celebrate, exchange gifts, and make memories with family and friends. From thoughtful presents and festive decorations to fashion, electronics, beauty products, and home essentials, the holiday shopping season brings plenty of opportunities to find something special.
    </p>

    <p className="text-gray-600 text-sm leading-relaxed">
      Whether you&apos;re shopping for your loved ones or getting your home ready for the celebrations, CouponsBit helps you discover Christmas gift ideas, popular brands, holiday deals, and discount codes in one place. Explore exciting offers for Christmas 2026 and make your festive shopping more rewarding.
    </p>

    <div className="pt-2 space-y-4">
      <h3 className="text-xl font-black text-gray-900">
        Christmas Gift Ideas for Everyone
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">
        Finding the right Christmas present becomes easier when you know where to look. Whether you&apos;re shopping for family, friends, your partner, or colleagues, explore gift ideas that suit different interests and personalities.
      </p>

      <ul className="space-y-3 text-sm text-gray-600 text-left">
        <li className="flex items-start gap-3">
          <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 shrink-0" />
          <div>
            <strong className="text-gray-900">Christmas Gifts for Her:</strong> Explore jewellery, handbags, beauty products, fragrances, fashion accessories, and personalised presents.
          </div>
        </li>
        <li className="flex items-start gap-3">
          <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 shrink-0" />
          <div>
            <strong className="text-gray-900">Christmas Gifts for Him:</strong> Find watches, grooming kits, electronics, wallets, clothing, and everyday essentials.
          </div>
        </li>
        <li className="flex items-start gap-3">
          <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 shrink-0" />
          <div>
            <strong className="text-gray-900">Christmas Gifts for Kids:</strong> Discover toys, games, books, creative kits, and fun accessories that make Christmas exciting for children.
          </div>
        </li>
        <li className="flex items-start gap-3">
          <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 shrink-0" />
          <div>
            <strong className="text-gray-900">Christmas Gifts for Couples:</strong> Consider matching accessories, personalised keepsakes, home décor, and experience-based gifts.
          </div>
        </li>
        <li className="flex items-start gap-3">
          <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 shrink-0" />
          <div>
            <strong className="text-gray-900">Christmas Gifts for Family and Friends:</strong> Choose thoughtful presents such as lifestyle products, kitchen essentials, accessories, and festive hampers.
          </div>
        </li>
      </ul>
    </div>
  </div>

  {/* Right: Christmas Savings Stack Card */}
  <div className="bg-white rounded-[32px] p-6 md:p-8 border border-gray-100 shadow-sm space-y-5">
    <div className="flex items-center gap-2">
      <TrendingUp className="w-5 h-5 text-[#056BFA]" />
      <h3 className="text-lg font-black text-gray-900">Christmas Savings Stack</h3>
    </div>
    <p className="text-gray-500 text-xs font-medium leading-relaxed">
      Combine early-December sales, store loyalty rewards, and coupons for maximum holiday savings.
    </p>

    {/* 3 Step Stack */}
    <div className="space-y-3">
      <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
        <div>
          <div className="text-xs font-black text-gray-900">1. Early-December Sale</div>
          <div className="text-[11px] text-gray-500 font-medium">Full Selection &amp; Pre-Clearance</div>
        </div>
        <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black">
          ✓
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
        <div>
          <div className="text-xs font-black text-gray-900">2. Free Shipping Window</div>
          <div className="text-[11px] text-gray-500 font-medium">No Minimums &amp; Member Perks</div>
        </div>
        <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black">
          ✓
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
        <div>
          <div className="text-xs font-black text-gray-900">3. CouponsBit Verified Code</div>
          <div className="text-[11px] text-gray-500 font-medium">Extra Verified Savings</div>
        </div>
        <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black">
          ✓
        </div>
      </div>
    </div>

    {/* Combinable footer */}
    <div className="pt-2 flex items-center justify-between border-t border-gray-100">
      <span className="text-xs font-bold text-gray-700">Combinable?</span>
      <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
        Yes, select items
      </span>
    </div>
  </div>
</section>

{/* ── Shopping Categories, Deals & FAQ Section ── */}
<section className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 items-start">
  {/* Left: Categories, Holiday Deals & Rewarding Shopping */}
  <div className="bg-white rounded-[32px] p-6 md:p-10 border border-gray-100 shadow-sm space-y-6">
    <div className="border-l-4 border-[#056BFA] pl-3">
      <span className="text-[10px] font-black uppercase tracking-widest text-[#056BFA]">
        Seasonal Shopping Guide
      </span>
      <h3 className="text-2xl font-black text-gray-900 mt-1">
        Explore Christmas Shopping Categories
      </h3>
    </div>

    <p className="text-gray-600 text-sm leading-relaxed">
      Christmas shopping is not limited to gifts. It&apos;s also the time to refresh your wardrobe, decorate your home, upgrade your gadgets, and prepare for holiday gatherings.
    </p>

    <ul className="space-y-4 text-sm text-gray-600">
      <li className="flex items-start gap-3">
        <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 shrink-0" />
        <div>
          <strong className="text-gray-900">Fashion and Accessories:</strong> Shop for winter clothing, footwear, handbags, watches, and accessories for festive occasions and everyday wear.
        </div>
      </li>
      <li className="flex items-start gap-3">
        <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 shrink-0" />
        <div>
          <strong className="text-gray-900">Electronics and Gadgets:</strong> Explore smartphones, headphones, smartwatches, gaming accessories, speakers, and other popular tech gifts.
        </div>
      </li>
      <li className="flex items-start gap-3">
        <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 shrink-0" />
        <div>
          <strong className="text-gray-900">Beauty and Personal Care:</strong> Discover skincare sets, makeup collections, fragrances, grooming essentials, and self-care products.
        </div>
      </li>
      <li className="flex items-start gap-3">
        <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 shrink-0" />
        <div>
          <strong className="text-gray-900">Home and Kitchen:</strong> Get your home Christmas-ready with decorative accessories, lighting, kitchen appliances, furniture, and festive essentials.
        </div>
      </li>
      <li className="flex items-start gap-3">
        <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 shrink-0" />
        <div>
          <strong className="text-gray-900">Toys and Games:</strong> Find board games, educational toys, gaming products, and creative activities for children and families.
        </div>
      </li>
      <li className="flex items-start gap-3">
        <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 shrink-0" />
        <div>
          <strong className="text-gray-900">Travel and Experiences:</strong> Explore travel deals, hotel offers, and experience-based gifts for those who prefer making memories over receiving material presents.
        </div>
      </li>
    </ul>

    <div className="space-y-8 text-gray-600 font-normal leading-relaxed">
  
  <div className="space-y-4">
    <h3 className="text-2xl font-black text-black">
      Christmas Holiday Deals and Discounts 2026
    </h3>
    <p>
      The Christmas shopping season is a great time to look for special promotions across popular brands. From fashion and electronics to beauty, lifestyle, eyewear, sportswear, and home essentials, retailers introduce holiday promotions and seasonal discounts.
    </p>
    <p>
      Here are some Christmas 2026 offers worth exploring on CouponsBit.
    </p>
  </div>

  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
    <h3 className="text-xl font-black text-[#056bfa]">
      1. Fytoo Christmas Sale – Save on Eyewear
    </h3>
    <h3 className="text-base font-black text-black">
      Christmas Special Offers
    </h3>
    <ul className="list-disc pl-6 space-y-2 text-slate-700">
      <li>30% off selected High-Index Lenses</li>
      <li>20% off selected Gilded Lenses</li>
      <li>Extra 15% off orders over $90</li>
    </ul>
    <p>
      Use promo code XMAS15 to get an additional 15% off qualifying orders above $90.
    </p>
    <p>
      Explore selected high-index and gilded lens options during the Christmas promotion. The high-index lens promotion runs until December 30.
    </p>
    <p className="font-semibold text-[#056bfa]">
      Check out Fytoo Christmas deals and promo codes to explore the available offers.
    </p>
  </div>

  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
    <h3 className="text-xl font-black text-[#056bfa]">
      2. Factor Christmas Offer – 50% Off Your First Box
    </h3>
    <h3 className="text-base font-black text-black">
      Christmas Special Offer: 50% Off + Free Daily Greens
    </h3>
    <p>
      Make the holiday season a little easier with Factor&apos;s meal subscription offer.
    </p>
    <ul className="list-disc pl-6 space-y-2 text-slate-700">
      <li>Get 50% off your first Factor box.</li>
      <li>Receive one free 3-pack of Daily Greens per box with an active subscription.</li>
      <li>The free Daily Greens offer is available while supplies last.</li>
    </ul>
    <p>
      Use code CB50FG at checkout.
    </p>
    <p>
      This offer is worth considering if you want convenient, chef-prepared meals during the busy holiday season.
    </p>
    <p className="font-semibold text-[#056bfa]">
      Explore Factor coupon codes and Christmas offers.
    </p>
  </div>

  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
    <h3 className="text-xl font-black text-[#056bfa]">
      3. OutIn Christmas Sale – Gifts for Coffee Lovers
    </h3>
    <h3 className="text-base font-black text-black">
      Christmas Special Offers
    </h3>
    <p>
      If someone on your Christmas list loves coffee, OutIn&apos;s holiday offers are worth checking out.
    </p>
    <ul className="list-disc pl-6 space-y-2 text-slate-700">
      <li>20% off coffee machines: Save on selected coffee machines.</li>
      <li>15% off accessories: Get discounts on qualifying coffee accessories.</li>
      <li>Up to 15% off gift sets: Explore exclusive coffee gift bundles.</li>
    </ul>
    <p>
      Whether you&apos;re upgrading your coffee setup or buying a present for someone who enjoys brewing their own coffee, these offers make Christmas shopping more rewarding.
    </p>
    <p className="font-semibold text-[#056bfa]">
      Explore OutIn Christmas deals and discounts.
    </p>
  </div>

  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
    <h3 className="text-xl font-black text-[#056bfa]">
      4. ANTA Christmas Deals – Up to 60% Off
    </h3>
    <h3 className="text-base font-black text-black">
      Christmas Special Offers
    </h3>
    <p>
      Give sportswear and footwear enthusiasts something they can actually use. ANTA&apos;s Christmas promotion includes discounts on selected apparel, shoes, and accessories.
    </p>
    <ul className="list-disc pl-6 space-y-2 text-slate-700">
      <li>Up to 60% off selected holiday products.</li>
      <li>Extra 15% off orders of $150 or more.</li>
      <li>Extra 20% off orders of $250 or more.</li>
      <li>Extra 25% off orders of $350 or more.</li>
    </ul>
    <p>
      These spend-based discounts are particularly useful when shopping for multiple gifts or refreshing your activewear collection.
    </p>
    <p className="font-semibold text-[#056bfa]">
      Explore ANTA Christmas offers and promo codes.
    </p>
  </div>

  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
    <h3 className="text-xl font-black text-[#056bfa]">
      5. Decathlon Christmas Sale – Enjoy Up to 70% Off
    </h3>
    <h3 className="text-base font-black text-black">
      Christmas and New Year Special Offers
    </h3>
    <p>
      Make this Christmas more active with Decathlon&apos;s festive shopping offers. Whether you&apos;re shopping for sports enthusiasts, preparing for winter adventures, or planning to kick-start your fitness goals in the New Year, Decathlon has something for everyone.
    </p>
    <p>
      Explore these exciting seasonal offers:
    </p>
    <ul className="list-disc pl-6 space-y-2 text-slate-700">
      <li>Gifting Joy: Discover Christmas gifting options with up to 70% off.</li>
      <li>Complete Your Winter Kit: Shop winter essentials and get up to 70% off.</li>
      <li>Discover the Joy of Sports: Explore sportswear, equipment, and accessories with up to 70% off.</li>
      <li>New Year Resolution: Get ready for your fitness goals with up to 70% off.</li>
    </ul>
    <p>
      From winter clothing and sports accessories to fitness essentials, explore Decathlon&apos;s seasonal offers and make your holiday shopping more rewarding.
    </p>
    <p className="font-semibold text-[#056bfa]">
      Explore Decathlon&apos;s Christmas offers.
    </p>
  </div>

  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
    <h3 className="text-xl font-black text-[#056bfa]">
      6. Jackery Christmas Deals – Gifts for Power and Outdoor Enthusiasts
    </h3>
    <h3 className="text-base font-black text-black">
      Christmas Special Offers
    </h3>
    <p>
      Looking for something practical and different this Christmas? Jackery&apos;s holiday campaign features portable power solutions, solar generators, and promotional rewards.
    </p>
    <p>
      Here are some offers to explore:
    </p>
    <ul className="list-disc pl-6 space-y-2 text-slate-700">
      <li>5% off orders over $1,500: Participate in the Holiday Wishlist campaign to receive a qualifying 5% coupon.</li>
      <li>Win gift cards worth up to $1,000: The campaign also features $500 and $200 gift card prizes. Eligible entrants get a 5% coupon.</li>
      <li>HomePower 3600 Plus: Get the solar generator at a promotional price of $2,729.</li>
      <li>FridgeGuard + Battery Pack: Explore the discounted combination at $1,359.</li>
    </ul>
    <p>
      The featured power products include warranty coverage and financing options on qualifying purchases. Check the applicable terms before ordering.
    </p>
    <p className="font-semibold text-[#056bfa]">
      Explore Jackery Christmas deals and discount offers.
    </p>
  </div>

</div>

    <div className="pt-4 border-t border-gray-100 space-y-4">
      <h3 className="text-xl font-black text-gray-900">
        Christmas Holiday Deals and Discounts 2026
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">
        The Christmas shopping season is a great time to look for special promotions across popular brands. From fashion and electronics to beauty, lifestyle, and home essentials, many retailers introduce holiday promotions and seasonal discounts.
      </p>
      <p className="text-gray-600 text-sm leading-relaxed">
        At CouponsBit, you can explore available Christmas deals, verified coupon codes, promo codes, and brand-specific discounts to make your holiday shopping more affordable.
      </p>
      <p className="text-gray-600 text-sm leading-relaxed">
        Before completing your purchase, check the available offers on CouponsBit and review their terms, minimum order requirements, eligible products, and expiry dates. Applying the right discount code at checkout can help you save on gifts and other Christmas essentials.
      </p>
    </div>

    <div className="pt-4 border-t border-gray-100 space-y-4">
      <h3 className="text-xl font-black text-gray-900">
        Make Christmas 2026 Shopping More Rewarding with CouponsBit
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">
        From finding the perfect Christmas gift to preparing for festive celebrations, holiday shopping can involve several purchases. CouponsBit makes it easier to discover savings opportunities across different shopping categories and popular US brands.
      </p>
      <p className="text-gray-600 text-sm leading-relaxed">
        Explore the latest Christmas offers, compare available discounts, and use eligible promo codes before checking out. Whether you&apos;re shopping early or completing your last-minute Christmas purchases, make every order count.
      </p>
      <p className="text-gray-600 text-sm leading-relaxed">
        Celebrate the season, find thoughtful gifts, and enjoy more holiday savings with CouponsBit this Christmas 2026!
      </p>
    </div>
  </div>

  {/* Right: Collapsible Accordion FAQs */}
  <div className="bg-white rounded-[32px] p-6 md:p-8 border border-gray-100 shadow-sm space-y-4">
    <div className="flex items-center gap-2 mb-2">
      <HelpCircle className="w-5 h-5 text-[#056BFA]" />
      <h3 className="text-lg font-black text-gray-900">Christmas FAQ 2026</h3>
    </div>

    <div className="space-y-2.5">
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
              <div className="p-4 pt-1 bg-white text-xs text-gray-600 font-medium leading-relaxed border-t border-gray-100">
                {faq.a}
              </div>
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
