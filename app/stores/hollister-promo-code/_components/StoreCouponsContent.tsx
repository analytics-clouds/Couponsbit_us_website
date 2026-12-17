"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight, Star, Tag, Percent, Users, BadgeCheck, ExternalLink,
  ShieldCheck, PiggyBank, RefreshCw, ChevronDown, CheckCircle, LayoutGrid,
  Shirt, Truck, RotateCcw, Award, Gift,
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { Coupon, HOLLISTER_COUPONS } from "./offers";

interface StoreItem { name: string; logo: string; dealText: string; href: string; }

const RELATED_STORES: StoreItem[] = [
  { name: "Vans",     logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp",     dealText: "Up to 50% OFF",  href: "/stores/vans-promo-code" },
  { name: "Puma",     logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp",     dealText: "Up to 40% OFF",  href: "/stores/puma-promo-code" },
  { name: "Carhartt", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp",  dealText: "Up to 25% OFF",  href: "/stores/carhartt-promo-code" },
  { name: "Outln",    logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796055823/outln-logo.webp",    dealText: "Up to 50% OFF",  href: "/stores/outln-promo-code" },
  { name: "One8",     logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/one8-logo.webp",     dealText: "Up to 40% OFF",  href: "/stores/one8-promo-code" },
  { name: "Xteink",   logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/xteink-logo.webp",   dealText: "Up to 30% OFF",  href: "/stores/xteink-promo-code" },
];

const STORE_URL = "https://www.hollisterco.com";
const BRAND = "#056bfa";

export default function HollisterCouponsContent() {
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
              <span className="text-black font-extrabold">Hollister</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp" alt="Hollister" width={112} height={112} className="w-full h-full object-contain p-2" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Hollister Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1,2,3,4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(28.4k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Refresh your wardrobe with the latest Hollister Promo Code offers, including up to 60% off clearance clothing and up to 10% savings through Loyalty Rewards. You can also shop clearance graphic tees from INR1,513.79, joggers from INR2,365.83, and layered shirts from INR2,555.17. Our verified offers are regularly updated for Dec 2026, helping you find the best working Hollister Discount Code deals on clothing, jackets, and everyday fashion essentials.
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
                    { icon: Users, val: "8M+", label: "Users" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg bg-gradient-to-br from-[#1e3a5f] to-[#0d2240] flex items-center justify-center">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="flex flex-col items-center justify-center w-full h-full gap-4">
                    <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp" alt="Hollister Promo Code" width={180} height={90} className="object-contain max-h-[100px]" fetchPriority="high" />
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
                { icon: Star, title: "Top Deals", sub: "Best Hollister clothing offers" },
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
                <div className="mb-10"><h2 className="text-2xl font-black text-black leading-tight">Hollister Coupon Codes & Offers</h2></div>
                {HOLLISTER_COUPONS.map((coupon) => (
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
                            <button onClick={() => handleCopy(coupon)} aria-label={`Get Hollister deal: ${coupon.title}`} className="w-full lg:w-auto text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block" style={{ backgroundColor: BRAND }}>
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
  <h3 className="text-black font-black text-lg mb-6">Create Stylish Hollister Outfits</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    One of the best things about casual fashion is how easily you can mix and match different wardrobe essentials. Hollister outfits can be styled for everyday activities, weekend plans, vacations, and relaxed occasions.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Here are a few outfit ideas to consider:
  </p>

  <h4 className="text-black font-black text-base mb-2">Everyday casual</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Pair a basic Hollister tee with straight-leg jeans and sneakers for an effortless look.
  </p>

  <h4 className="text-black font-black text-base mb-2">Relaxed weekend style</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Combine a hoodie with baggy denim or joggers for comfortable everyday dressing.
  </p>

  <h4 className="text-black font-black text-base mb-2">Summer-ready look</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Style a casual dress with sandals and simple accessories for a warm-weather outfit.
  </p>

  <h4 className="text-black font-black text-base mb-2">Beach vacation</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Combine Hollister bikinis or swimwear with lightweight cover-ups and summer accessories.
  </p>

  <h4 className="text-black font-black text-base mb-2">Cool-weather layering</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Wear a Hollister sweater or jacket with denim for a comfortable seasonal outfit.
  </p>

  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Explore different clothing categories and experiment with combinations to create looks that reflect your personal style.
  </p>
</div>

<div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Where to Find a Hollister Outlet and Sale Deals?</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    If you're searching for a Hollister outlet, discounted clothing, or seasonal promotions, there are several ways to explore available savings.
  </p>

  <h4 className="text-black font-black text-base mb-2">Hollister online sale</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Visit the official Hollister site and browse its sale and clearance sections for selected discounted clothing, denim, swimwear, and accessories.
  </p>

  <h4 className="text-black font-black text-base mb-2">Hollister outlet mall</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Shoppers can also look for Hollister outlet locations at participating outlet malls. Check the official store locator to find nearby locations and confirm their details.
  </p>

  <h4 className="text-black font-black text-base mb-2">Seasonal promotions</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Keep an eye on major shopping events and seasonal sales for potential discounts on popular clothing categories.
  </p>

  <h4 className="text-black font-black text-base mb-2">CouponsBit deals</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Visit CouponsBit to discover available Hollister promo codes, discount offers, and shopping deals before completing your order.
  </p>

  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Remember that outlet availability, product selection, and promotional conditions can vary between stores and online shopping.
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
          CouponsBit Fashion Guide
        </span>

        <h2 className="text-3xl sm:text-4xl font-black text-black mb-8 leading-tight italic tracking-tight">
          Hollister Promo Codes, Clothing Deals &amp; Discounts
        </h2>

        <div
          className={cn(
            "text-gray-600 font-semibold leading-relaxed space-y-8 relative transition-all duration-300",
            !isReadMore && "max-h-[540px] overflow-hidden"
          )}
        >
          <p>
            Looking to refresh your wardrobe with comfortable, laid-back fashion? Hollister brings together casual clothing, everyday essentials, and trend-inspired styles for men and women. From classic Hollister jeans and cozy hoodies to summer-ready Hollister swimsuits and versatile dresses, the brand offers plenty of options for creating effortless outfits. Before shopping, visit CouponsBit to explore the latest Hollister promo codes, discount offers, and clothing deals that can help you save on your favorite styles.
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
      {HOLLISTER_COUPONS.map((item, i, arr) => {
        const isLast = i === arr.length - 1;
        const borderClass = !isLast ? "border-b border-slate-100" : "";
        const zebraClass = i % 2 === 1 ? "bg-slate-50/40" : "bg-white";
        const savingsLabel = `${item.topLabel} ${item.mainValue} ${item.offText}`.trim();
        const keyCondition = item.points?.[0] || item.description;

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
                {savingsLabel}
              </span>
            </td>

            {/* Eligibility */}
            <td className="p-5 align-middle font-bold text-slate-700 whitespace-nowrap">
              {item.userType}
            </td>

            {/* Key Conditions */}
            <td className="p-5 align-middle font-semibold text-slate-600 max-w-[240px]">
              {keyCondition}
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
              About Hollister
            </h3>
            <p>
              Hollister Co. is an American lifestyle clothing brand under Abercrombie &amp; Fitch Co. Known for its relaxed California-inspired aesthetic, the brand focuses on casual fashion, comfortable fits, and youthful designs. Its collections are designed for shoppers who enjoy effortless everyday dressing, whether they&apos;re putting together a weekend outfit, updating their denim collection, or getting ready for a vacation.
            </p>
            <p>
              Hollister offers clothing, footwear, fragrances, and accessories for men and women. Its product range includes tops, jeans, shorts, dresses, swimwear, jackets, and sweatshirts. With a mix of seasonal collections, everyday basics, and trend-led designs, Hollister makes it easy to find pieces for different occasions and personal styles.
            </p>
          </div>

          <div className="space-y-6 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-2xl font-black text-black">
              Explore Hollister Clothing Collections
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Whether you&apos;re looking for everyday basics or statement pieces, Hollister clothing collections offer plenty of options to build a versatile wardrobe.
            </p>

            <div className="space-y-3 pt-2">
              <h3 className="text-xl font-black text-[#056bfa]">
                Hollister Jeans and Denim
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Hollister jeans are among the brand&apos;s popular wardrobe staples. The collection includes different fits and silhouettes, allowing shoppers to find denim that suits their preferences.
              </p>
              <p className="text-gray-700 font-bold text-sm sm:text-base">
                You can explore styles such as:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 font-bold text-sm sm:text-base">
                <li>
                  <strong className="text-black font-black">Baggy jeans</strong> for a relaxed, contemporary look.
                </li>
                <li>
                  <strong className="text-black font-black">Straight-leg jeans</strong> for versatile everyday styling.
                </li>
                <li>
                  <strong className="text-black font-black">Bootcut jeans</strong> for a classic silhouette.
                </li>
                <li>
                  <strong className="text-black font-black">Flare jeans</strong> for a more statement-making outfit.
                </li>
                <li>
                  <strong className="text-black font-black">Slim and loose-fit jeans</strong> for different styling preferences.
                </li>
              </ul>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Hollister denim collections also include jean shorts and other casual bottoms, making them suitable for year-round styling.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#f2f2f2]">
              <h3 className="text-xl font-black text-[#056bfa]">
                Hollister Sweaters and Hoodies
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                For comfortable layering, Hollister sweaters and hoodies are worth exploring. The collection features casual designs that work well with jeans, joggers, shorts, and other everyday essentials.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Hollister sweaters and cardigans are suitable for cooler days, while hoodies and sweatshirts offer relaxed options for casual outings, travel, and lounging. You can explore different colors, graphics, and fits to find pieces that complement your wardrobe.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#f2f2f2]">
              <h3 className="text-xl font-black text-[#056bfa]">
                Hollister Jackets
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                A good jacket can bring an outfit together while adding an extra layer of comfort. Hollister jackets include casual outerwear options designed for different seasons and styling preferences.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                From lightweight layering pieces to warmer coats, shoppers can explore different designs for everyday wear. Pair a jacket with Hollister denim, a basic tee, or a hoodie to create an easy casual outfit.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#f2f2f2]">
              <h3 className="text-xl font-black text-[#056bfa]">
                Hollister Dresses
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Hollister dresses offer options for different occasions, from casual daytime plans to relaxed summer outings. Explore different lengths, patterns, and silhouettes to find styles that match your preferences.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                You can pair dresses with sneakers, sandals, or other accessories to create outfits that work for everyday activities, vacations, and casual get-togethers.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#f2f2f2]">
              <h3 className="text-xl font-black text-[#056bfa]">
                Shop Hollister Swimsuits and Swimwear
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Planning a beach vacation, pool day, or summer getaway? Hollister swimwear offers options for shoppers looking for comfortable and stylish swim essentials.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                The women&apos;s collection includes Hollister bikinis, one-piece swimsuits, and other swim styles featuring different colors, prints, and designs. You can explore separate tops and bottoms to create combinations that suit your preferences.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Hollister also offers men&apos;s swimwear, including swim trunks and other warm-weather essentials. Whether you&apos;re preparing for a vacation or updating your summer wardrobe, explore the available collections to find suitable options.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-black text-black">
              Does Hollister Offer a Student Discount?
            </h3>
            <p>
              Students looking to update their wardrobes can check the official Hollister student discount page for available savings opportunities. Hollister provides a dedicated student discount section on its US website, where shoppers can review applicable promotions and eligibility requirements.
            </p>
            <p>
              Student offers may require verification and can vary depending on the promotional period. Check the official terms before placing an order to confirm the discount, eligible products, and redemption process.
            </p>
            <p>
              You can also visit CouponsBit to explore additional Hollister promo codes and deals that may help you save on your purchase.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              How to Use Hollister Promo Codes on CouponsBit
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Finding a suitable Hollister discount code can make your next clothing purchase more affordable. Follow these steps to redeem an available offer:
            </p>
            <ol className="list-decimal list-inside space-y-2.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Visit the Hollister store page on CouponsBit.</li>
              <li>Browse the available promo codes and discount offers.</li>
              <li>Select the deal that best matches your shopping requirements.</li>
              <li>Click through to the official Hollister website.</li>
              <li>Add your preferred clothing, jeans, swimwear, or accessories to your shopping bag.</li>
              <li>Enter the promo code in the designated discount field, if required.</li>
              <li>Apply the code and check that the discount is reflected in your order total before completing checkout.</li>
            </ol>
            <p className="text-gray-600 font-semibold text-sm pt-2 border-t border-[#f2f2f2]">
              Always review the offer&apos;s terms and conditions, as some promotions may exclude clearance products or selected categories.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              Tips to Save More When Shopping at Hollister
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Want to get more value from your Hollister shopping experience? Keep these tips in mind:
            </p>
            <ul className="list-disc list-inside space-y-2.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>
                <strong className="text-black font-black">Explore the sale section:</strong> Check discounted collections before purchasing full-price items.
              </li>
              <li>
                <strong className="text-black font-black">Shop seasonal collections:</strong> Look for promotions on swimwear, jackets, sweaters, and other seasonal essentials.
              </li>
              <li>
                <strong className="text-black font-black">Compare promo codes:</strong> Check available CouponsBit offers to find a discount that suits your order.
              </li>
              <li>
                <strong className="text-black font-black">Check student offers:</strong> If eligible, explore the official student discount page for additional savings.
              </li>
              <li>
                <strong className="text-black font-black">Join Hollister House Rewards:</strong> Explore the brand&apos;s loyalty program for member benefits and promotional opportunities.
              </li>
              <li>
                <strong className="text-black font-black">Check shipping offers:</strong> Review the current free shipping requirements before placing your order.
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa]">
              Shop Hollister and Save More with CouponsBit
            </h3>
            <p>
              From everyday Hollister clothing and classic denim to comfortable hoodies, stylish dresses, and vacation-ready swimwear, the brand offers plenty of options for building a versatile wardrobe. Whether you&apos;re shopping for new Hollister outfits, looking for a student discount, or exploring outlet deals, checking available promotions before checkout can help you get more value from your purchase. Visit CouponsBit to discover the latest Hollister promo codes, clothing discounts, and special offers for your next shopping trip.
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
              q: "1. Where can I find Hollister promo codes?",
              a: "You can visit CouponsBit to explore available Hollister promo codes, discount offers, and clothing deals. Check the offer details to understand the applicable conditions before using a code.",
            },
            {
              q: "2. Does Hollister offer a student discount?",
              a: "Hollister has a dedicated student discount page on its US website. Students can check the page for current offers, eligibility requirements, and verification instructions.",
            },
            {
              q: "3. Where can I buy Hollister swimsuits and bikinis?",
              a: "You can shop for Hollister swimsuits, bikinis, and other swimwear through the official Hollister website. The collection includes different styles, prints, and designs for various preferences.",
            },
            {
              q: "4. Does Hollister have an outlet?",
              a: "Hollister has outlet locations at selected shopping destinations, along with online sale and clearance sections. Use the official store locator to check nearby outlet locations.",
            },
            {
              q: "5. What types of jeans does Hollister sell?",
              a: "Hollister offers several denim styles, including baggy, straight, bootcut, flare, slim, and loose-fit jeans. Availability and fits vary across men's and women's collections.",
            },
            {
              q: "6. Can I find Hollister hoodies and sweaters on sale?",
              a: "Yes. Selected Hollister hoodies, sweatshirts, sweaters, and other clothing items may feature discounts during seasonal promotions and clearance sales. Check the official sale section and CouponsBit for available offers.",
            },
            {
              q: "7. Does Hollister offer clothing for men and women?",
              a: "Yes. Hollister offers clothing collections for both men and women, including jeans, tops, hoodies, jackets, swimwear, and other everyday essentials.",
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
            Popular Hollister Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              "Hollister Jeans",
              "Hollister Hoodies",
              "Hollister Swimsuits",
              "Hollister Dresses",
              "Hollister Jackets",
              "Hollister Promo Code",
              "Hollister Student Discount",
              "Hollister House Rewards",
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
            Today&apos;s Top Hollister Deals
          </h3>
          <div className="space-y-5">
            {HOLLISTER_COUPONS.slice(0, 5).map((coupon, i) => (
              <div
                key={i}
                onClick={() => handleCopy(coupon)}
                className="flex items-center gap-4 group cursor-pointer p-2 -mx-2 rounded-2xl hover:bg-[#fafafa] transition-colors"
              >
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shrink-0">
                  H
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
                  aria-label={`Get Hollister deal: ${coupon.topLabel} ${coupon.mainValue}`}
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
