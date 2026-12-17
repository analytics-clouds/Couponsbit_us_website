"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Star,
  Tag,
  Percent,
  Users,
  BadgeCheck,
  ExternalLink,
  ShieldCheck,
  PiggyBank,
  RefreshCw,
  ChevronDown,
  CheckCircle,
  LayoutGrid,
  Shirt,
  Truck,
  RotateCcw,
  Award,
  Search,
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { Coupon, VANS_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Puma",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp",     dealText: "Up to 40% OFF",  href: "/stores/puma-promo-code" },
  { name: "Hollister", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp", dealText: "Up to 30% OFF", href: "/stores/hollister-promo-code" },
  { name: "Carhartt",  logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp",  dealText: "Up to 25% OFF",  href: "/stores/carhartt-promo-code" },
  { name: "Outln",     logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796055823/outln-logo.webp",    dealText: "Up to 50% OFF",  href: "/stores/outln-promo-code" },
  { name: "One8",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/one8-logo.webp",     dealText: "Up to 40% OFF",  href: "/stores/one8-promo-code" },
  { name: "Xteink",    logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/xteink-logo.webp",   dealText: "Up to 30% OFF",  href: "/stores/xteink-promo-code" },
];

const STORE_URL = "https://www.vans.com";
const BRAND = "#056bfa";

export default function VansCouponsContent() {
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

      {/* Toast Notification */}
      <div className={cn(
        "fixed top-20 right-6 z-[60] bg-white rounded-2xl shadow-2xl border border-[#f0f0f0] p-4 flex items-center gap-3 transition-all duration-300 transform",
        showToast ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0 pointer-events-none"
      )}>
        <div className="bg-[#f0fdf4] p-2 rounded-full">
          <CheckCircle className="w-5 h-5 text-[#22c55e]" />
        </div>
        <div>
          <p className="font-black text-black text-sm">Code Copied!</p>
          <p className="text-gray-500 text-xs font-bold font-mono">{toastCode}</p>
        </div>
      </div>

      <main>
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl py-3.5">
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link href="/" className="text-[#056bfa] hover:underline">Home</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <Link href="/stores" className="text-[#056bfa] hover:underline">Stores</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <span className="text-black font-extrabold">Vans</span>
            </nav>
          </div>
        </div>

        {/* Store Header */}
        <section className="bg-white py-4 md:py-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              {/* Left: Store Info */}
              <div className="lg:w-[45%]">
                <div className="flex flex-col sm:flex-row items-start gap-6 mb-0 md:mb-8">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#f0f0f0] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp" alt="Vans" width={112} height={112} className="w-full h-full object-contain p-2" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Vans Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(32.1k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Grab the latest Vans Promo Code to enjoy an extra 50% off eligible sale styles, including the Crosspath XC GORE-TEX Shoes and Queens High Pile Jacket. You can also save 40% on apparel, 40% on backpacks, and 30% on selected footwear and kids' styles. Our verified offers are regularly updated for Dec 2026, helping you find the best working Vans Discount Code deals on shoes, clothing, backpacks, and accessories.
                    </p>
                    <a
                      href={STORE_URL}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 mb-2 text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-colors"
                      style={{ backgroundColor: BRAND }}
                    >
                      Visit Store <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="hidden md:grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 md:pl-[136px]">
                  {[
                    { icon: Tag,        val: "10",   label: "Coupons" },
                    { icon: Percent,    val: "10",   label: "Deals" },
                    { icon: Users,      val: "5M+",  label: "Users" },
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

              {/* Right: Banner */}
              <div className="hidden md:block flex-1">
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg bg-gradient-to-br from-[#1a1a1a] to-[#333333] flex items-center justify-center">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="flex flex-col items-center justify-center w-full h-full gap-4">
                    <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp" alt="Vans Promo Code" width={180} height={90} className="object-contain max-h-[100px]" fetchPriority="high" />
                    <span className="text-white font-black text-lg tracking-widest uppercase">Shop Now</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Bar */}
        <section className="hidden md:block bg-[#f5f5f5] py-5 border-y border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
              {[
                { icon: Star,        title: "Top Deals",        sub: "Best Vans footwear offers" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank,   title: "Big Savings",      sub: "Save up to 60% on clearance" },
                { icon: RefreshCw,   title: "Updated Daily",    sub: "New offers every single day" },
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

        {/* Coupons + Sidebar */}
        <section className="py-6 md:py-16 bg-white overflow-hidden">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-12">

              {/* Coupons */}
              <div className="top-offers lg:w-[65%]">
                <div className="mb-10">
                  <h2 className="text-2xl font-black text-black leading-tight">Vans Coupon Codes & Offers</h2>
                </div>

                {VANS_COUPONS.map((coupon) => (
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
                            <button
                              type="button"
                              onClick={() => setExpandedCouponId(expandedCouponId === coupon.id ? null : coupon.id)}
                              className="mt-3 sm:mt-4 text-[#061b3a] font-bold text-[13px] sm:text-sm flex items-center gap-1"
                            >
                              View Details
                              <ChevronDown size={16} className={`transition-transform duration-300 ${expandedCouponId === coupon.id ? "rotate-180" : ""}`} />
                            </button>
                            <div className={`overflow-hidden transition-all duration-300 ${expandedCouponId === coupon.id ? "max-h-[250px] opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
                              <ul className="space-y-2 text-gray-700 text-[13px] sm:text-sm leading-6">
                                {coupon.points.map((point, pi) => (
                                  <li key={pi} className="flex items-start gap-2"><span className="text-[#056bfa]">•</span>{point}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="w-full lg:w-[210px] flex items-center justify-center px-3 sm:px-5 py-3 sm:py-6">
                            <button
                              onClick={() => handleCopy(coupon)}
                              aria-label={`Get Vans deal: ${coupon.title}`}
                              className="w-full lg:w-auto text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block"
                              style={{ backgroundColor: BRAND }}
                            >
                              Get Deal
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sidebar */}
              <div className="lg:w-[35%] space-y-8">

                <div className="w-full flex justify-center mb-6">
                  <a href="https://www.google.com/preferences/source?q=couponsbit.us" target="_blank" rel="nofollow noopener noreferrer" className="inline-block transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#056bfa] rounded-lg">
                    <Image src="https://res.cloudinary.com/couponsbit/image/upload/v1788251342/google_preferred_source_badge_light_en_j9wixw.png" alt="Add as a preferred source on Google" width={280} height={70} className="w-full max-w-[260px] h-auto object-contain" priority />
                  </a>
                </div>

                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Popular Vans Shoes and Collections</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Vans has several iconic shoe collections that appeal to different styles and preferences. Here are some popular options worth exploring.
  </p>

  <h4 className="text-black font-black text-base mb-2">Vans Old Skool</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    The Vans Old Skool is one of the brand's most recognisable sneaker designs. Featuring the signature Sidestripe, a low-top silhouette, and versatile styling, it works well with casual outfits, jeans, and everyday streetwear. Black Vans Old Skool sneakers remain a popular choice for shoppers who prefer a classic look.
  </p>

  <h4 className="text-black font-black text-base mb-2">Vans Sk8-Hi</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    The Vans Sk8-Hi is a high-top sneaker originally designed with skateboarding in mind. Its extended ankle coverage, classic styling, and recognisable silhouette make it a distinctive addition to a sneaker collection. It's available in different colours and designs for various style preferences.
  </p>

  <h4 className="text-black font-black text-base mb-2">Vans Authentic</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Simple, versatile, and timeless, the Vans Authentic features a low-profile design that pairs easily with casual outfits. Its minimalist canvas construction and classic lace-up style make it a popular option for everyday wear.
  </p>

  <h4 className="text-black font-black text-base mb-2">Vans Platform Shoes</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    For shoppers who prefer a little extra height, Vans platform shoes offer a modern take on classic sneaker designs. These styles retain the brand's familiar aesthetic while adding an elevated sole.
  </p>

  <h4 className="text-black font-black text-base mb-2">Vans MTE Collection</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Vans MTE footwear is designed for changing weather and outdoor conditions. The collection includes styles developed with features suited to different environments, making it worth exploring when you want footwear beyond traditional canvas sneakers.
  </p>

  <h4 className="text-black font-black text-base mb-2">Vans Skate Shoes</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Vans skate shoes combine skate-inspired design with features developed for skateboarding. The collection includes different silhouettes and constructions for skateboarders looking for footwear that supports their activity.
  </p>

  <h4 className="text-black font-black text-base mb-2">Vans Mules</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Vans mules offer an easy slip-on alternative to traditional sneakers. Their convenient design makes them a practical option for casual outfits and relaxed everyday wear.
  </p>
</div>

<div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Shop Mens Vans and Womens Vans</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Vans offers extensive footwear collections for men and women, with options ranging from classic sneakers to modern silhouettes.
  </p>

  <h4 className="text-black font-black text-base mb-2">Mens Vans</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Explore low-top sneakers, high-tops, skate shoes, and everyday footwear. Popular collections such as Old Skool, Authentic, and Sk8-Hi offer versatile choices for different outfits and preferences.
  </p>

  <h4 className="text-black font-black text-base mb-2">Womens Vans</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Discover classic canvas sneakers, platform shoes, slip-ons, and contemporary designs. Whether you prefer understated black sneakers or statement-making footwear, Vans offers plenty of styles to explore.
  </p>

  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Both collections feature different colours, patterns, and designs, making it easier to find footwear that matches your personal style.
  </p>
</div>

              </div>
            </div>
          </div>
        </section>

        {/* More Stores */}
        <section className="py-20 bg-white border-t border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-2xl font-black text-black mb-10">More Stores You&apos;ll Love</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
              {RELATED_STORES.map((store, i) => (
                <Link
                  key={i}
                  href={store.href}
                  className="bg-white border border-[#f0f0f0] rounded-3xl p-6 text-center shadow-sm hover:border-[#056bfa] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                >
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
              <LayoutGrid className="w-4 h-4" />
              View More Stores
            </Link>
          </div>
        </section>

        {/* SEO Text + FAQ */}
        <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-20">

      {/* Left Column */}
      <div className="max-w-none">
        <span className="inline-block text-[11px] font-black uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full mb-4 bg-white text-[#056bfa] border border-[#eaeaea]">
          CouponsBit Deals Guide
        </span>

        <h2 className="text-3xl sm:text-4xl font-black text-black mb-8 leading-tight italic tracking-tight">
          Vans Shoe Promo Codes, Deals &amp; Discounts
        </h2>



        <div
          className={cn(
            "text-gray-600 font-semibold leading-relaxed space-y-8 relative transition-all duration-300",
            !isReadMore && "max-h-[540px] overflow-hidden"
          )}
        >
          <p>
            Looking for a great pair of Vans without paying full price? CouponsBit helps you discover the latest Vans promo codes, discount offers, and sale deals to make your next sneaker purchase more affordable. Whether you&apos;re shopping for everyday footwear, skate-ready sneakers, or weather-ready styles, Vans offers a wide selection of shoes that combine streetwear appeal with practical design. Explore available Vans deals on CouponsBit and find ways to save on your favorite styles.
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
      {VANS_COUPONS.map((item, i, arr) => {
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
              About Vans
            </h3>
            <p>
              Founded in California in 1966, Vans has grown from a skateboarding footwear brand into a globally recognised name in sneakers, streetwear, and action sports culture. Known for its signature waffle outsole, distinctive side stripe, and creative designs, the brand has built a loyal following among skateboarders, athletes, and everyday sneaker enthusiasts.
            </p>
            <p>
              Vans offers footwear for men, women, and kids, along with apparel and accessories. Its collections range from classic canvas sneakers and skate shoes to platform footwear and all-weather designs. Whether you prefer timeless silhouettes or contemporary streetwear styles, there&apos;s a Vans shoe for different occasions and personal preferences.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-black text-black">
              Where to Find Vans for Sale and Outlet Deals?
            </h3>
            <p>
              If you&apos;re looking for Vans for sale, checking the official Vans sale section is a good starting point. It features selected discounted footwear, clothing, and accessories, with availability and markdowns varying by product and season.
            </p>
            <p>
              You can also explore Vans outlet deals for opportunities to find selected styles at reduced prices. Before purchasing, compare available offers, check product exclusions, and review the final price at checkout.
            </p>
            <p>
              CouponsBit makes your shopping research easier by bringing relevant Vans coupon codes, promo offers, and discounts together in one place. Check this page regularly for updated savings opportunities.
            </p>
          </div>

          <div className="space-y-6 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              How to Save More with Vans Promo Codes on CouponsBit
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Follow these simple steps to make the most of available Vans discounts:
            </p>
            <ol className="list-decimal list-inside space-y-3 text-gray-700 font-bold text-sm sm:text-base">
              <li>Visit the Vans store page on CouponsBit.</li>
              <li>Browse the available Vans coupon codes and promotional offers.</li>
              <li>Choose an offer that matches your purchase requirements.</li>
              <li>Click the relevant deal to visit the Vans website.</li>
              <li>Add your preferred shoes or other products to your shopping bag.</li>
              <li>Enter the promo code in the designated discount field, if required.</li>
              <li>Apply the code and check that the discount appears in your order total before completing your purchase.</li>
            </ol>
            <p className="text-gray-600 font-semibold text-sm pt-2 border-t border-[#f2f2f2]">
              Always review the terms and conditions, including eligible products, minimum purchase requirements, and offer expiry dates.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              Tips to Get the Best Vans Deals
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Want to make your next sneaker purchase more worthwhile? Keep these shopping tips in mind:
            </p>
            <ul className="list-disc list-inside space-y-2.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>
                <strong className="text-black font-black">Check seasonal sales:</strong> Look for discounts during major shopping events and seasonal promotions.
              </li>
              <li>
                <strong className="text-black font-black">Explore different collections:</strong> Compare prices across Old Skool, Authentic, Sk8-Hi, and other styles.
              </li>
              <li>
                <strong className="text-black font-black">Look for outlet offers:</strong> Selected outlet and clearance products may offer additional savings.
              </li>
              <li>
                <strong className="text-black font-black">Compare available promo codes:</strong> Check whether a coupon offers a better deal than an existing product markdown.
              </li>
              <li>
                <strong className="text-black font-black">Review offer conditions:</strong> Make sure your selected products qualify before applying a discount.
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa]">
              Shop Vans and Save with CouponsBit
            </h3>
            <p>
              From iconic Old Skool sneakers and Authentic classics to Sk8-Hi high-tops and Vans MTE footwear, the brand offers plenty of choices for sneaker lovers. Before completing your next purchase, visit CouponsBit to explore available Vans promo codes, sale offers, and discount opportunities. Check back regularly for updated deals and make your next Vans shopping experience more rewarding.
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
              q: "1. Where can I find Vans coupon codes?",
              a: "You can explore available Vans coupon codes, promo offers, and discount deals on CouponsBit. Check the store page for updated promotions before placing your order.",
            },
            {
              q: "2. Does Vans offer discounts on Old Skool shoes?",
              a: "Vans periodically features selected Old Skool styles in its sale section. Discounts and product availability vary, so check the official website for current offers.",
            },
            {
              q: "3. Where can I buy black Vans?",
              a: "You can explore black Vans sneakers through the official Vans website. Popular options include black Old Skool, Authentic, and Sk8-Hi styles, subject to availability.",
            },
            {
              q: "4. Does Vans have an outlet section?",
              a: "Yes. Vans provides a sale section featuring selected discounted shoes, clothing, and accessories. You can also look for outlet deals and clearance promotions.",
            },
            {
              q: "5. Are Vans MTE shoes suitable for outdoor activities?",
              a: "Vans MTE footwear includes designs developed for different weather and outdoor conditions. Check the specifications of each style to understand its intended use and features.",
            },
            {
              q: "6. Can I use Vans promo codes on sale items?",
              a: "It depends on the individual promotion. Some promo codes may apply to selected sale products, while others have exclusions. Always check the offer terms before checkout.",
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
            Popular Vans Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              "Vans Old Skool",
              "Vans Authentic",
              "Vans Sk8-Hi",
              "Vans MTE",
              "Vans Sale",
              "Vans Promo Code",
              "Black Vans",
              "Vans Outlet",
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
            Today&apos;s Top Vans Deals
          </h3>
          <div className="space-y-5">
            {VANS_COUPONS.slice(0, 5).map((coupon, i) => (
              <div
                key={i}
                onClick={() => handleCopy(coupon)}
                className="flex items-center gap-4 group cursor-pointer p-2 -mx-2 rounded-2xl hover:bg-[#fafafa] transition-colors"
              >
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shrink-0">
                  V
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
                  aria-label={`Get Vans deal: ${coupon.topLabel} ${coupon.mainValue}`}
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
