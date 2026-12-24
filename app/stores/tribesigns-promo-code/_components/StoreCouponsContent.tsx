"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight, Star, Tag, Percent, Users, BadgeCheck, ExternalLink,
  ShieldCheck, PiggyBank, RefreshCw, ChevronDown, CheckCircle, LayoutGrid,
  Copy, Check,
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { Coupon, TRIBESIGNS_COUPONS } from "./offers";

interface StoreItem { name: string; logo: string; dealText: string; href: string; }

const RELATED_STORES: StoreItem[] = [
  { name: "Carhartt",  logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp",   dealText: "Up to 25% OFF", href: "/stores/carhartt-promo-code" },
  { name: "Vans",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp",      dealText: "Up to 50% OFF", href: "/stores/vans-promo-code" },
  { name: "Puma",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp",      dealText: "Up to 40% OFF", href: "/stores/puma-promo-code" },
  { name: "Hollister", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp", dealText: "Up to 30% OFF", href: "/stores/hollister-promo-code" },
  { name: "Jockey",    logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797507705/jockey-logo.webp",    dealText: "Up to 40% OFF", href: "/stores/jockey-promo-code" },
  { name: "Tidewe",    logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797570890/tidewe-logo.webp",    dealText: "Up to 30% OFF", href: "/stores/tidewe-promo-code" },
];

const STORE_URL = "https://performance.gotrackier.com/click?campaign_id=5101&pub_id=1015";
const BRAND = "#056bfa";

export default function TribesignsCouponsContent() {
  const [showToast, setShowToast] = useState(false);
  const [toastCode, setToastCode] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isReadMore, setIsReadMore] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const handleCopy = (coupon: Coupon) => {
    if (coupon.code) {
      navigator.clipboard.writeText(coupon.code);
      setToastCode(coupon.code);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }
    window.open(STORE_URL, "_blank", "noopener,noreferrer");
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
              <span className="text-black font-extrabold">Tribesigns</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797592140/triibesigns.webp" alt="Tribesigns" width={112} height={112} className="w-full h-full object-contain p-2" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Tribesigns Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1,2,3,4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(18.6k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Save more on stylish home furniture with the latest Tribesigns promo code CB12, which gives you an extra 12% OFF on eligible orders in Dec 2026. You can combine your savings with up to 80% OFF clearance items, up to 60% OFF the Christmas Sale, and discounts on executive desks, console tables, rugs, lighting, dining tables, and more. Looking for a Tribesigns discount code? We regularly verify working offers so you can confidently shop premium furniture and home décor while maximizing your savings with code CB12.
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
                    { icon: Users, val: "3M+", label: "Users" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg bg-gradient-to-br from-[#056bfa] to-[#2d2d4e] flex items-center justify-center">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="flex flex-col items-center justify-center w-full h-full gap-4">
                    <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1798108673/tribesigmn-promo-code.webp" alt="Tribesigns Promo Code" width={180} height={90} className="object-contain max-h-[100px]" fetchPriority="high" />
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
                { icon: Star, title: "Top Deals", sub: "Best Tribesigns furniture offers" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank, title: "Big Savings", sub: "Save up to 30% on selected items" },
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
                <div className="mb-10"><h2 className="text-2xl font-black text-black leading-tight">Tribesigns Coupon Codes & Offers</h2></div>
                {TRIBESIGNS_COUPONS.map((coupon) => (
                  <div key={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] flex items-center justify-center py-6 sm:py-8 text-white shrink-0" style={{ backgroundColor: BRAND }}>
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
                                {coupon.points.map((point, pi) => <li key={pi} className="flex items-start gap-2"><span style={{ color: BRAND }}>•</span>{point}</li>)}
                              </ul>
                            </div>
                          </div>
                          <div className="w-full lg:w-[210px] flex flex-col items-center justify-center gap-3 px-3 sm:px-5 py-3 sm:py-6">
                            <button onClick={() => handleCopy(coupon)} aria-label={`Get Tribesigns deal: ${coupon.title}`} className="w-full text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block" style={{ backgroundColor: BRAND }}>
                              Get Deal
                            </button>
                            {coupon.code && (
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(coupon.code!);
                                  setCopiedId(coupon.id);
                                  setTimeout(() => setCopiedId(null), 2000);
                                }}
                                className="w-full border-2 border-dashed border-[#056bfa] bg-white hover:bg-blue-50 text-[#056bfa] font-extrabold text-xs sm:text-sm py-2 px-3 rounded-xl flex items-center justify-between transition-colors uppercase tracking-wider"
                              >
                                <span>{coupon.code}</span>
                                <span className="flex items-center gap-1 text-[11px] uppercase">
                                  {copiedId === coupon.id ? <><Check size={14} /><span className="text-green-600">Copied</span></> : <><Copy size={14} />Copy</>}
                                </span>
                              </button>
                            )}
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
  <h3 className="text-black font-black text-lg mb-6">Latest Tribesigns Deals and Offers</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Explore these current Tribesigns savings opportunities before shopping. Offers may change, and product exclusions or promotional terms may apply.
  </p>

  <h4 className="text-black font-black text-base mb-2">Christmas Sale: Up to 60% Off</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Save on selected home and office furniture during the Christmas promotion.
  </p>

  <h4 className="text-black font-black text-base mb-2">Subscribe and Get 15% Off</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Sign up for Tribesigns email updates to receive a 15% discount offer, subject to applicable terms.
  </p>

  <h4 className="text-black font-black text-base mb-2">Furniture Sale Deals</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Browse discounted desks, dining tables, storage furniture, bookcases, and other selected products.
  </p>

  <h4 className="text-black font-black text-base mb-2">Free Shipping</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Tribesigns offers free standard shipping across most of the United States, with certain location exclusions.
  </p>

  <h4 className="text-black font-black text-base mb-2">Rewards Program</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Earn one point for every eligible $1 spent and redeem 100 points for a $1 discount.
  </p>

  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Check the official product listings and checkout page for the latest eligible offers before completing your purchase.
  </p>
</div>


<div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Join the Tribesigns Rewards Program</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Tribesigns has a free rewards program that allows customers to earn points and redeem them for discounts on eligible purchases.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Here are some of the benefits:
  </p>

  <h4 className="text-black font-black text-base mb-2">Earn Shopping Points</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Receive one reward point for every eligible $1 spent.
  </p>

  <h4 className="text-black font-black text-base mb-2">Redeem Points</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Exchange 100 points for a $1 discount.
  </p>

  <h4 className="text-black font-black text-base mb-2">Birthday Rewards</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Earn additional points through eligible birthday rewards.
  </p>

  <h4 className="text-black font-black text-base mb-2">Referral Rewards</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Get points through qualifying referral activities.
  </p>

  <h4 className="text-black font-black text-base mb-2">Social Engagement Rewards</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Earn points through selected brand interactions and activities.
  </p>

  <h4 className="text-black font-black text-base mb-2">Product Review Rewards</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Receive points for reviewing eligible purchased products.
  </p>

  <h4 className="text-black font-black text-base mb-2">VIP Membership Tiers</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Access Bronze, Silver, Gold, Platinum, and Diamond membership levels.
  </p>

  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Points are generally valid for two years from the date they are earned. Visit the official Tribesigns website to check the latest rewards terms and available benefits.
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
                  <p className="font-black text-[12px] uppercase mb-4" style={{ color: BRAND }}>{store.dealText}</p>
                  <span className="font-black text-[12px] uppercase hover:underline decoration-2" style={{ color: BRAND }}>Visit Store →</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/stores" className="inline-flex items-center gap-2 px-9 py-3.5 border-2 text-white rounded-full font-black hover:opacity-90 transition-all duration-300 shadow-sm hover:shadow-xl" style={{ borderColor: BRAND, backgroundColor: BRAND }}>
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
          Tribesigns Coupon Code: Save on Desks, Dining Tables, Home &amp; Office Furniture
        </h2>

        <div
          className={cn(
            "text-gray-600 font-semibold leading-relaxed space-y-6 relative transition-all duration-300",
            !isReadMore && "max-h-[540px] overflow-hidden"
          )}
        >
          <p>
            Looking for a Tribesigns coupon code to upgrade your home or workspace for less? Tribesigns offers a wide range of home and office furniture, including executive desks, dining tables, bookcases, console tables, shoe cabinets, and storage solutions. Whether you&apos;re furnishing a home office, refreshing your living room, or creating a more organized entryway, you can explore stylish and functional furniture for different spaces.
          </p>
          <p>
            At CouponsBit, find the latest Tribesigns promo codes, discount offers, and furniture deals before placing your order. Check available savings on popular furniture collections and make your home makeover more budget-friendly.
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
          id: "tribesigns1",
          title: "Tribesigns Promo Code: Up to 60% Off Christmas Sale",
          savings: "UP TO 60% OFF",
          userType: "All Users",
          condition: "Selected furniture, lighting, rugs, and decor while stock lasts.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns2",
          title: "Tribesigns Discount Code: Save 16% on Your First Order",
          savings: "16% OFF DEAL",
          userType: "New Users",
          condition: "Valid on qualifying first-time purchases for a limited time.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns3",
          title: "Tribesigns Coupon Code: Save 25% on Wall Light Fixtures",
          savings: "25% OFF DEAL",
          userType: "All Users",
          condition: "Decorative Wall Sconce drops from $79.99 to $59.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns4",
          title: "Tribesigns Offers Code: Save 14% on Linear Pendant Lights",
          savings: "14% OFF DEAL",
          userType: "All Users",
          condition: "3-Light Linear Pendant Light now $139.99 while available.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns5",
          title: "Tribesigns Voucher Code: Save 12% on Chandeliers",
          savings: "12% OFF DEAL",
          userType: "All Users",
          condition: "6-Light Matte Black Chandelier available for $189.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns6",
          title: "Tribesigns Sales: Save 21% on Vanity Lights",
          savings: "21% OFF DEAL",
          userType: "All Users",
          condition: "3-Light Vanity Light Fixture drops from $120.99 to $95.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns7",
          title: "Tribesigns Promo Code: Save 54% on Jute Area Rugs",
          savings: "54% OFF DEAL",
          userType: "All Users",
          condition: "Striped Easy Jute Area Rugs drop from $85.00 to $38.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns8",
          title: "Tribesigns Discount Code: Save Up to 19% on Southwestern Rugs",
          savings: "UP TO 19% OFF",
          userType: "All Users",
          condition: "Southwestern Rust Red Rugs start at $45.99 in select sizes.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns9",
          title: "Tribesigns Coupon Code: Up to 80% Off Clearance",
          savings: "UP TO 80% OFF",
          userType: "All Users",
          condition: "Selected clearance furniture, decor, rugs, and lighting.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns10",
          title: "Tribesigns Offers Code: Save 23% on Console Tables",
          savings: "23% OFF DEAL",
          userType: "All Users",
          condition: "41-inch Curved Console Table drops from $166.99 to $127.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns11",
          title: "Tribesigns Voucher Code: Save 20% on Executive Desks",
          savings: "20% OFF DEAL",
          userType: "All Users",
          condition: "78-inch L-Shaped Executive Desk drops from $499.99 to $399.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns12",
          title: "Tribesigns Sales: Save 12% on End Tables",
          savings: "12% OFF DEAL",
          userType: "All Users",
          condition: "2-Tier End Table drops from $129.99 to $114.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns13",
          title: "Tribesigns Sales: Save 27% on Rustic Sofa Tables",
          savings: "27% OFF DEAL",
          userType: "All Users",
          condition: "63-inch Rustic Sofa Table drops from $199.99 to $145.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tribesigns14",
          title: "Tribesigns Offers: Save 23% on Farmhouse Dining Tables",
          savings: "23% OFF DEAL",
          userType: "All Users",
          condition: "47-inch Round Farmhouse Dining Table drops from $260.99 to $199.99.",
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
              About Tribesigns
            </h3>
            <p>
              Founded in 2011, Tribesigns is a furniture brand specializing in home and office furnishings. Its collection combines practical designs with contemporary, rustic, industrial, and modern-inspired styles.
            </p>
            <p>
              The brand offers furniture for several areas of the home, including living rooms, bedrooms, kitchens, dining spaces, entryways, and home offices. From spacious executive desks and functional bookshelves to dining tables and decorative console tables, Tribesigns provides furniture solutions for everyday living.
            </p>
            <p>
              Its online store also features best sellers, new arrivals, and furniture collections designed to help shoppers create organized and comfortable spaces.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-2xl font-black text-black">
              Shop Popular Tribesigns Furniture Categories
            </h3>

            <h3 className="text-xl font-black text-[#056bfa] pt-2">
              Tribesigns Desks and Home Office Furniture
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Create a productive workspace with Tribesigns office furniture. The collection includes executive desks, L-shaped desks, computer desks, writing desks, and conference tables.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Whether you work remotely, study from home, or need a dedicated workstation, you can explore desks with storage drawers, shelving, and spacious work surfaces. These designs help organize your everyday essentials while making your workspace more functional.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              Tribesigns Dining Tables
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Refresh your dining area with tables designed for everyday meals and family gatherings. Tribesigns offers round dining tables, rectangular dining tables, farmhouse-inspired designs, and modern dining furniture.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              You can explore different sizes, finishes, and styles to find a table that complements your dining room or kitchen.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              Tribesigns Console Tables
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Add practical storage and decorative appeal to your living space with Tribesigns console tables. These tables work well in entryways, behind sofas, and along hallway walls.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Explore rustic console tables, narrow entryway tables, and designs featuring multiple shelves for displaying décor, books, and everyday essentials.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              Tribesigns Bookcases and Bookshelves
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Keep your workspace and living areas organized with Tribesigns bookcases and shelving units. Its collection includes open bookshelves, ladder-style bookcases, industrial shelving, and storage racks.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              These options are useful for organizing books, displaying decorative pieces, and making better use of available space.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              Tribesigns Coffee Tables and End Tables
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Complete your living room setup with coffee tables and end tables. Browse modern, rustic, industrial, and space-conscious designs that complement different interior styles.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              These furniture pieces offer convenient surfaces for everyday items while adding functionality to your seating area.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              Tribesigns Shoe Cabinets and Entryway Furniture
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Make your entryway more organized with shoe cabinets, shoe racks, hall trees, and entryway benches. These products provide storage for footwear, bags, and other daily essentials.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Selected designs also include hooks, drawers, shelves, and seating to help keep your entrance neat and welcoming.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              Tribesigns Bedroom and Storage Furniture
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Organize your bedroom with nightstands, clothing storage, sideboards, and other practical furniture. Explore designs that provide additional storage while complementing your existing bedroom décor.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              How to Use a Tribesigns Coupon Code
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Follow these steps to redeem a Tribesigns discount code:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 font-bold text-sm sm:text-base">
              <li>Visit CouponsBit and open the Tribesigns store page.</li>
              <li>Browse the available coupon codes and promotional offers.</li>
              <li>Choose an eligible offer and copy its discount code.</li>
              <li>Visit the official Tribesigns website and add your preferred furniture to the cart.</li>
              <li>Proceed to checkout and locate the discount code field.</li>
              <li>Paste your copied Tribesigns promo code and click Apply.</li>
              <li>Check your updated order total to confirm the discount has been applied.</li>
            </ol>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Some promotions are automatically applied at checkout, so a separate coupon code may not be necessary. Review the offer conditions before placing your order.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa]">
              Upgrade Your Space and Save with Tribesigns
            </h3>
            <p>
              Whether you&apos;re setting up a home office, furnishing your dining room, or adding practical storage to your living space, Tribesigns offers furniture for different rooms and everyday needs. From executive desks and bookshelves to dining tables and entryway organizers, you can explore designs that combine functionality with modern home décor.
            </p>
            <p>
              Before placing your order, visit CouponsBit to check the latest Tribesigns coupon codes, discount offers, and furniture deals. Choose an eligible promotion, apply your discount at checkout, and give your home or workspace an upgrade while keeping your spending in check.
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
            Frequently Asked Questions About Tribesigns Coupon Codes
          </h3>

          {[
            {
              q: "Does Tribesigns offer a discount code for new customers?",
              a: "Yes. Tribesigns advertises a 15% discount for shoppers who subscribe to its email updates. Check the official website for the current signup offer and applicable conditions.",
            },
            {
              q: "How can I get a Tribesigns coupon code?",
              a: "You can check CouponsBit for available Tribesigns coupon codes and deals. You can also subscribe to the brand's email updates or join its free rewards program to explore additional savings opportunities.",
            },
            {
              q: "Does Tribesigns offer free shipping?",
              a: "Yes. Tribesigns offers free standard shipping to most locations in the United States. However, certain destinations, including Alaska, Hawaii, Guam, Puerto Rico, and APO/FPO/DPO addresses, may be excluded. Confirm the shipping cost at checkout.",
            },
            {
              q: "What is the Tribesigns return policy?",
              a: "Tribesigns offers a 30-day return policy for eligible products. Items must generally be unused and returned in their original packaging. For personal-reason returns, customers are responsible for return shipping costs. Tribesigns covers return shipping for damaged, defective, or incorrectly shipped products. Customized orders are excluded from the standard 30-day return policy.",
            },
            {
              q: "Can I use multiple Tribesigns discount codes on one order?",
              a: "Generally, only one primary discount code can be applied per order. However, eligible members may be able to combine a cash voucher with an applied discount code. Check the current promotional terms before checkout.",
            },
            {
              q: "Does Tribesigns have a rewards program?",
              a: "Yes. Tribesigns offers a free rewards program where shoppers can earn points through eligible purchases, referrals, reviews, and other activities. You can redeem 100 points for a $1 discount.",
            },
            {
              q: "What types of furniture does Tribesigns sell?",
              a: "Tribesigns sells a variety of home and office furniture, including executive desks, computer desks, dining tables, console tables, bookcases, coffee tables, shoe cabinets, nightstands, sideboards, and storage furniture.",
            },
            {
              q: "Does Tribesigns offer a warranty?",
              a: "Yes. Tribesigns lists an 18-month warranty for board products, such as desktops and shelves, and a 12-month warranty for lighting products. Check the individual product's warranty terms for details.",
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
            Popular Tribesigns Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              "Tribesigns Coupon Code",
              "Executive Desks",
              "Dining Tables",
              "Console Tables",
              "Bookcases",
              "Shoe Cabinets",
              "Tribesigns Rewards",
              "Tribesigns Sale",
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
            Today&apos;s Top Tribesigns Deals
          </h3>
          <div className="space-y-5">
            {TRIBESIGNS_COUPONS.slice(0, 5).map((coupon, i) => (
              <div
                key={i}
                onClick={() => handleCopy(coupon)}
                className="flex items-center gap-4 group cursor-pointer p-2 -mx-2 rounded-2xl hover:bg-[#fafafa] transition-colors"
              >
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shrink-0">
                  T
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
                  aria-label={`Get Tribesigns deal: ${coupon.topLabel} ${coupon.mainValue}`}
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
