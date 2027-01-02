"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Calendar,
  CheckCircle,
  MessageCircle,
  Twitter,
  Facebook,
  Link as LinkIcon,
  ArrowRight,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingShareButton } from "@/components/FloatingShareButton";

const DECATHLON_AFFILIATE = "https://performance.gotrackier.com/click?campaign_id=4927&pub_id=1015";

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
    { id: "explore-sale", title: "Explore Decathlon Holiday Sale Offers" },
    { id: "winter-jackets", title: "Winter Jackets and Outdoor Clothing" },
    { id: "running-shoes", title: "Running Shoes and Fitness Essentials" },
    { id: "cycling", title: "Cycling Gear and Equipment" },
    { id: "hiking", title: "Hiking and Camping Essentials" },
    { id: "save-more", title: "How to Save More" },
    { id: "shop-with-couponsbit", title: "Shop with CouponsBit" },
  ];

  const popularStores = [
    { name: "Decathlon", href: "/stores/decathlon-promo-code", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/decathlon-logo.webp", deal: "Up to 40% OFF" },
    { name: "Vans", href: "/stores/vans-promo-code", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp", deal: "Up to 50% OFF" },
    { name: "Puma", href: "/stores/puma-promo-code", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp", deal: "Up to 40% OFF" },
    { name: "Hollister", href: "/stores/hollister-promo-code", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp", deal: "Up to 30% OFF" },
    { name: "ANTA", href: "/stores/anta-promo-code", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904710/anta-logo.webp", deal: "Up to 60% OFF" },
  ];

  const saleProducts = [
    { name: "Simond Women's Xplore Hooded Down Jacket", sale: "$85", original: "$119" },
    { name: "Simond Men's Xplore MT100 Hooded Down Jacket", sale: "$85", original: "$119" },
    { name: "Van Rysel RCR Smart Trainer with Zwift Cog and Click", sale: "$700", original: "$999" },
    { name: "Kiprun Kipstorm Lab Carbon Plate Running Shoes", sale: "$245", original: "$350" },
    { name: "Van Rysel Adult RCR Road Cycling Shoes", sale: "$195", original: "$279" },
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
          <span className="text-gray-700 text-sm font-medium truncate max-w-[200px]">Decathlon Winter Sale 2026</span>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-0 max-w-7xl py-10">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* LEFT COLUMN — Article */}
          <article className="w-full lg:w-[65%]">

            {/* Post Header */}
            <header className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-blue-100 text-blue-600 rounded-full text-[10px] font-bold px-3.5 py-1 tracking-wider uppercase">DEAL ALERTS</span>
                <div className="flex items-center gap-1.5 grayscale opacity-60">
                  <Clock className="w-[13px] h-[13px] text-gray-500" />
                  <span className="text-gray-500 text-[11px]">4 min read</span>
                </div>
                <div className="flex items-center gap-1.5 grayscale opacity-60">
                  <Calendar className="w-[13px] h-[13px] text-gray-500" />
                  <span className="text-gray-500 text-[11px]">December 17, 2026</span>
                </div>
              </div>

              <h1 className="text-black font-extrabold text-3xl md:text-4xl leading-tight mb-6">
                Decathlon Winter Sale 2026: Up to 40% OFF on Outdoor Gear &amp; More
              </h1>

              <div className="rounded-2xl overflow-hidden w-full h-[220px] md:h-[420px]">
                <img
                  src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797505607/decathlon-winter-sale-deals.webp"
                  alt="Decathlon Winter Sale 2026: Up to 40% OFF on Outdoor Gear and More"
                  className="w-full h-full object-cover"
                  width={1200}
                  height={630}
                />
              </div>
              <p className="text-gray-400 text-[11px] text-center italic mt-2">
                Decathlon Holiday Sale 2026 — deals on outdoor gear, winter jackets, running shoes, and cycling equipment.
              </p>

              {/* Pull quote */}
              <div className="mt-8 mb-8 border-l-4 border-[#056bfa] bg-[#e8f6f8] rounded-r-2xl p-5 md:p-6">
                <p className="text-[#056bfa] font-medium text-lg italic leading-relaxed">
                  "The Decathlon Winter Sale 2026 offers discounts of up to 40% OFF during its Holiday Sale — with deals on selected products across outdoor, running, and cycling categories."
                </p>
              </div>
            </header>

            {/* Article Body */}
            <div className="text-[#4b5563] text-base leading-[1.8] font-inter">

              <p className="mb-5">
                Winter adventures call for the right gear, whether you are planning a weekend hiking trip, keeping up with your running routine, or getting ready for a cycling adventure. If upgrading your sportswear and outdoor essentials is on your holiday shopping list, the Decathlon Winter Sale 2026 is worth checking out. Decathlon USA is offering discounts of up to 40% OFF during its Holiday Sale, with deals on selected products across several sports and outdoor categories.
              </p>
              <p className="mb-5">
                From insulated jackets and running shoes to hiking backpacks and cycling equipment, shoppers can explore seasonal savings on gear designed for different activities. Before placing your order, check out the latest <Link href="/stores/decathlon-promo-code" className="text-[#056bfa] font-semibold hover:underline">Decathlon deals on CouponsBit</Link> to find available promotions and make your holiday shopping more rewarding.
              </p>

              {/* H2: Explore Decathlon Holiday Sale Offers */}
              <h2 id="explore-sale" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-6">
                <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                Explore Decathlon Holiday Sale Offers
              </h2>
              <p className="mb-5">
                The Decathlon Holiday Sale brings discounts on selected products for outdoor enthusiasts, fitness lovers, and everyday athletes. Whether you need warm layers for colder weather or equipment for your next adventure, there are several categories worth exploring.
              </p>
              <p className="mb-4 font-semibold text-black">Here are some highlights from the current sale:</p>

              {/* Pricing Table */}
              <div className="overflow-x-auto mb-6 rounded-2xl border border-[#f0f0f0] shadow-sm">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="text-left px-5 py-3.5 font-bold rounded-tl-2xl">Decathlon Products</th>
                      <th className="text-center px-5 py-3.5 font-bold">Sale Price</th>
                      <th className="text-center px-5 py-3.5 font-bold rounded-tr-2xl">Previous Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {saleProducts.map((p, i) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#f8faff]"}>
                        <td className="px-5 py-3.5 text-[#374151] font-medium">{p.name}</td>
                        <td className="px-5 py-3.5 text-center text-[#056bfa] font-black">{p.sale}</td>
                        <td className="px-5 py-3.5 text-center text-gray-400 line-through">{p.original}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mb-6 text-sm text-gray-400 italic">
                These are selected sale listings, and product prices and availability may change.
              </p>

              {/* H2: What Can You Shop */}
              <h2 className="flex items-center text-black font-extrabold text-2xl mt-10 mb-6">
                <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                What Can You Shop During the Decathlon Winter Sale?
              </h2>

              {/* H3: Winter Jackets */}
              <h3 id="winter-jackets" className="text-black font-bold text-xl mt-8 mb-3">
                1. Winter Jackets and Outdoor Clothing
              </h3>
              <p className="mb-5">
                Get ready for colder temperatures with insulated down jackets, lightweight puffers, and other outdoor layers. Decathlon's Simond collection features jackets designed for hiking and mountain activities. These options are worth exploring if you need practical winter clothing for outdoor adventures.
              </p>

              {/* H3: Running Shoes */}
              <h3 id="running-shoes" className="text-black font-bold text-xl mt-8 mb-3">
                2. Running Shoes and Fitness Essentials
              </h3>
              <p className="mb-5">
                Keep your fitness goals on track with discounted running footwear. Explore the Kiprun collection, including carbon-plated running shoes designed for performance-focused runners. You can also browse fitness accessories and training essentials for your workout routine.
              </p>

              {/* H3: Cycling */}
              <h3 id="cycling" className="text-black font-bold text-xl mt-8 mb-3">
                3. Cycling Gear and Equipment
              </h3>
              <p className="mb-5">
                Cycling enthusiasts can explore Van Rysel products during the sale. From road cycling shoes to indoor smart trainers, these deals offer an opportunity to upgrade your cycling setup before the new year.
              </p>

              {/* H3: Hiking */}
              <h3 id="hiking" className="text-black font-bold text-xl mt-8 mb-3">
                4. Hiking and Camping Essentials
              </h3>
              <p className="mb-5">
                Planning a winter getaway? Browse hiking backpacks, camping equipment, outdoor clothing, and travel accessories. Decathlon offers products for different experience levels, making it easier to prepare for outdoor activities.
              </p>

              {/* H2: How to Save More */}
              <h2 id="save-more" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-6">
                <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                How to Save More During the Decathlon Holiday Sale?
              </h2>
              <p className="mb-4">Here are a few ways to make your shopping experience more rewarding:</p>
              <ul className="list-disc pl-6 mb-6 space-y-2">
                <li><strong>Check Decathlon coupon codes:</strong> Visit <Link href="/stores/decathlon-promo-code" className="text-[#056bfa] font-semibold hover:underline">CouponsBit</Link> to explore the latest Decathlon promo codes and available offers before checkout.</li>
                <li><strong>Look for discounted products:</strong> Compare original and sale prices to identify worthwhile deals.</li>
                <li><strong>Take advantage of free shipping:</strong> Decathlon US offers free shipping on orders over $49, subject to applicable exclusions.</li>
                <li><strong>Review the return policy:</strong> Eligible purchases come with 30-day free returns, excluding bikes.</li>
              </ul>

              {/* H2: Shop with CouponsBit */}
              <h2 id="shop-with-couponsbit" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-6">
                <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                Shop Decathlon Winter Sale Deals with CouponsBit
              </h2>
              <p className="mb-5">
                The Decathlon Winter Sale 2026 is a great opportunity to prepare for colder weather, upgrade your sports equipment, and get ready for your next outdoor adventure. With discounts of up to 40% on selected products, there are plenty of reasons to explore the ongoing Holiday Sale.
              </p>
              <p className="mb-5">
                Before completing your purchase, visit <Link href="/stores/decathlon-promo-code" className="text-[#056bfa] font-semibold hover:underline">CouponsBit</Link> to check the latest Decathlon coupon codes, promo offers, and seasonal deals. Compare available discounts, choose the gear that suits your needs, and enjoy more rewarding shopping this holiday season!
              </p>

              {/* CTA Button */}
              <div className="mt-6 mb-8">
                <a
                  href={DECATHLON_AFFILIATE}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#056bfa] hover:bg-[#005f91] text-white font-bold px-7 py-3.5 rounded-full shadow-md transition-colors"
                >
                  Shop Decathlon Winter Sale
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

            </div>

            {/* Tags */}
            <div className="mt-12 flex flex-wrap items-center gap-2">
              <span className="text-[#6b7280] font-medium text-sm mr-1">Tags:</span>
              {["Decathlon Winter Sale", "Decathlon Promo Code", "Sports Gear Deals", "Holiday Sale 2026", "Outdoor Gear Discounts"].map((tag, i) => (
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
          <aside className="w-full lg:w-[35%] space-y-8 lg:sticky lg:top-28 lg:self-start">

            {/* Table of Contents */}
            <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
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

            {/* Featured Stores */}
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
              <Link href="/stores" className="mt-6 block text-center text-[#056bfa] font-black text-[11px] uppercase tracking-widest hover:underline">
                View All Stores →
              </Link>
            </div>

          </aside>

        </div>
      </div>

      {/* Continue Reading */}
      <section className="bg-white border-t border-[#f0f0f0] py-16 mt-10">
        <div className="container mx-auto px-4 max-w-7xl">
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
                href: "/blog/best-christmas-offers-2026",
                image: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797330379/CouponsBit_Christmas_Deals_Banner.webp",
                alt: "Christmas 2026 Deals: Best Holiday Offers and Promo Codes",
                date: "DECEMBER 15, 2026",
                readTime: "4 MIN READ",
                title: "Christmas 2026 Deals: Best Holiday Offers and Promo Codes from Top Brands",
                desc: "Explore Christmas 2026 deals from Fytoo, Factor, OutIn, ANTA and Jackery. Find holiday discounts, promo codes and limited-time offers.",
              },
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
                href: "/blog/holiday-shopping-calendar-2026",
                image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_1000,c_limit/v1783578422/holiday-shopping-calendar-2026_ak4cju.webp",
                alt: "Holiday Shopping Calendar 2026",
                date: "NOVEMBER 24, 2026",
                readTime: "6 MIN READ",
                title: "Holiday Shopping Calendar 2026: Best Times to Shop and Save",
                desc: "The best times to shop and save money in the USA, month by month. Plan your holiday purchases and never miss a sale event.",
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
