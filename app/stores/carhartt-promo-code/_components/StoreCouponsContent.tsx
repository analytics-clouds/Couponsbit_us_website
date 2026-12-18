"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight, Star, Tag, Percent, Users, BadgeCheck, ExternalLink,
  ShieldCheck, PiggyBank, RefreshCw, ChevronDown, CheckCircle, LayoutGrid,
  Shirt, Truck, Award, HardHat, Package,
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { Coupon, CARHARTT_COUPONS } from "./offers";

interface StoreItem { name: string; logo: string; dealText: string; href: string; }

const RELATED_STORES: StoreItem[] = [
  { name: "Vans",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp",     dealText: "Up to 50% OFF", href: "/stores/vans-promo-code" },
  { name: "Hollister", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp",dealText: "Up to 30% OFF", href: "/stores/hollister-promo-code" },
  { name: "Puma",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp",     dealText: "Up to 40% OFF", href: "/stores/puma-promo-code" },
  { name: "Outln",     logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796055823/outln-logo.webp",    dealText: "Up to 50% OFF", href: "/stores/outln-promo-code" },
  { name: "One8",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/one8-logo.webp",     dealText: "Up to 40% OFF", href: "/stores/one8-promo-code" },
  { name: "Xteink",    logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/xteink-logo.webp",   dealText: "Up to 30% OFF", href: "/stores/xteink-promo-code" },
];

const STORE_URL = "https://www.carhartt.com";
const BRAND = "#056bfa";

export default function CarharttCouponsContent() {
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
              <span className="text-black font-extrabold">Carhartt</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp" alt="Carhartt" width={112} height={112} className="w-full h-full object-contain p-2" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Carhartt Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1,2,3,4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(19.6k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Save more with the latest Carhartt promo code, featuring up to 15% off eligible workwear plus free shipping on orders over $125 in Dec 2026. You'll also find extra 15% off selected items and storewide savings on jackets, hoodies, boots, pants, and accessories. Looking for a Carhartt discount code? We regularly update and verify working offers, making it easy to grab dependable workwear and outdoor gear at lower prices before these limited-time deals end.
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
                    { icon: Users, val: "3M+", label: "Customers" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg bg-gradient-to-br from-[#8b4513] to-[#5c2d0e] flex items-center justify-center">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="flex flex-col items-center justify-center w-full h-full gap-4">
                    <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp" alt="Carhartt Promo Code" width={180} height={90} className="object-contain max-h-[100px]" fetchPriority="high" />
                    <span className="text-white font-black text-lg tracking-widest uppercase">Shop Workwear</span>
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
                { icon: Star, title: "Top Deals", sub: "Best Carhartt workwear offers" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank, title: "Big Savings", sub: "Save up to 40% on workwear" },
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
                <div className="mb-10"><h2 className="text-2xl font-black text-black leading-tight">Carhartt Coupon Codes & Offers</h2></div>
                {CARHARTT_COUPONS.map((coupon) => (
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
                            <button onClick={() => handleCopy(coupon)} aria-label={`Get Carhartt deal: ${coupon.title}`} className="w-full lg:w-auto text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block" style={{ backgroundColor: BRAND }}>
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
  <h3 className="text-black font-black text-lg mb-6">Carhartt Sale: Explore the Latest Deals and Offers</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    A Carhartt sale is a great opportunity to upgrade your workwear wardrobe without paying full price. The official US website features promotional discounts on selected clothing, outerwear, sweatshirts, footwear, and accessories.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Here are some of the current offers worth exploring:
  </p>

  <h4 className="text-black font-black text-base mb-2">Hoodies and Sweatshirts Sale</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Get up to 40% off selected hoodies and sweatshirts.
  </p>

  <h4 className="text-black font-black text-base mb-2">Men's Workwear Sale</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Explore reduced prices on selected men's shirts, jackets, pants, and other workwear essentials.
  </p>

  <h4 className="text-black font-black text-base mb-2">Women's Clothing Deals</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Find promotional prices on selected women's jackets, sweatshirts, shirts, and everyday apparel.
  </p>

  <h4 className="text-black font-black text-base mb-2">Daily Deals</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Browse limited-time discounts on selected Carhartt products, including workwear, footwear, and accessories.
  </p>

  <h4 className="text-black font-black text-base mb-2">Clearance Offers</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Shop the sale and clearance sections for selected products at reduced prices.
  </p>

  <h4 className="text-black font-black text-base mb-2">Seasonal Promotions</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Look out for special discounts on cold-weather clothing, outerwear, and seasonal essentials.
  </p>

  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Carhartt also advertises savings of up to 50% on selected gear throughout the year. Discounts vary by product and availability, so check CouponsBit for the latest Carhartt deals before checking out.
  </p>
</div>

<div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Why Shop from Carhartt?</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Carhartt has established itself as a recognised American workwear brand through its focus on durable materials, functional designs, and practical clothing.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Here are some reasons shoppers explore its collections:
  </p>

  <h4 className="text-black font-black text-base mb-2">Workwear Heritage</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Established in 1889, Carhartt has a long history of making clothing for hardworking people.
  </p>

  <h4 className="text-black font-black text-base mb-2">Durable Construction</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Discover workwear featuring rugged fabrics, reinforced construction, and practical details.
  </p>

  <h4 className="text-black font-black text-base mb-2">Functional Technologies</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Explore Rain Defender®, Storm Defender®, Force®, Rugged Flex®, and other product technologies.
  </p>

  <h4 className="text-black font-black text-base mb-2">Men's and Women's Collections</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Find workwear and casual apparel for different fits and preferences.
  </p>

  <h4 className="text-black font-black text-base mb-2">Groundbreakers Rewards</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Earn points on eligible purchases and redeem them for future discounts.
  </p>

  <h4 className="text-black font-black text-base mb-2">Military and First Responder Savings</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Eligible customers can access a 15% discount after ID.me verification.
  </p>

  <h4 className="text-black font-black text-base mb-2">Carhartt Reworked</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Explore pre-owned and gently used Carhartt gear through its resale programme.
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
          Carhartt Coupon Code: Save on Workwear, Jackets, Boots &amp; Apparel
        </h2>

        <div
          className={cn(
            "text-gray-600 font-semibold leading-relaxed space-y-6 relative transition-all duration-300",
            !isReadMore && "max-h-[540px] overflow-hidden"
          )}
        >
          <p>
            When your work demands clothing that can keep up, durability and functionality matter. Carhartt has been making hardworking apparel and gear since 1889, building a reputation for rugged workwear designed for demanding jobs and everyday use. From durable work jackets and heavyweight hoodies to work pants, overalls, boots, and accessories, the brand offers clothing built around comfort, practicality, and long-lasting performance.
          </p>
          <p>
            Whether you work in construction, manufacturing, agriculture, or other hands-on professions, Carhartt has a wide selection of workwear to explore. Its collections also appeal to outdoor enthusiasts and shoppers who prefer rugged everyday clothing with practical features.
          </p>
          <p>
            Shopping for a wardrobe upgrade? Visit CouponsBit to discover the latest Carhartt coupon codes, discount offers, and sale deals. Find eligible promotions on your favourite workwear and save more on your next purchase.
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
          id: "carhartt1",
          title: "Carhartt Promo Code: Storewide Savings",
          savings: "STOREWIDE DEAL",
          userType: "All Users",
          condition: "Find special pricing on workwear, jackets, boots, and accessories.",
          validTill: "31 Dec 2026",
        },
        {
          id: "carhartt2",
          title: "Carhartt Promo Code: Free Shipping on Orders Over $125",
          savings: "FREE SHIPPING",
          userType: "All Users",
          condition: "Valid on eligible orders of $125 or more.",
          validTill: "31 Dec 2026",
        },
        {
          id: "carhartt3",
          title: "Carhartt Discount Code: Free Storewide Shipping",
          savings: "FREE SHIPPING",
          userType: "All Users",
          condition: "No shipping fees on eligible storewide orders.",
          validTill: "31 Dec 2026",
        },
        {
          id: "carhartt4",
          title: "Carhartt Discount Code: Free Shipping on Select Items",
          savings: "FREE SHIPPING",
          userType: "All Users",
          condition: "Covers selected apparel and accessories.",
          validTill: "31 Dec 2026",
        },
        {
          id: "carhartt5",
          title: "Carhartt Coupon Code: Save Up to 15%",
          savings: "UP TO 15% OFF",
          userType: "All Users",
          condition: "Save up to 15% on workwear, outerwear, and daily basics.",
          validTill: "31 Dec 2026",
        },
        {
          id: "carhartt6",
          title: "Carhartt Coupon Code: Extra 15% Off",
          savings: "EXTRA 15% OFF",
          userType: "All Users",
          condition: "Take an extra 15% off eligible selected items.",
          validTill: "31 Dec 2026",
        },
        {
          id: "carhartt7",
          title: "Carhartt Offers Code: Save Up to 10%",
          savings: "UP TO 10% OFF",
          userType: "All Users",
          condition: "Receive up to 10% off qualifying Carhartt merchandise.",
          validTill: "31 Dec 2026",
        },
        {
          id: "carhartt8",
          title: "Carhartt Offers Code: Shop Workwear for Less",
          savings: "WORKWEAR DEAL",
          userType: "All Users",
          condition: "Discounts cover selected jackets, hoodies, pants, and boots.",
          validTill: "31 Dec 2026",
        },
        {
          id: "carhartt9",
          title: "Carhartt Voucher Code: Free Shipping Deals",
          savings: "FREE SHIPPING",
          userType: "All Users",
          condition: "Applies to eligible products and qualifying order totals.",
          validTill: "31 Dec 2026",
        },
        {
          id: "carhartt10",
          title: "Carhartt Voucher Code: Seasonal Savings",
          savings: "SEASONAL DEAL",
          userType: "All Users",
          condition: "Limited-time savings across popular clothing categories.",
          validTill: "31 Dec 2026",
        },
        {
          id: "carhartt11",
          title: "Carhartt Sales: Storewide Deals & Offers",
          savings: "STOREWIDE SALE",
          userType: "All Users",
          condition: "Available while supplies last on men's and women's styles.",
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
              Carhartt Discount Program: Savings for Military, First Responders &amp; Nurses
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Carhartt recognises the people who work hard to keep communities safe and essential services running. Through its ID.me discount programme, the brand offers eligible military members, first responders, and nursing professionals an exclusive discount on qualifying purchases.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Eligible customers can receive 15% off apparel and accessories after successfully verifying their status through ID.me.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-2">
              Who Can Get the Carhartt Discount?
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Carhartt&apos;s discount programme is available to eligible members of the following communities:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Active-duty military personnel and eligible veterans.</li>
              <li>Eligible first responders.</li>
              <li>Eligible nursing professionals.</li>
            </ul>

            <h3 className="text-xl font-black text-[#056bfa] pt-2">
              How to Claim Your Carhartt Discount
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Follow these steps to access your discount:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 font-bold text-sm sm:text-base">
              <li>Visit the official Carhartt website and add your preferred products to your shopping cart.</li>
              <li>Proceed to checkout.</li>
              <li>Select the ID.me verification option.</li>
              <li>Sign in to your ID.me account or create one if you are new to the platform.</li>
              <li>Complete the required eligibility verification.</li>
              <li>Once verified, your 15% discount will be applied to your eligible purchase.</li>
            </ol>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              The discount is not valid on sale items, clearance products, or third-party collaboration merchandise. Other programme restrictions may apply.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-2xl font-black text-black">
              Shop Carhartt Workwear, Clothing and Accessories
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Carhartt offers clothing and gear designed for people who need functional apparel for demanding work environments. Its collections combine durable materials, practical designs, and different fits to support a variety of occupations and everyday activities.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Here are some of the popular categories to explore.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-2">
              Carhartt Jackets and Outerwear
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Carhartt jackets are among the brand&apos;s most recognisable products. Designed for different working conditions and weather requirements, the collection includes heavyweight outerwear, insulated jackets, and lighter layering options.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Popular options include:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Duck canvas work jackets.</li>
              <li>Insulated active jackets.</li>
              <li>Detroit-style jackets.</li>
              <li>Rain Defender® water-repellent outerwear.</li>
              <li>Yukon Extremes™ cold-weather jackets.</li>
              <li>Lightweight work coats and shirt jackets.</li>
            </ul>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Whether you need additional warmth for outdoor jobs or a durable layer for everyday wear, explore the available styles, insulation levels, and fits.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              Carhartt Work Pants and Overalls
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              A reliable pair of work pants is an essential part of a practical work wardrobe. Carhartt offers different styles designed to provide comfort, mobility, and durability throughout the workday.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Explore options such as:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Rugged Flex® work pants.</li>
              <li>Double-front work pants.</li>
              <li>Canvas utility pants.</li>
              <li>Cargo work pants.</li>
              <li>Denim work jeans.</li>
              <li>Bib overalls and coveralls.</li>
            </ul>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Many styles feature practical pockets, reinforced construction, and flexible fabrics to support movement during demanding tasks.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              Carhartt Hoodies and Sweatshirts
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Carhartt hoodies and sweatshirts combine everyday comfort with the brand&apos;s rugged aesthetic. The collection includes heavyweight, midweight, and lightweight options for different temperatures and layering preferences.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              You can explore graphic hoodies, logo sweatshirts, zip-up styles, and fleece-lined options. Look out for the ongoing hoodie and sweatshirt promotions to save on selected styles.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              Carhartt Shirts and T-Shirts
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              From basic pocket tees to durable work shirts, Carhartt offers versatile tops for different work environments and casual occasions.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Its collection includes:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Heavyweight pocket T-shirts.</li>
              <li>Long-sleeve work shirts.</li>
              <li>Flannel shirts.</li>
              <li>Button-down shirts.</li>
              <li>Henley shirts.</li>
              <li>Force® performance shirts.</li>
            </ul>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Carhartt Force® apparel is particularly worth exploring for shoppers looking for breathable, sweat-wicking options suited to active workdays.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              Carhartt Boots and Footwear
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Suitable footwear is important when working on construction sites, in warehouses, or across outdoor environments. Carhartt offers work footwear designed with different job requirements and protection features in mind.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Depending on the style, you can find:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Safety-toe work boots.</li>
              <li>Composite-toe footwear.</li>
              <li>Waterproof work boots.</li>
              <li>Slip-resistant shoes.</li>
              <li>Insulated boots.</li>
              <li>Work sneakers.</li>
            </ul>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Check the safety ratings, toe protection, sole construction, and workplace requirements before choosing your footwear.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              Carhartt Women&apos;s Workwear
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Carhartt also offers a dedicated women&apos;s collection designed around functional clothing, comfortable fits, and practical features.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Popular categories include women&apos;s work pants, overalls, jackets, hoodies, T-shirts, sweatshirts, and outerwear. The collection includes Rugged Flex® styles and other options designed to support movement and comfort during active days.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              Carhartt Accessories
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Complete your workwear wardrobe with accessories designed for everyday functionality.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Explore:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Carhartt beanies and caps.</li>
              <li>Work gloves.</li>
              <li>Belts and wallets.</li>
              <li>Backpacks and duffel bags.</li>
              <li>Socks.</li>
              <li>Work accessories and utility essentials.</li>
            </ul>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              These products also make practical gift options for people who appreciate durable, functional gear.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-2xl font-black text-black">
              Carhartt Groundbreakers Loyalty Program: Earn Rewards on Purchases
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              If you shop from Carhartt regularly, joining its Groundbreakers Loyalty Program can make your purchases more rewarding.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              The free membership programme offers benefits designed for frequent shoppers, including:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Earn Points: Get 1 point for every $1 spent on qualifying purchases.</li>
              <li>Redeem Rewards: Earn a $5 reward for every 100 points accumulated.</li>
              <li>Free Shipping: Enjoy free US ground shipping on every order placed through Carhartt.com.</li>
              <li>Early Access: Get access to new launches and limited-edition collections.</li>
              <li>Extended Returns: Access free and easy returns within 180 days, subject to programme conditions.</li>
            </ul>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              You can join the programme through the official Carhartt website and start earning points on eligible purchases.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              How to Use Carhartt Coupon Codes on CouponsBit
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Want to get more value from your next Carhartt purchase? Follow these simple steps to redeem an eligible coupon code through CouponsBit:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 font-bold text-sm sm:text-base">
              <li>Visit CouponsBit and navigate to the Carhartt store page.</li>
              <li>Browse the latest Carhartt coupon codes and available promotional offers.</li>
              <li>Select the offer that matches your shopping requirements.</li>
              <li>Copy the coupon code, if the promotion requires one.</li>
              <li>Visit the official Carhartt website and add your preferred products to your shopping cart.</li>
              <li>Proceed to checkout and locate the promo code field.</li>
              <li>Enter your copied code and apply it.</li>
              <li>Check that the discount has been deducted from your order total before completing your purchase.</li>
            </ol>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Always review the offer&apos;s terms, product exclusions, and expiry date before applying a discount.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa]">
              Shop Carhartt and Save More with CouponsBit
            </h3>
            <p>
              From rugged work jackets and durable overalls to heavyweight hoodies, functional work pants, and protective footwear, Carhartt offers clothing designed to keep up with demanding days. Its collections cater to hardworking professionals, outdoor enthusiasts, and shoppers who value practical, long-lasting apparel.
            </p>
            <p>
              Whether you are upgrading your workwear, shopping for everyday essentials, or looking for a practical gift, explore Carhartt&apos;s latest collections and seasonal promotions.
            </p>
            <p>
              Before checking out, visit CouponsBit to discover the latest Carhartt coupon codes, sale offers, and exclusive savings opportunities. Choose an eligible deal, apply your discount, and get more value from your next Carhartt purchase.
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
              q: "1. Where can I find the latest Carhartt coupon codes?",
              a: "You can visit CouponsBit's Carhartt store page to explore the latest available coupon codes, promotional offers, and sale deals. Check the offer conditions before applying a discount at checkout.",
            },
            {
              q: "2. Does Carhartt offer a military discount?",
              a: "Yes. Carhartt offers a 15% discount to eligible military members, first responders, and nursing professionals through its ID.me verification programme. The discount applies to qualifying apparel and accessories, with certain exclusions.",
            },
            {
              q: "3. Does Carhartt offer a student discount?",
              a: "Carhartt does not currently advertise a dedicated student discount on its official US website. Students can explore seasonal promotions, clearance deals, and other available offers to save on eligible products.",
            },
            {
              q: "4. Does Carhartt have a sale section?",
              a: "Yes. Carhartt has dedicated sale and clearance sections featuring discounts on selected men's and women's apparel, jackets, sweatshirts, work pants, footwear, and accessories.",
            },
            {
              q: "5. What is Carhartt known for?",
              a: "Carhartt is known for durable workwear, including duck canvas jackets, overalls, work pants, heavyweight hoodies, work shirts, and footwear. The brand also offers casual clothing and outdoor apparel.",
            },
            {
              q: "6. What is the Carhartt Groundbreakers Loyalty Program?",
              a: "Groundbreakers is Carhartt's free loyalty programme. Members earn 1 point for every $1 spent on qualifying purchases and receive a $5 reward for every 100 points. Other benefits include free shipping, early access to selected products, and extended returns.",
            },
            {
              q: "7. Does Carhartt offer free shipping?",
              a: "Yes. Groundbreakers members receive free US ground shipping on every order placed through Carhartt.com, with no minimum purchase requirement. Non-members may have different shipping thresholds and conditions.",
            },
            {
              q: "8. Can I use multiple Carhartt coupon codes on one order?",
              a: "No. According to Carhartt's official FAQ, only one promotional code can be applied to an order. Other exclusions and promotional conditions may also apply.",
            },
            {
              q: "9. Does Carhartt sell women's workwear?",
              a: "Yes. Carhartt has a dedicated women's collection featuring work pants, jackets, overalls, shirts, hoodies, sweatshirts, and other functional clothing.",
            },
            {
              q: "10. What is Carhartt Reworked?",
              a: "Carhartt Reworked is the brand's resale programme, offering pre-owned and gently used Carhartt gear. It gives shoppers another way to find Carhartt products while supporting the brand's efforts to reduce clothing waste.",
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
            Popular Carhartt Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              "Carhartt Coupon Code",
              "Carhartt Jackets",
              "Carhartt Work Pants",
              "Carhartt Hoodies",
              "Carhartt Boots",
              "Carhartt ID.me Discount",
              "Groundbreakers Loyalty",
              "Carhartt Reworked",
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
            Today&apos;s Top Carhartt Deals
          </h3>
          <div className="space-y-5">
            {CARHARTT_COUPONS.slice(0, 5).map((coupon, i) => (
              <div
                key={i}
                onClick={() => handleCopy(coupon)}
                className="flex items-center gap-4 group cursor-pointer p-2 -mx-2 rounded-2xl hover:bg-[#fafafa] transition-colors"
              >
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shrink-0">
                  C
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
                  aria-label={`Get Carhartt deal: ${coupon.topLabel} ${coupon.mainValue}`}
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
