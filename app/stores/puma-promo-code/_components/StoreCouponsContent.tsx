"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight, Star, Tag, Percent, Users, BadgeCheck, ExternalLink,
  ShieldCheck, PiggyBank, RefreshCw, ChevronDown, CheckCircle, LayoutGrid,
  Zap, Truck, RotateCcw, Award, Shirt,
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { Coupon, PUMA_COUPONS } from "./offers";

interface StoreItem { name: string; logo: string; dealText: string; href: string; }

const RELATED_STORES: StoreItem[] = [
  { name: "Vans",     logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp",     dealText: "Up to 50% OFF", href: "/stores/vans-promo-code" },
  { name: "Hollister",logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp",dealText: "Up to 30% OFF", href: "/stores/hollister-promo-code" },
  { name: "Carhartt", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp",  dealText: "Up to 25% OFF", href: "/stores/carhartt-promo-code" },
  { name: "One8",     logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/one8-logo.webp",     dealText: "Up to 40% OFF", href: "/stores/one8-promo-code" },
  { name: "Outln",    logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796055823/outln-logo.webp",    dealText: "Up to 50% OFF", href: "/stores/outln-promo-code" },
  { name: "Xteink",   logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/xteink-logo.webp",   dealText: "Up to 30% OFF", href: "/stores/xteink-promo-code" },
];

const STORE_URL = "https://www.puma.com";
const BRAND = "#056bfa";

export default function PumaCouponsContent() {
  const [showToast, setShowToast] = useState(false);
  const [toastCode, setToastCode] = useState("");
  const [isReadMore, setIsReadMore] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const handleCopy = (coupon: Coupon) => {
    if (coupon.code) {
      navigator.clipboard.writeText(coupon.code);
      setToastCode(coupon.code);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } else {
      window.open(STORE_URL, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#056bfa] selection:text-white">
      <Navbar />

      <div className={cn("fixed top-20 right-6 z-[60] bg-white rounded-2xl shadow-2xl border border-[#f0f0f0] p-4 flex items-center gap-3 transition-all duration-300 transform", showToast ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0 pointer-events-none")}>
        <div className="bg-[#f0fdf4] p-2 rounded-full"><CheckCircle className="w-5 h-5 text-[#22c55e]" /></div>
        <div>
          <p className="font-black text-black text-sm">Code Copied!</p>
          <p className="text-gray-500 text-xs font-bold font-mono">{toastCode}</p>
        </div>
      </div>

      <main>
        <div className="bg-white border-b border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl py-3.5">
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link href="/" className="text-[#056bfa] hover:underline">Home</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <Link href="/stores" className="text-[#056bfa] hover:underline">Stores</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <span className="text-black font-extrabold">Puma</span>
            </nav>
          </div>
        </div>

        <section className="bg-white py-4 md:py-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              <div className="lg:w-[45%]">
                <div className="flex flex-col sm:flex-row items-start gap-6 mb-0 md:mb-8">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#f0f0f0] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp" alt="Puma" width={112} height={112} className="w-full h-full object-contain p-2" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Puma Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1,2,3,4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(41.3k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Upgrade your sportswear for less with the latest Puma promo code, offering up to 55% off Club Kayzer Sneakers and an extra 10% off your first order in Dec 2026. You'll also find 50% off Glidepacer Pro running shoes, 53% off R78 Soft Sneakers, and 55% off selected hoodies. Looking for a Puma discount code? We regularly verify and update working offers, helping you save on shoes, apparel, activewear, and accessories with confidence.
                    </p>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 mb-2 text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-colors" style={{ backgroundColor: BRAND }}>
                      Visit Store <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="hidden md:grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 md:pl-[136px]">
                  {[
                    { icon: Tag, val: "10", label: "Coupons" },
                    { icon: Percent, val: "10", label: "Deals" },
                    { icon: Users, val: "15M+", label: "Users" },
                    { icon: BadgeCheck, val: "100%", label: "Verified" },
                  ].map((stat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <stat.icon className="w-4.5 h-4.5 text-[#056bfa]" />
                      <div>
                        <p className="text-black font-black text-xs leading-none">{stat.val}</p>
                        <p className="text-gray-500 font-bold text-[12px] uppercase mt-0.5">{stat.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hidden md:block flex-1">
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg bg-gradient-to-br from-[#111111] to-[#2d2d2d] flex items-center justify-center">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="flex flex-col items-center justify-center w-full h-full gap-4">
                    <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp" alt="Puma Promo Code" width={180} height={90} className="object-contain max-h-[100px]" fetchPriority="high" />
                    <span className="text-white font-black text-lg tracking-widest uppercase">Shop Now</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="hidden md:block bg-[#f5f5f5] py-5 border-y border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
              {[
                { icon: Star, title: "Top Deals", sub: "Best Puma footwear offers" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank, title: "Big Savings", sub: "Save up to 50% on sale styles" },
                { icon: RefreshCw, title: "Updated Daily", sub: "New offers every single day" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 justify-center md:border-r last:border-0 border-[#e0e0e0] px-4">
                  <item.icon className="w-6 h-6 text-[#056bfa] shrink-0" />
                  <div className="text-left">
                    <p className="text-black font-black text-sm leading-none">{item.title}</p>
                    <p className="text-gray-500 font-bold text-[12px] mt-0.5">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-6 md:py-16 bg-white overflow-hidden">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="top-offers lg:w-[65%]">
                <div className="mb-10"><h2 className="text-2xl font-black text-black leading-tight">Puma Coupon Codes & Offers</h2></div>
                {PUMA_COUPONS.map((coupon) => (
                  <div key={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#056bfa] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
                          <div className="absolute -right-3 top-8 sm:top-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="absolute -right-3 bottom-8 sm:bottom-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="text-center px-1">
                            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[8px] sm:text-[9px] font-semibold leading-3">{coupon.topLabel}</p>
                            <div className="font-extrabold leading-none mt-2 text-[18px] sm:text-4xl">{coupon.mainValue}</div>
                            <p className="text-[11px] sm:text-sm font-bold mt-2 uppercase">{coupon.offText}</p>
                          </div>
                        </div>
                        <div className="flex-1 flex flex-col lg:flex-row min-w-0">
                          <div className="flex-1 px-3 sm:px-6 py-3 sm:py-5 border-b lg:border-b-0 lg:border-r border-dashed border-gray-300 min-w-0">
                            <div className="flex flex-wrap gap-2 mb-3">
                              <span className="bg-red-100 text-red-700 text-[7px] sm:text-[9px] font-bold px-2 sm:px-3 py-1 rounded-full uppercase whitespace-nowrap">Limited Time</span>
                              <span className="bg-green-100 text-green-700 text-[7px] sm:text-[9px] font-bold px-2 sm:px-3 py-1 rounded-full uppercase whitespace-nowrap">Verified Deal</span>
                            </div>
                            <h2 className="text-[15px] sm:text-[22px] font-extrabold text-[#061b3a] leading-[22px] sm:leading-snug">{coupon.title}</h2>
                            <p className="mt-2 sm:mt-3 text-gray-600 text-[13px] sm:text-sm leading-6">{coupon.description}</p>
                            <button type="button" onClick={() => setExpandedCouponId(expandedCouponId === coupon.id ? null : coupon.id)} className="mt-3 sm:mt-4 text-[#061b3a] font-bold text-[13px] sm:text-sm flex items-center gap-1">
                              View Details <ChevronDown size={16} className={`transition-transform duration-300 ${expandedCouponId === coupon.id ? "rotate-180" : ""}`} />
                            </button>
                            <div className={`overflow-hidden transition-all duration-300 ${expandedCouponId === coupon.id ? "max-h-[250px] opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
                              <ul className="space-y-2 text-gray-700 text-[13px] sm:text-sm leading-6">
                                {coupon.points.map((point, pi) => <li key={pi} className="flex items-start gap-2"><span className="text-[#056bfa]">•</span>{point}</li>)}
                              </ul>
                            </div>
                          </div>
                          <div className="w-full lg:w-[210px] flex items-center justify-center px-3 sm:px-5 py-3 sm:py-6">
                            <button onClick={() => handleCopy(coupon)} aria-label={`Get Puma deal: ${coupon.title}`} className="w-full lg:w-auto text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block" style={{ backgroundColor: BRAND }}>
                              Get Deal
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:w-[35%] space-y-8">
                <div className="w-full flex justify-center mb-6">
                  <a href="https://www.google.com/preferences/source?q=couponsbit.us" target="_blank" rel="nofollow noopener noreferrer" className="inline-block transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#056bfa] rounded-lg">
                    <Image src="https://res.cloudinary.com/couponsbit/image/upload/v1788251342/google_preferred_source_badge_light_en_j9wixw.png" alt="Add as a preferred source on Google" width={280} height={70} className="w-full max-w-[260px] h-auto object-contain" priority />
                  </a>
                </div>
                <div className="space-y-6">

                  <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Latest PUMA Deals and Offers</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Before placing your order, check these available PUMA savings opportunities. Offers and eligibility can change, so review the terms on the official website before checkout.
  </p>

  <h4 className="text-black font-black text-base mb-2">20% Off Your First Purchase</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Sign up for PUMA email and SMS updates to receive a unique, one-time 20% discount code. Exclusions apply.
  </p>

  <h4 className="text-black font-black text-base mb-2">PUMA RED Welcome Discount</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Join the free PUMA RED membership program to receive a one-time 20% welcome discount.
  </p>

  <h4 className="text-black font-black text-base mb-2">Birthday Discount</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    PUMA RED members can receive a 20% birthday discount, subject to program terms.
  </p>

  <h4 className="text-black font-black text-base mb-2">Sale and Clearance Deals</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Browse the PUMA sale section for markdowns on selected sneakers, apparel, and accessories.
  </p>

  <h4 className="text-black font-black text-base mb-2">Free Shipping</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    PUMA RED members get free shipping on eligible US orders over $50. Non-members can qualify for free shipping on orders over $75.
  </p>

  <h4 className="text-black font-black text-base mb-2">Member Rewards</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Earn one point for every eligible dollar spent. Every 150 points can be redeemed for a $5 reward voucher.
  </p>
</div>

<div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Shop Popular PUMA Collections</h3>

  <h4 className="text-black font-black text-base mb-2">PUMA Shoes and Sneakers</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    PUMA offers footwear for sports, workouts, and everyday wear. Explore running shoes, training sneakers, football boots, basketball footwear, and lifestyle designs. Collections such as Suede and Speedcat are popular choices for shoppers who want a sporty look beyond the gym.
  </p>

  <h4 className="text-black font-black text-base mb-2">PUMA Running Shoes</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Whether you're training for a race or building a regular running routine, PUMA's running collection includes options designed for different distances and performance needs. Explore NITRO-powered styles, including the Deviate NITRO range, alongside everyday running shoes.
  </p>

  <h4 className="text-black font-black text-base mb-2">PUMA Clothing and Sportswear</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Refresh your activewear collection with PUMA T-shirts, track pants, leggings, shorts, hoodies, sweatshirts, and jackets. These pieces work for training sessions, casual outings, and comfortable everyday outfits.
  </p>

  <h4 className="text-black font-black text-base mb-2">PUMA Football and Training Gear</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    PUMA's sports collections include football jerseys, cleats, training apparel, and performance accessories. You can explore gear inspired by professional teams and athletes, along with products designed for practice and competitive play.
  </p>

  <h4 className="text-black font-black text-base mb-2">PUMA Bags and Accessories</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Complete your sportswear setup with backpacks, duffel bags, caps, socks, and other accessories. These products are useful for carrying workout essentials, travel, and everyday activities.
  </p>

  <h4 className="text-black font-black text-base mb-2">PUMA Kids' Collection</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Shop sneakers, clothing, and sportswear for kids. PUMA's children's range includes everyday footwear, activewear, and sporty styles for different ages.
  </p>
</div>

                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white border-t border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-2xl font-black text-black mb-10">More Stores You&apos;ll Love</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
              {RELATED_STORES.map((store, i) => (
                <Link key={i} href={store.href} className="bg-white border border-[#f0f0f0] rounded-3xl p-6 text-center shadow-sm hover:border-[#056bfa] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <div className="h-14 flex items-center justify-center mx-auto">
                    <img src={store.logo} alt={store.name} width={120} height={48} className="max-h-12 max-w-[120px] w-auto object-contain group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                  </div>
                  <h3 className="text-black font-black text-sm mt-5 mb-1">{store.name}</h3>
                  <p className="text-[#056bfa] font-black text-[12px] uppercase mb-4">{store.dealText}</p>
                  <span className="text-[#056bfa] font-black text-[12px] uppercase hover:underline decoration-2">Visit Store →</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/stores" className="inline-flex items-center gap-2 px-9 py-3.5 border-2 border-[#056bfa] text-[#056bfa] bg-white rounded-full font-black hover:bg-[#056bfa] hover:text-white transition-all duration-300 shadow-sm hover:shadow-xl">
              <LayoutGrid className="w-4 h-4" /> View More Stores
            </Link>
          </div>
        </section>

        <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-20">

      {/* Left Column */}
      <div className="max-w-none">
        <h2 className="text-3xl sm:text-4xl font-black text-black mb-8 leading-tight italic tracking-tight">
          PUMA Coupon Code: Save on Sneakers, Sportswear, Clothing &amp; More
        </h2>

        <div
          className={cn(
            "text-gray-600 font-semibold leading-relaxed space-y-6 relative transition-all duration-300",
            !isReadMore && "max-h-[540px] overflow-hidden"
          )}
        >
          <p>
            Looking for a PUMA coupon code to save on your next pair of sneakers or sportswear essentials? PUMA offers athletic footwear, performance apparel, and lifestyle clothing that combine sporty designs with everyday comfort. Whether you need running shoes, training gear, casual sneakers, or team-inspired apparel, you can explore PUMA deals and use available discounts to make your purchase more affordable.
          </p>
          <p>
            At CouponsBit, you can check the latest PUMA promo codes, discount offers, and sale deals before shopping. Find savings on popular collections for men, women, and kids, and make your next PUMA purchase count.
          </p>

          <div className="my-12 overflow-x-auto rounded-[24px] border border-slate-200 bg-white shadow-md">
  <table className="w-full text-left border-collapse min-w-[900px]">
    <thead>
      <tr className="bg-[#056bfa]">
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider rounded-tl-[20px]">
          Offer
        </th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider">
          Savings
        </th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider">
          Eligibility
        </th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider">
          Key Conditions
        </th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider rounded-tr-[20px]">
          Valid Till
        </th>
      </tr>
    </thead>
    <tbody className="text-[14px]">
      {[
        {
          id: "puma1",
          title: "Puma Promo Code: Buy 2 and Get an Extra 10% Off",
          savings: "EXTRA 10% OFF",
          userType: "All Users",
          condition: "Add any 2 eligible shoes, apparel, or accessories.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma2",
          title: "Puma Promo Code: Extra 10% Off First Order",
          savings: "EXTRA 10% OFF",
          userType: "New Users",
          condition: "Valid on eligible first-time Puma orders.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma3",
          title: "Puma Discount Code: Extra 5% Off Prepaid Orders",
          savings: "EXTRA 5% OFF",
          userType: "All Users",
          condition: "Online prepaid orders; save up to ₹400 on qualifying buys.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma4",
          title: "Puma Discount Code: Save 30% on FAST-R NITRO™ Elite",
          savings: "30% OFF DEAL",
          userType: "All Users",
          condition: "Applies to men's and women's Ekiden running editions.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma5",
          title: "Puma Coupon Code: Save 50% on Glidepacer Pro",
          savings: "50% OFF DEAL",
          userType: "All Users",
          condition: "Available on eligible Glidepacer Pro running shoes.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma6",
          title: "Puma Coupon Code: Save 55% on Club Kayzer Sneakers",
          savings: "55% OFF DEAL",
          userType: "All Users",
          condition: "Valid while supplies last on Club Kayzer Sneakers.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma7",
          title: "Puma Offers Code: Save 50% on PROFOAM Galactic",
          savings: "50% OFF DEAL",
          userType: "All Users",
          condition: "Applies to PROFOAM Galactic Sneakers for a limited time.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma8",
          title: "Puma Offers Code: Save 53% on R78 Soft Sneakers",
          savings: "53% OFF DEAL",
          userType: "All Users",
          condition: "Available while stock lasts on R78 Soft Cushioned Sneakers.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma9",
          title: "Puma Voucher Code: Running Shoes Sale",
          savings: "RUNNING DEAL",
          userType: "All Users",
          condition: "Includes selected performance and NITRO™ running models.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma10",
          title: "Puma Voucher Code: Footwear Deals",
          savings: "FOOTWEAR DEAL",
          userType: "All Users",
          condition: "Selected sneakers and trainers while sizes remain in stock.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma11",
          title: "Puma Sales: Up to 55% Off Shoes",
          savings: "UP TO 55% OFF",
          userType: "All Users",
          condition: "Covers selected running and lifestyle footwear.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma12",
          title: "Puma Promo Code: Save 45% on Polo T-Shirts",
          savings: "45% OFF DEAL",
          userType: "All Users",
          condition: "Applies to Men's Slim Fit Polo T-Shirts in select colors.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma13",
          title: "Puma Promo Code: Save 40% on Sport Tees",
          savings: "40% OFF DEAL",
          userType: "All Users",
          condition: "Valid on Sport Men's Relaxed Colourblocked Tee while stock lasts.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma14",
          title: "Puma Discount Code: Save 55% on Men's Hoodie",
          savings: "55% OFF DEAL",
          userType: "All Users",
          condition: "Covers Essentials No. 1 Logo Men's Hoodie in select colors.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma15",
          title: "Puma Discount Code: Apparel Deals",
          savings: "APPAREL DEAL",
          userType: "All Users",
          condition: "Selected men's tees, polos, hoodies, and collections.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma16",
          title: "Puma Coupon Code: Running Collection Deals",
          savings: "COLLECTION DEAL",
          userType: "All Users",
          condition: "Includes selected NITRO™ training and race-day shoes.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma17",
          title: "Puma Coupon Code: Lifestyle Sneakers Sale",
          savings: "SNEAKERS DEAL",
          userType: "All Users",
          condition: "Marked-down casual sneakers across select colors and sizes.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma18",
          title: "Puma Offers Code: Activewear Savings",
          savings: "ACTIVEWEAR DEAL",
          userType: "All Users",
          condition: "Discounts on sportswear tees, hoodies, and training gear.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma19",
          title: "Puma Offers Code: Everyday Essentials",
          savings: "ESSENTIALS DEAL",
          userType: "All Users",
          condition: "Selected clothing and footwear markdowns online.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma20",
          title: "Puma Voucher Code: Fashion & Sportswear Deals",
          savings: "SPORTWEAR DEAL",
          userType: "All Users",
          condition: "Promotional pricing across apparel, shoes, and accessories.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma21",
          title: "Puma Voucher Code: Best Value Collection",
          savings: "BEST VALUE DEAL",
          userType: "All Users",
          condition: "Best-selling casual, sport, and lifestyle styles.",
          validTill: "31 Dec 2026",
        },
        {
          id: "puma22",
          title: "Puma Sales: Apparel & Footwear Sale",
          savings: "APPAREL & SHOES",
          userType: "All Users",
          condition: "Eligible promotions may stack on select styles while supplies last.",
          validTill: "31 Dec 2026",
        },
      ].map((item, i, arr) => {
        const isLast = i === arr.length - 1;
        const borderClass = !isLast ? "border-b border-slate-100" : "";
        const zebraClass = i % 2 === 1 ? "bg-slate-50/40" : "bg-white";

        return (
          <tr
            key={item.id}
            className={`${zebraClass} ${borderClass} hover:bg-blue-50/40 transition-colors`}
          >
            {/* Spanning Underwriting Left Accent Bar + Title */}
            <td className="p-5 align-middle max-w-[260px] relative">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-6 w-1 rounded-full bg-[#056bfa]/70 shrink-0"
                />
                <span className="text-slate-950 font-black tracking-tight">
                  {item.title}
                </span>
              </div>
            </td>

            {/* Highlighted Savings Pill */}
            <td className="p-5 align-middle whitespace-nowrap">
              <span className="inline-flex items-center rounded-full bg-[#056bfa]/10 px-3 py-1 text-[13px] font-black text-[#056bfa]">
                {item.savings}
              </span>
            </td>

            {/* Eligibility */}
            <td className="p-5 align-middle font-bold text-slate-700 whitespace-nowrap">
              {item.userType}
            </td>

            {/* Key Conditions */}
            <td className="p-5 align-middle font-semibold text-slate-600 max-w-[240px]">
              {item.condition}
            </td>

            {/* Valid Till */}
            <td className="p-5 align-middle font-semibold text-slate-600 whitespace-nowrap">
              {item.validTill}
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
</div>

          <div className="space-y-4">
            <h3 className="text-2xl font-black text-black">
              About PUMA
            </h3>
            <p>
              PUMA is a global sportswear brand known for its athletic footwear, apparel, and accessories. Its collections bring together sports performance and streetwear style, serving athletes and everyday shoppers alike.
            </p>
            <p>
              From running and training shoes to football-inspired gear and casual sneakers, PUMA offers products across several sports and lifestyle categories. Popular collections include Suede, Speedcat, Deviate NITRO, and PUMA Essentials, alongside collaborations and limited-edition releases.
            </p>
            <p>
              Whether you&apos;re upgrading your workout wardrobe or looking for versatile everyday footwear, PUMA has options for different styles and activities.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              How to Use a PUMA Coupon Code
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Follow these steps to apply a PUMA promo code to your order:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 font-bold text-sm sm:text-base">
              <li>Visit CouponsBit and open the PUMA store page.</li>
              <li>Browse the available PUMA coupon codes and offers.</li>
              <li>Select a suitable deal and copy its coupon code, if required.</li>
              <li>Visit the official PUMA US website and add your preferred products to the shopping bag.</li>
              <li>Proceed to checkout and look for the promo code or discount code field.</li>
              <li>Paste your copied code and apply it.</li>
              <li>Check that the discount has been applied before completing your purchase.</li>
            </ol>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Some PUMA offers are applied automatically, while others require a code. Always review the offer&apos;s terms, exclusions, and minimum purchase requirements.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-2xl font-black text-black">
              Join PUMA RED for Extra Benefits
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              PUMA RED is PUMA&apos;s free membership program for shoppers on PUMA.com. Members can access special discounts, earn points, and receive selected shopping benefits.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Here are some of the benefits available:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Welcome Discount: Get a one-time 20% discount after joining.</li>
              <li>Birthday Offer: Receive a 20% discount for your birthday.</li>
              <li>Points on Purchases: Earn one point for every eligible $1 spent.</li>
              <li>Reward Vouchers: Redeem 150 points for a $5 voucher.</li>
              <li>Free Shipping: Get free shipping on eligible US orders over $50.</li>
              <li>Early Access: Get access to selected sales, product drops, and offers.</li>
              <li>Extended Returns: Members can receive a 45-day return period, subject to program terms.</li>
            </ul>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Joining PUMA RED is free. Create an account on the official website and check your membership section for available rewards and offers.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa]">
              Shop PUMA and Save with CouponsBit
            </h3>
            <p>
              From performance running shoes and football gear to everyday sneakers and comfortable sportswear, PUMA offers plenty of ways to bring athletic style into your wardrobe. Before you check out, visit CouponsBit to explore the latest PUMA coupon codes, promo offers, and sale deals.
            </p>
            <p>
              Choose an eligible discount, apply it to your order when required, and enjoy your next PUMA purchase with added savings.
            </p>
          </div>

          {!isReadMore && (
            <div className="absolute bottom-0 left-0 w-full h-36 bg-gradient-to-t from-[#f5f5f5] via-[#f5f5f5]/80 to-transparent pointer-events-none" />
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsReadMore(!isReadMore)}
          className="mt-8 flex items-center gap-2 text-[#056bfa] font-black text-xs uppercase tracking-widest hover:underline cursor-pointer"
        >
          {isReadMore ? "Read Less" : "Read More"}
          <ChevronDown
            className={cn(
              "w-4 h-4 transition-transform duration-200",
              isReadMore && "rotate-180"
            )}
          />
        </button>

        {/* FAQ Section */}
        <div className="faq-section mt-20 space-y-4">
          <h3 className="text-2xl font-black text-black mb-8">
            Frequently Asked Questions About PUMA Coupon Codes
          </h3>

          {[
            {
              q: "Does PUMA offer a first-order discount?",
              a: "Yes. PUMA offers a one-time 20% discount to shoppers who sign up for its email and SMS updates. New PUMA RED members can also receive a 20% welcome discount. Check the applicable terms and exclusions before using either offer.",
            },
            {
              q: "How can I get a PUMA discount code?",
              a: "You can find available PUMA coupon codes on CouponsBit, sign up for PUMA email and SMS updates, or join PUMA RED to access member-only discounts and rewards.",
            },
            {
              q: "Does PUMA have a student discount?",
              a: "PUMA's official US website does not currently advertise a dedicated student discount. Students can still explore available coupon codes, sale offers, and PUMA RED membership benefits.",
            },
            {
              q: "Does PUMA offer free shipping?",
              a: "Yes. PUMA RED members receive free shipping on eligible US orders over $50. Non-members can qualify for free shipping on orders over $75. Check the shipping terms at checkout for applicable conditions.",
            },
            {
              q: "Can I use more than one PUMA promo code on an order?",
              a: "PUMA's promotional terms generally restrict combining a coupon with other promotional offers. Check the terms of your selected discount before checkout.",
            },
            {
              q: "Does PUMA have a sale section?",
              a: "Yes. PUMA has a dedicated sale section where shoppers can find reduced prices on selected footwear, clothing, and accessories. Product availability and discounts vary.",
            },
            {
              q: "What is PUMA RED?",
              a: "PUMA RED is PUMA's free membership program. Members can earn points on eligible purchases, access selected offers, receive birthday and welcome discounts, and enjoy other shopping benefits.",
            },
            {
              q: "What is PUMA's return policy?",
              a: "PUMA US generally accepts returns of eligible items within 30 days of delivery. Some products, including final-sale merchandise and selected exclusive releases, may have different return conditions. Check the product and return policy before purchasing.",
            },
          ].map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={i}
                className="bg-white rounded-[28px] overflow-hidden border border-[#ececec] shadow-sm transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full px-6 sm:px-8 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#fcfcfc] transition-colors cursor-pointer"
                >
                  <span className="text-black font-black text-sm sm:text-base">
                    {faq.q}
                  </span>
                  <div
                    className={cn(
                      "bg-[#f0f0f0] p-2 rounded-xl shrink-0 transition-all duration-200",
                      isOpen && "rotate-180"
                    )}
                    style={isOpen ? { backgroundColor: BRAND } : undefined}
                  >
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-gray-500",
                        isOpen && "text-white"
                      )}
                    />
                  </div>
                </button>

                <div
                  className={cn(
                    "grid transition-all duration-300 px-6 sm:px-8 bg-white",
                    isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="text-gray-600 font-semibold text-sm leading-relaxed pt-3 border-t border-[#f2f2f2]">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="space-y-8">
        <div className="bg-red-50/90 rounded-[36px] p-8 sm:p-10 border border-[#056bfa]/15">
          <h3 className="text-black font-black text-base mb-6 uppercase tracking-widest">
            Popular PUMA Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              "PUMA Coupon Code",
              "PUMA Suede",
              "PUMA Speedcat",
              "Deviate NITRO",
              "PUMA Essentials",
              "PUMA RED",
              "PUMA Sale",
              "PUMA Promo Code",
            ].map((tag) => (
              <span
                key={tag}
                className="bg-white px-4 py-2 rounded-full text-[11px] font-black text-[#056bfa] uppercase tracking-wider shadow-sm border border-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[36px] p-8 sm:p-10 border-2 border-[#f0f0f0] shadow-sm">
          <h3 className="text-black font-black text-base mb-6 uppercase tracking-widest">
            Today&apos;s Top PUMA Deals
          </h3>
          <div className="space-y-5">
            {PUMA_COUPONS.slice(0, 5).map((coupon, i) => (
              <div
                key={i}
                onClick={() => handleCopy(coupon)}
                className="flex items-center gap-4 group cursor-pointer p-2 -mx-2 rounded-2xl hover:bg-[#fafafa] transition-colors"
              >
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shrink-0">
                  P
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-black font-black text-xs uppercase tracking-wider leading-tight group-hover:text-[#056bfa] transition-colors truncate">
                    {coupon.topLabel} {coupon.mainValue}
                  </p>
                  <p className="text-gray-600 font-medium text-xs truncate leading-snug mt-0.5">
                    {coupon.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy(coupon);
                  }}
                  aria-label={`Get PUMA deal: ${coupon.topLabel} ${coupon.mainValue}`}
                  className="bg-red-50 text-[#056bfa] px-3.5 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider hover:bg-[#056bfa] hover:text-white transition-all active:scale-95 shrink-0 cursor-pointer"
                >
                  Get Deal
                </button>
              </div>
            ))}
          </div>
        </div>
      </aside>

    </div>
  </div>
</section>


      </main>
      <Footer />
    </div>
  );
}
