"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Calendar,
  CheckCircle,
  Copy,
  Share2,
  Bookmark,
  ArrowRight,
  Lightbulb,
  MessageCircle,
  Twitter,
  Facebook,
  Link as LinkIcon,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingShareButton } from "@/components/FloatingShareButton";

export default function ArticleInteractive() {
  const [showToast, setShowToast] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const sections = [
    { id: "best-offers", title: "Best Christmas 2026 Offers" },
    { id: "fytoo", title: "Fytoo Christmas Sale" },
    { id: "factor", title: "Factor Christmas Offer" },
    { id: "outin", title: "OutIn Christmas Sale" },
    { id: "anta", title: "ANTA Christmas Sale" },
    { id: "jackery", title: "Jackery Christmas Deals" },
    { id: "explore-more", title: "Explore More Deals" },
  ];

  const popularStores = [
    { name: "Fytoo", href: "/stores/fytoo-discount-code", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782114026/fytoo-logo_pp9aoo.webp", deal: "Up to 30% OFF" },
    { name: "Factor75", href: "/stores/factor75-discount-code", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782288848/factor75-coupon-code_a7lrym.webp", deal: "50% Off First Box" },
    { name: "OutIn", href: "/stores/outln-promo-code", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796889554/outln-logo.webp", deal: "Up to 20% OFF" },
    { name: "ANTA", href: "/stores/anta-promo-code", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904710/anta-logo.webp", deal: "Up to 60% OFF" },
    { name: "Jackery", href: "/stores/jackery-promo-code", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904960/jackery-logo.webp", deal: "5% Off + Gift Cards" },
  ];

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#056bfa] selection:text-white">

      {/* Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#056bfa] z-[60] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar />

      {/* Toast */}
      {showToast && (
        <div className="fixed top-[80px] right-4 z-[70] bg-white rounded-2xl shadow-2xl border border-[#f0f0f0] px-[18px] py-[12px] flex items-center gap-[10px] animate-in slide-in-from-right duration-300">
          <CheckCircle className="w-[18px] h-[18px] text-[#22c55e]" />
          <span className="text-black font-bold text-sm">Copied!</span>
        </div>
      )}

      {/* Breadcrumb */}
      <div className="bg-white border-b border-[#f0f0f0] mt-24">
        <div className="container mx-auto px-4 lg:px-0 max-w-7xl py-3 flex items-center gap-2">
          <Link href="/" className="text-[#056bfa] text-sm hover:underline">Home</Link>
          <ChevronRight className="w-[14px] h-[14px] text-gray-400" />
          <Link href="/blog" className="text-[#056bfa] text-sm hover:underline">Blog</Link>
          <ChevronRight className="w-[14px] h-[14px] text-gray-400" />
          <span className="text-gray-700 text-sm font-medium truncate max-w-[200px]">Christmas 2026 Deals</span>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-0 max-w-7xl py-10">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* LEFT COLUMN — Article */}
          <article className="w-full lg:w-[65%]">

            {/* Post Header */}
            <header className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-red-100 text-red-600 rounded-full text-[10px] font-bold px-3.5 py-1 tracking-wider uppercase">DEAL ALERTS</span>
                <div className="flex items-center gap-1.5 grayscale opacity-60">
                  <Clock className="w-[13px] h-[13px] text-gray-500" />
                  <span className="text-gray-500 text-[11px]">4 min read</span>
                </div>
                <div className="flex items-center gap-1.5 grayscale opacity-60">
                  <Calendar className="w-[13px] h-[13px] text-gray-500" />
                  <span className="text-gray-500 text-[11px]">December 15, 2026</span>
                </div>
              </div>

              <h1 className="text-black font-extrabold text-3xl md:text-4xl leading-tight mb-6">
                Christmas 2026 Deals: Best Holiday Offers and Promo Codes from Top Brands
              </h1>

              <div className="rounded-2xl overflow-hidden w-full h-[220px] md:h-[420px]">
                <img
                  src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797330379/CouponsBit_Christmas_Deals_Banner.webp"
                  alt="Christmas 2026 Deals: Best Holiday Offers and Promo Codes from Top Brands"
                  className="w-full h-full object-cover"
                  width={1200}
                  height={630}
                />
              </div>
              <p className="text-gray-400 text-[11px] text-center italic mt-2">
                Featured Christmas 2026 deals from Fytoo, Factor, OutIn, ANTA, and Jackery.
              </p>

              {/* Pull quote */}
              <div className="mt-8 mb-8 border-l-4 border-[#056bfa] bg-[#e8f6f8] rounded-r-2xl p-5 md:p-6">
                <p className="text-[#056bfa] font-medium text-lg italic leading-relaxed">
                  "Christmas shopping doesn't have to mean paying full price — several top brands are rolling out limited-time promotions you can still catch before the season ends."
                </p>
              </div>
            </header>

            {/* Article Body */}
            <div className="text-[#4b5563] text-base leading-[1.8] font-inter">

              <p className="mb-5">
                Christmas shopping doesn't have to mean paying full price. With the holiday season in full swing, several brands are rolling out limited-time promotions on eyewear, meal subscriptions, coffee machines, sportswear, and portable power solutions.
              </p>
              <p className="mb-5">
                If you're still checking off your Christmas shopping list, CouponsBit brings together some of the featured Christmas 2026 deals worth exploring. From 50% off your first Factor box to up to 60% off selected ANTA products, here are the latest brand offers to check out before the holiday promotions end.
              </p>

              {/* H2: Best Christmas 2026 Offers */}
              <h2 id="best-offers" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-6">
                <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                Best Christmas 2026 Offers from Popular Brands
              </h2>

              {/* H3: Fytoo */}
              <h3 id="fytoo" className="text-black font-bold text-xl mt-8 mb-3">
                1. Fytoo Christmas Sale: Save Up to 30% on Selected Eyewear
              </h3>
              <p className="mb-4">
                Looking for a practical Christmas upgrade? Fytoo's holiday promotion brings discounts on selected eyewear options, making it a good opportunity to explore new lenses and styles.
              </p>
              <p className="mb-2 font-semibold text-black">Here are the featured Fytoo Christmas deals:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li><strong>30% off selected High-Index Lenses</strong></li>
                <li><strong>20% off selected Gilded Lenses</strong></li>
                <li><strong>Extra 15% off orders over $90</strong> with promo code <strong>XMAS15</strong></li>
              </ul>
              <p className="mb-4">
                The High-Index Lens promotion runs through December 30, 2026. If you're planning a larger order, enter XMAS15 at checkout to claim the additional discount on qualifying purchases over $90.
              </p>
              <p className="mb-6">
                Explore <Link href="/stores/fytoo-discount-code" className="text-[#056bfa] font-semibold hover:underline">Fytoo Christmas Deals and Promo Codes</Link>.
              </p>

              {/* H3: Factor */}
              <h3 id="factor" className="text-black font-bold text-xl mt-8 mb-3">
                2. Factor Christmas Offer: Get 50% Off Your First Box + Free Daily Greens
              </h3>
              <p className="mb-4">
                Holiday preparations can leave little time for everyday meal planning. Factor's Christmas promotion offers a convenient option for people interested in chef-prepared meals delivered to their door.
              </p>
              <p className="mb-2 font-semibold text-black">Here's what you can get:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li><strong>50% off your first Factor box</strong></li>
                <li>One free 3-pack of Daily Greens per box with an active subscription.</li>
                <li>Free Daily Greens available while supplies last.</li>
              </ul>
              <p className="mb-4">
                Use the exclusive CouponsBit code <strong>CB50FG</strong> at checkout to claim the offer.
              </p>
              <p className="mb-4">
                The promotion is worth exploring if you're considering a meal subscription during the busy holiday season. Remember that the free Daily Greens promotion is subject to availability and active subscription requirements.
              </p>
              <p className="mb-6">
                Explore <Link href="/stores/factor75-discount-code" className="text-[#056bfa] font-semibold hover:underline">Factor Coupon Codes and Christmas Deals</Link>.
              </p>

              {/* H3: OutIn */}
              <h3 id="outin" className="text-black font-bold text-xl mt-8 mb-3">
                3. OutIn Christmas Sale: Save Up to 20% on Coffee Machines
              </h3>
              <p className="mb-4">
                For coffee enthusiasts, OutIn's Christmas promotion brings savings on coffee machines, accessories, and selected holiday gift sets.
              </p>
              <p className="mb-2 font-semibold text-black">The featured offers include:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li><strong>20% off selected coffee machines</strong></li>
                <li><strong>15% off qualifying accessories</strong></li>
                <li><strong>Up to 15% off selected gift sets</strong></li>
              </ul>
              <p className="mb-4">
                Whether you're upgrading your home coffee setup or looking for a gift for someone who enjoys brewing coffee, these seasonal discounts are worth checking out.
              </p>
              <p className="mb-6">
                Explore <Link href="/christmas-offers" className="text-[#056bfa] font-semibold hover:underline">OutIn Christmas Deals and Discounts</Link>.
              </p>

              {/* H3: ANTA */}
              <h3 id="anta" className="text-black font-bold text-xl mt-8 mb-3">
                4. ANTA Christmas Sale: Get Up to 60% Off Selected Products
              </h3>
              <p className="mb-4">
                ANTA's Christmas promotion brings seasonal discounts on selected sportswear, footwear, and accessories. It's an opportunity to explore activewear deals for runners, basketball enthusiasts, and anyone looking to refresh their athletic wardrobe.
              </p>
              <p className="mb-2 font-semibold text-black">Here's a closer look at the offers:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li><strong>Up to 60% off</strong> selected holiday products.</li>
                <li><strong>Extra 15% off</strong> orders of $150 or more.</li>
                <li><strong>Extra 20% off</strong> orders of $250 or more.</li>
                <li><strong>Extra 25% off</strong> orders of $350 or more.</li>
              </ul>
              <p className="mb-4">
                The additional discounts are based on qualifying order values, making them particularly relevant for shoppers purchasing multiple items.
              </p>
              <p className="mb-6">
                Explore <Link href="/stores/anta-promo-code" className="text-[#056bfa] font-semibold hover:underline">ANTA Christmas Promo Codes and Deals</Link>.
              </p>

              {/* H3: Jackery */}
              <h3 id="jackery" className="text-black font-bold text-xl mt-8 mb-3">
                5. Jackery Christmas Deals: Save on Portable Power Solutions
              </h3>
              <p className="mb-4">
                If you're looking for something beyond traditional holiday presents, Jackery's Christmas campaign features portable power solutions and promotional rewards.
              </p>
              <p className="mb-2 font-semibold text-black">Here are the featured offers:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li><strong>5% off orders over $1,500:</strong> Eligible participants in the Holiday Wishlist campaign can receive a qualifying 5% coupon.</li>
                <li><strong>Win gift cards worth up to $1,000:</strong> The campaign also features $500 and $200 gift card prizes.</li>
                <li><strong>HomePower 3600 Plus:</strong> Featured at a promotional price of $2,729.</li>
                <li><strong>FridgeGuard + Battery Pack:</strong> Available at a promotional price of $1,359.</li>
              </ul>
              <p className="mb-4">
                The listed power products also feature warranty coverage and financing options on qualifying purchases. Check the applicable campaign conditions, product availability, and regional eligibility before ordering.
              </p>
              <p className="mb-6">
                Explore <Link href="/stores/jackery-promo-code" className="text-[#056bfa] font-semibold hover:underline">Jackery Christmas Promo Codes and Deals</Link>.
              </p>

              {/* H2: Explore More */}
              <h2 id="explore-more" className="flex items-center text-black font-extrabold text-2xl mt-12 mb-4">
                <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                Explore More Christmas 2026 Deals with CouponsBit
              </h2>
              <p className="mb-5">
                From eyewear and meal subscriptions to coffee machines, sportswear, and portable power solutions, this year's featured Christmas promotions offer several ways to shop across different product categories.
              </p>
              <p className="mb-5">
                Before placing an order, check the available offers on CouponsBit, review minimum purchase requirements, and confirm whether a promo code applies to your selected products. Some promotions have limited availability or specific eligibility conditions.
              </p>
              <p className="mb-5">
                Visit the <Link href="/christmas-offers" className="text-[#056bfa] font-semibold hover:underline">CouponsBit Christmas Offers page</Link> to explore the featured brand deals and make the most of the remaining Christmas shopping season.
              </p>

            </div>

            {/* Tags */}
            <div className="mt-12 flex flex-wrap items-center gap-2">
              <span className="text-[#6b7280] font-medium text-sm mr-1">Tags:</span>
              {["Christmas 2026 Deals", "Holiday Offers", "Promo Codes", "Christmas Sale", "Holiday Discounts"].map((tag, i) => (
                <span key={i} className="bg-[#f5f5f5] text-[#4b5563] text-[11px] font-medium rounded-full px-4 py-1.5 hover:bg-[#e8f6f8] hover:text-[#056bfa] transition-colors duration-300 cursor-pointer">
                  {tag}
                </span>
              ))}
            </div>

            {/* Share */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="text-[#6b7280] font-medium text-sm mr-1">Share this article:</span>
              <button type="button" onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(document.title + " " + window.location.href)}`, "_blank", "noopener,noreferrer")} className="bg-[#25D366] text-white rounded-full px-[18px] py-[8px] font-bold text-[11px] flex items-center gap-2 hover:shadow-lg transition-all">
                <MessageCircle className="w-4 h-4 fill-white" /> Share on WhatsApp
              </button>
              <button type="button" onClick={() => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(document.title)}`, "_blank", "noopener,noreferrer")} className="bg-black text-white rounded-full px-[18px] py-[8px] font-bold text-[11px] flex items-center gap-2 hover:shadow-lg transition-all">
                <Twitter className="w-3.5 h-3.5 fill-white" /> Share on Twitter
              </button>
              <button type="button" onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, "_blank", "noopener,noreferrer")} className="bg-[#1877F2] text-white rounded-full px-[18px] py-[8px] font-bold text-[11px] flex items-center gap-2 hover:shadow-lg transition-all">
                <Facebook className="w-4 h-4 fill-white" /> Share on Facebook
              </button>
              <button onClick={() => copyToClipboard(typeof window !== "undefined" ? window.location.href : "")} className="bg-[#f5f5f5] text-[#374151] rounded-full px-[18px] py-[8px] font-bold text-[11px] flex items-center gap-2 hover:bg-[#e8f6f8] transition-all">
                <LinkIcon className="w-3.5 h-3.5" /> Copy Link
              </button>
            </div>

          </article>

          {/* RIGHT SIDEBAR */}
          <aside className="w-full lg:w-[35%] space-y-8">

            {/* Table of Contents */}
            <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm sticky top-28">
              <h3 className="text-black font-black text-base mb-5 uppercase tracking-widest">In This Article</h3>
              <ul className="space-y-3">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="flex items-center gap-2 text-[#4b5563] text-sm font-medium hover:text-[#056bfa] transition-colors group">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#056bfa] opacity-40 group-hover:opacity-100 transition-opacity shrink-0"></span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Stores */}
            <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
              <h3 className="text-black font-black text-base mb-5 uppercase tracking-widest">Featured Stores</h3>
              <div className="space-y-4">
                {popularStores.map((store, i) => (
                  <Link key={i} href={store.href} className="flex items-center gap-3 group hover:bg-[#f8f8f8] rounded-2xl p-2 -mx-2 transition-colors">
                    <div className="w-10 h-10 rounded-xl border border-[#f0f0f0] flex items-center justify-center bg-white overflow-hidden shrink-0">
                      <img src={store.logo} alt={store.name} className="w-8 h-8 object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-black font-bold text-sm leading-none">{store.name}</p>
                      <p className="text-[#056bfa] text-[11px] font-bold mt-0.5">{store.deal}</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#056bfa] transition-colors shrink-0" />
                  </Link>
                ))}
              </div>
              <Link href="/christmas-offers" className="mt-6 block text-center text-[#056bfa] font-black text-[11px] uppercase tracking-widest hover:underline">
                View All Christmas Deals →
              </Link>
            </div>

          </aside>

        </div>
      </div>

      {/* Continue Reading — full width section */}
      <section className="bg-white border-t border-[#f0f0f0] py-16 mt-10">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Heading with decorative lines */}
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="flex-1 h-px bg-[#f0f0f0] max-w-[180px]"></div>
            <h2 className="text-2xl md:text-3xl font-black text-black whitespace-nowrap">
              Continue <span className="text-[#056bfa]">Reading</span>
            </h2>
            <div className="flex-1 h-px bg-[#f0f0f0] max-w-[180px]"></div>
          </div>
          <p className="text-center text-gray-500 text-sm mb-10">
            Discover more shopping guides, coupon tips, and seasonal savings from CouponsBit.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                href: "/blog/christmas-gift-ideas-2026",
                image: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796986478/Christmas_2026_Gift_Ideas_for_Everyone_on_Your_List.webp",
                alt: "Christmas Gift Ideas 2026",
                date: "DECEMBER 11, 2026",
                readTime: "5 MIN READ",
                title: "Christmas Gift Ideas 2026: Best Presents for Everyone on Your List",
                desc: "Looking for the perfect Christmas gift? Explore gift ideas for parents, partners, kids, friends, and coworkers with options for every budget.",
              },
              {
                href: "/blog/black-friday-2026-us-shopping-trends",
                image: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796370602/black-friday-2026-us-shopping-trends.webp",
                alt: "Black Friday 2026: US Shopping Trends and Insights",
                date: "DECEMBER 4, 2026",
                readTime: "8 MIN READ",
                title: "Black Friday 2026: US Shopping Trends and Insights",
                desc: "Explore Black Friday 2026 US sales, popular shopping categories, AI-driven retail trends and changing consumer behaviour.",
              },
              {
                href: "/blog/reasons-to-shop-black-friday-sale",
                image: "https://res.cloudinary.com/zzlsqavg/image/upload/v1794915843/reasons-to-shop-black-friday-sale.webp",
                alt: "Top 5 Reasons to Shop During the Black Friday Sale",
                date: "NOVEMBER 17, 2026",
                readTime: "6 MIN READ",
                title: "Top 5 Reasons to Shop During the Black Friday Sale",
                desc: "Discover 5 reasons to shop during the Black Friday sale in the US. Find seasonal deals, save on gifts, compare prices, and use promo codes.",
              },
            ].map((post, i) => (
              <Link
                key={i}
                href={post.href}
                className="bg-white rounded-2xl border border-[#f0f0f0] shadow-sm overflow-hidden hover:shadow-md hover:border-[#056bfa] transition-all duration-300 group flex flex-col"
              >
                <div className="w-full h-[200px] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-gray-400 text-[11px] font-bold mb-3 flex items-center gap-1.5">
                    <span>{post.date}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300 inline-block"></span>
                    <span>{post.readTime}</span>
                  </p>
                  <h3 className="text-black font-black text-base line-clamp-2 leading-snug mb-2">{post.title}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed mb-4 flex-1">{post.desc}</p>
                  <span className="text-[#056bfa] font-black text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    READ MORE <span>›</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FloatingShareButton />
      <Footer />
    </div>
  );
}
