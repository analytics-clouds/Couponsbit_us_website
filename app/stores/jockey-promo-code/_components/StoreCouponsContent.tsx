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
import { Coupon, JOCKEY_COUPONS } from "./offers";

interface StoreItem { name: string; logo: string; dealText: string; href: string; }

const RELATED_STORES: StoreItem[] = [
  { name: "Vans",     logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp",     dealText: "Up to 50% OFF", href: "/stores/vans-promo-code" },
  { name: "Hollister",logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp",dealText: "Up to 30% OFF", href: "/stores/hollister-promo-code" },
  { name: "Carhartt", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp",  dealText: "Up to 25% OFF", href: "/stores/carhartt-promo-code" },
  { name: "Puma",     logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp",     dealText: "Up to 40% OFF", href: "/stores/puma-promo-code" },
  { name: "One8",     logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/one8-logo.webp",     dealText: "Up to 40% OFF", href: "/stores/one8-promo-code" },
  { name: "Outln",    logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796055823/outln-logo.webp",    dealText: "Up to 50% OFF", href: "/stores/outln-promo-code" },
];

const STORE_URL = "https://performance.gotrackier.com/click?campaign_id=1662&pub_id=1015";
const BRAND = "#056bfa";

export default function JockeyCouponsContent() {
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
              <span className="text-black font-extrabold">Jockey</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797507705/jockey-logo.webp" alt="Jockey" width={112} height={112} className="w-full h-full object-contain p-2" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Jockey Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1,2,3,4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(38.2k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Refresh your wardrobe for less with the latest Jockey promo code, offering up to 40% off eligible innerwear, activewear, sleepwear, and apparel plus free shipping in Dec 2026. You can also enjoy an extra 15% off clearance styles, shop Marvel Collection T-shirts from ₹1,099, and pick up everyday essentials from ₹529. Looking for a Jockey discount code? We regularly verify working offers to help you save on comfortable clothing and daily essentials.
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
                    { icon: Users, val: "12M+", label: "Users" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg bg-gradient-to-br from-[#056bfa] to-[#16213e] flex items-center justify-center">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="flex flex-col items-center justify-center w-full h-full gap-4">
                    <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797507705/jockey-logo.webp" alt="Jockey Promo Code" width={180} height={90} className="object-contain max-h-[100px]" fetchPriority="high" />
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
                { icon: Star, title: "Top Deals", sub: "Best Jockey underwear & apparel offers" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank, title: "Big Savings", sub: "Save up to 40% on selected styles" },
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
                <div className="mb-10"><h2 className="text-2xl font-black text-black leading-tight">Jockey Coupon Codes & Offers</h2></div>
                {JOCKEY_COUPONS.map((coupon) => (
                  <div key={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] bg-[#056bfa] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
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
                            <button onClick={() => handleCopy(coupon)} aria-label={`Get Jockey deal: ${coupon.title}`} className="w-full lg:w-auto text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block" style={{ backgroundColor: BRAND }}>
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
  <h3 className="text-black font-black text-lg mb-6">Jockey Sale: Explore the Latest Deals and Offers</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    A Jockey sale is a good opportunity to shop for everyday essentials, seasonal apparel, and comfortable underwear at promotional prices. The official Jockey USA website features discounts across selected men's and women's collections, including underwear, bras, sleepwear, and apparel.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Some of the promotional categories to explore include:
  </p>

  <h4 className="text-black font-black text-base mb-2">Men's Underwear Deals</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Shop selected boxer briefs, trunks, briefs, and multipacks at promotional prices.
  </p>

  <h4 className="text-black font-black text-base mb-2">Women's Underwear Offers</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Discover discounts on selected bikinis, hipsters, briefs, and other underwear styles.
  </p>

  <h4 className="text-black font-black text-base mb-2">Women's Bras Sale</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Browse promotional offers on selected everyday bras, bralettes, and sports bras.
  </p>

  <h4 className="text-black font-black text-base mb-2">Men's Apparel Discounts</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Find deals on selected T-shirts, sweatshirts, undershirts, and everyday clothing.
  </p>

  <h4 className="text-black font-black text-base mb-2">Women's Apparel Sale</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Explore discounted casualwear, activewear, and wardrobe essentials.
  </p>

  <h4 className="text-black font-black text-base mb-2">Sleepwear Deals</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Look for offers on selected pajama sets, sleep tops, and lounge bottoms.
  </p>

  <h4 className="text-black font-black text-base mb-2">Clearance and Outlet Deals</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Browse the sale section for selected products at reduced prices.
  </p>

  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Jockey also runs seasonal promotions and limited-time online offers. Since discounts, coupon codes, and eligible products can change, check CouponsBit for the latest available Jockey deals before placing your order.
  </p>
</div>

<div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Why Shop from Jockey USA?</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Jockey is an established American apparel and underwear brand with a long history of designing everyday essentials. Its product range caters to different clothing preferences, making it a convenient destination for shopping for both men's and women's wardrobe staples.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Here are some reasons to explore Jockey's collections:
  </p>

  <h4 className="text-black font-black text-base mb-2">Extensive Product Range</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Shop underwear, bras, undershirts, sleepwear, socks, and apparel in one place.
  </p>

  <h4 className="text-black font-black text-base mb-2">Different Fits and Styles</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Explore multiple cuts, fabrics, and designs to find options that suit your preferences.
  </p>

  <h4 className="text-black font-black text-base mb-2">Everyday Comfort</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Discover practical wardrobe essentials for daily dressing, lounging, and sleeping.
  </p>

  <h4 className="text-black font-black text-base mb-2">Jockey Rewards</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Join the loyalty programme to earn points on purchases and redeem them for rewards.
  </p>

  <h4 className="text-black font-black text-base mb-2">Convenient Online Shopping</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Browse the Jockey store online and explore its collections from home.
  </p>

  <h4 className="text-black font-black text-base mb-2">Customer Care</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Jockey advertises free returns and exchanges every day, subject to its applicable policies.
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
        <span className="inline-block text-[11px] font-black uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full mb-4 bg-white text-[#056bfa] border border-[#eaeaea]">
          CouponsBit Apparel Guide
        </span>

        <h2 className="text-3xl sm:text-4xl font-black text-black mb-8 leading-tight italic tracking-tight">
          Jockey Coupon Code: Save on Men&apos;s Underwear, Women&apos;s Bras &amp; Apparel
        </h2>

        <div
          className={cn(
            "text-gray-600 font-semibold leading-relaxed space-y-8 relative transition-all duration-300",
            !isReadMore && "max-h-[540px] overflow-hidden"
          )}
        >
          <p>
            Everyday essentials should feel as good as they look. Jockey brings together comfortable underwear, supportive bras, versatile apparel, and cozy sleepwear for men and women. With a focus on fit, fabric, and functionality, the brand offers wardrobe staples designed to make everyday dressing more comfortable.
          </p>
          <p>
            Whether you are shopping for Jockey boxers, men&apos;s undershirts, women&apos;s bras, hipster underwear, or Jockey Elance collections, you can explore plenty of options across its online store. From everyday basics to relaxed loungewear, Jockey offers clothing essentials for different preferences and lifestyles.
          </p>
          <p>
            Planning to update your wardrobe? Visit CouponsBit to explore the latest Jockey coupon codes, discount offers, and sale deals. Choose an eligible promotion and apply the available discount at checkout to get more value from your purchase.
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
          id: "jockey1",
          title: "Jockey Promo Code: Save Up to 40% on Your Order",
          savings: "UP TO 40% OFF",
          userType: "All Users",
          condition: "Take 40% off selected clothing and essentials.",
          validTill: "31 Dec 2026",
        },
        {
          id: "jockey2",
          title: "Jockey Promo Code: 40% Off Plus Free Shipping",
          savings: "40% OFF + FREE SHIP",
          userType: "All Users",
          condition: "Save 40% on eligible merchandise plus free standard shipping.",
          validTill: "31 Dec 2026",
        },
        {
          id: "jockey3",
          title: "Jockey Discount Code: Save 25% on Your Purchase",
          savings: "SAVE 25% OFF",
          userType: "All Users",
          condition: "Take 25% off eligible Jockey products.",
          validTill: "31 Dec 2026",
        },
        {
          id: "jockey4",
          title: "Jockey Discount Code: Save 25% on Orders Over $100",
          savings: "SAVE 25% OFF",
          userType: "All Users",
          condition: "Get 25% off when your order reaches $100 or more.",
          validTill: "31 Dec 2026",
        },
        {
          id: "jockey5",
          title: "Jockey Coupon Code: Save 20% on Your Order",
          savings: "SAVE 20% OFF",
          userType: "All Users",
          condition: "Receive 20% off qualifying purchases.",
          validTill: "31 Dec 2026",
        },
        {
          id: "jockey6",
          title: "Jockey Coupon Code: Save 15% on Your Purchase",
          savings: "SAVE 15% OFF",
          userType: "All Users",
          condition: "Take 15% off eligible Jockey merchandise.",
          validTill: "31 Dec 2026",
        },
        {
          id: "jockey7",
          title: "Jockey Offers Code: Extra 15% Off Clearance",
          savings: "EXTRA 15% OFF",
          userType: "All Users",
          condition: "Get an extra 15% off clearance products; no minimum purchase.",
          validTill: "31 Dec 2026",
        },
        {
          id: "jockey8",
          title: "Jockey Offers Code: Marvel Collection From ₹1,099",
          savings: "FROM ₹1,099 DEAL",
          userType: "All Users",
          condition: "Buy Marvel Doctor Doom & Avengers graphic tees from ₹1,099.",
          validTill: "31 Dec 2026",
        },
        {
          id: "jockey9",
          title: "Jockey Voucher Code: Kids Collection Deals",
          savings: "KIDS COLLECTION DEAL",
          userType: "All Users",
          condition: "Boy's Super Combed Cotton Graphic Jacket starts at ₹1,399.",
          validTill: "31 Dec 2026",
        },
        {
          id: "jockey10",
          title: "Jockey Voucher Code: Everyday Essentials",
          savings: "ESSENTIALS DEAL",
          userType: "All Users",
          condition: "Tactel Microfiber Period Panty from ₹599; 3-pack hipsters from ₹529.",
          validTill: "31 Dec 2026",
        },
        {
          id: "jockey11",
          title: "Jockey Sales: Apparel, Innerwear & Marvel Collection",
          savings: "COLLECTION SALE DEAL",
          userType: "All Users",
          condition: "Shop Marvel apparel, essentials, kidswear, and innerwear.",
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

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-2xl font-black text-black">
              Jockey x Marvel: Superhero-Inspired Everyday Style
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Marvel fans have another reason to explore Jockey&apos;s collections. The brand has introduced Marvel-inspired merchandise featuring popular superhero characters and designs, bringing a pop-culture twist to everyday clothing.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              The Jockey India collection includes Marvel Avengers graphic-printed oversized T-shirts, Spider-Man printed briefs, and other character-inspired products. One of the standout designs features Doctor Doom, a character generating considerable interest among Marvel fans ahead of Avengers: Doomsday.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              The collection brings together everyday comfort and superhero-inspired graphics, making it an interesting option for fans who like incorporating their favourite fictional characters into their casual wardrobe.
            </p>
            <p className="text-gray-700 font-bold text-xs sm:text-sm pt-2 border-t border-[#f2f2f2]">
              Product availability and designs vary by market. The Marvel products mentioned here are listed on Jockey India and should not be assumed to be available through Jockey USA.
            </p>
          </div>

          <div className="space-y-6 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-2xl font-black text-black">
              Shop Jockey Underwear, Bras and Everyday Essentials
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Jockey is known for its extensive range of men&apos;s and women&apos;s underwear, alongside apparel and sleepwear. Its collections offer different cuts, fits, fabrics, and styles to suit everyday clothing preferences.
            </p>

            <div className="space-y-3 pt-2">
              <h3 className="text-xl font-black text-[#056bfa]">
                Jockey for Men
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                The men&apos;s collection features underwear, undershirts, apparel, sleepwear, and accessories. Whether you need comfortable daily essentials or relaxed clothing for home, explore these categories:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 font-bold text-sm sm:text-base">
                <li>
                  <strong className="text-black font-black">Jockey Boxers:</strong> Browse boxer shorts, boxer briefs, and other styles in different fabrics, lengths, and fits.
                </li>
                <li>
                  <strong className="text-black font-black">Jockey Underpants:</strong> Discover briefs, trunks, boxer briefs, and multipacks for everyday wear.
                </li>
                <li>
                  <strong className="text-black font-black">Jockey Men&apos;s Thong:</strong> Explore available thong styles alongside the wider men&apos;s underwear collection.
                </li>
                <li>
                  <strong className="text-black font-black">Jockey Vests:</strong> Shop crew-neck, V-neck, and tank undershirts that work as everyday layering essentials.
                </li>
                <li>
                  <strong className="text-black font-black">Jockey Pyjama:</strong> Find comfortable pajama bottoms, sleep tops, and coordinated sleepwear options.
                </li>
                <li>
                  <strong className="text-black font-black">Men&apos;s Apparel:</strong> Explore T-shirts, sweatshirts, activewear, and other casual clothing.
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#f2f2f2]">
              <h3 className="text-xl font-black text-[#056bfa]">
                Jockey Women
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                The women&apos;s collection combines everyday underwear, bras, sleepwear, and apparel. From simple everyday basics to supportive designs, Jockey offers different options to suit individual preferences.
              </p>
              <p className="text-gray-700 font-bold text-sm sm:text-base">
                Popular categories include:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 font-bold text-sm sm:text-base">
                <li>
                  <strong className="text-black font-black">Jockey Bra:</strong> Explore everyday bras, bralettes, and sports bras in different styles and support levels.
                </li>
                <li>
                  <strong className="text-black font-black">Jockey Elance:</strong> Discover the popular Elance collection, featuring cotton underwear in different cuts and multipack options.
                </li>
                <li>
                  <strong className="text-black font-black">Jockey Hipster:</strong> Browse hipster underwear designed for comfortable everyday wear.
                </li>
                <li>
                  <strong className="text-black font-black">Jockey Ladies Underwear:</strong> Shop bikinis, briefs, boyshorts, thongs, and other women&apos;s underwear styles.
                </li>
                <li>
                  <strong className="text-black font-black">Jockey Sleepwear:</strong> Explore pajama sets, sleep tops, and comfortable lounge bottoms.
                </li>
                <li>
                  <strong className="text-black font-black">Women&apos;s Apparel:</strong> Find casual clothing, activewear, and versatile wardrobe staples.
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              How to Use Jockey Coupon Codes on CouponsBit
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Want to save more on your next Jockey purchase? Follow these simple steps to redeem a Jockey promo code through CouponsBit:
            </p>
            <ol className="list-decimal list-inside space-y-2.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Visit CouponsBit and navigate to the Jockey store page.</li>
              <li>Browse the latest Jockey coupon codes and promotional offers.</li>
              <li>Select an offer that matches your shopping requirements.</li>
              <li>Copy the coupon code if the selected promotion requires one.</li>
              <li>Visit the official Jockey USA website and add your preferred products to the shopping bag.</li>
              <li>Proceed to checkout and locate the promotional code field.</li>
              <li>Enter your copied coupon code and apply it to your order.</li>
              <li>Check that the discount has been applied before completing your purchase.</li>
            </ol>
            <p className="text-gray-600 font-semibold text-sm pt-2 border-t border-[#f2f2f2]">
              Remember to review the coupon&apos;s eligibility requirements, exclusions, and expiration date before checking out.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa]">
              Shop Jockey and Save More with CouponsBit
            </h3>
            <p>
              From everyday Jockey underpants and comfortable boxers to women&apos;s bras, Elance underwear, and cozy sleepwear, Jockey offers a wide selection of essentials for men and women. Its apparel collections and character-inspired collaborations also bring more variety to everyday dressing.
            </p>
            <p>
              Whether you are refreshing your underwear drawer, looking for comfortable sleepwear, or exploring seasonal apparel, check the latest Jockey sale offers before shopping.
            </p>
            <p>
              Visit CouponsBit to discover available Jockey coupon codes, discount offers, and promotional deals. Choose an eligible offer, apply your savings at checkout, and enjoy shopping for everyday comfort at Jockey USA.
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
            Frequently Asked Questions
          </h3>

          {[
            {
              q: "1. Where can I find the latest Jockey coupon codes?",
              a: "You can visit CouponsBit's Jockey store page to explore the latest available coupon codes, promotional offers, and discounts. Check the offer terms before applying a code to your purchase.",
            },
            {
              q: "2. Does Jockey offer discounts on men's underwear?",
              a: "Yes. Jockey features promotional deals on selected men's underwear, including boxers, boxer briefs, briefs, trunks, and multipacks. The discounts and eligible products depend on ongoing promotions.",
            },
            {
              q: "3. Can I find Jockey bras and women's underwear on sale?",
              a: "Yes. Jockey regularly features promotional offers on selected women's bras, bralettes, bikinis, hipsters, briefs, and other underwear styles.",
            },
            {
              q: "4. Does Jockey sell sleepwear and pyjamas?",
              a: "Yes. Jockey offers sleepwear and loungewear for men and women, including sleep tops, pajama bottoms, and comfortable lounge clothing.",
            },
            {
              q: "5. Does Jockey have a Marvel collection?",
              a: "Jockey has introduced Marvel-inspired merchandise, including Avengers graphic T-shirts and Spider-Man-themed underwear. The Doctor Doom designs are particularly relevant to Marvel fans anticipating Avengers: Doomsday. However, product availability varies by country, and the verified Marvel listings mentioned on this page are from Jockey India.",
            },
            {
              q: "6. Does Jockey offer a rewards programme?",
              a: "Yes. Jockey Rewards allows members to earn points through purchases and other eligible activities. Members can redeem accumulated points for dollar-off rewards and access additional membership benefits. Check the official website for current programme terms.",
            },
            {
              q: "7. Does Jockey offer free shipping?",
              a: "Jockey USA advertises free standard shipping on qualifying orders. The website currently displays a $99 free-shipping threshold for general shoppers, while Jockey Rewards members may qualify for a lower threshold depending on their membership tier.",
            },
            {
              q: "8. Can I combine Jockey coupon codes with other promotions?",
              a: "Coupon stacking depends on the terms of the individual offer. Some promotional codes cannot be combined with other discounts, so check the applicable conditions before completing your purchase.",
            },
            {
              q: "9. Does Jockey accept returns and exchanges?",
              a: "Jockey advertises free returns and exchanges every day. However, product eligibility and other conditions may apply. Review the official returns policy before initiating a return.",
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
            Popular Jockey Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              "Jockey Coupon Code",
              "Jockey Boxers",
              "Jockey Elance",
              "Jockey Bra",
              "Jockey Hipster",
              "Jockey x Marvel",
              "Jockey Sleepwear",
              "Jockey Rewards",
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
            Today&apos;s Top Jockey Deals
          </h3>
          <div className="space-y-5">
            {JOCKEY_COUPONS.slice(0, 5).map((coupon, i) => (
              <div
                key={i}
                onClick={() => handleCopy(coupon)}
                className="flex items-center gap-4 group cursor-pointer p-2 -mx-2 rounded-2xl hover:bg-[#fafafa] transition-colors"
              >
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shrink-0">
                  J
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
                  aria-label={`Get Jockey deal: ${coupon.topLabel} ${coupon.mainValue}`}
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
