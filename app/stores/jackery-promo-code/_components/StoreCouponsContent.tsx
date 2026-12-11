"use client";

import React, { useState, useEffect } from "react";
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
  Laptop,
  CheckCircle,
  Plane,
  Tv,
  Code, LayoutGrid,
  Zap,
  Battery
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, JACKERY_COUPONS } from "./offers";

const AFFILIATE_URL = "https://ca.jackery.com/";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "EcoFlow", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1790831304/ecoflow_bc7yqs.webp", dealText: "Up To 57% OFF", href: "/stores/ecoflow-discount-code" },
  { name: "Bluetti", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1785130842/bluetti-power-logo_osmets.webp", dealText: "Save Up To $200", href: "/stores/bluetti-discount-code" },
  { name: "HP", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782890859/hp-coupon-code_vaogna.webp", dealText: "Up To 69% OFF", href: "/stores/hp-discount-code" },
  { name: "Dell", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782890858/dell-coupon-code_mxtssy.webp", dealText: "Up To 69% OFF", href: "/stores/dell-discount-code" },
  { name: "Samsung", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1788868873/samsung-logo_o6jp7u.webp", dealText: "Up To $1,900 OFF", href: "/stores/samsung-promo-code" },
  { name: "Rayneo", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1781775923/reyneo-coupon-code_q3crak.webp", dealText: "Save $130 OFF", href: "/stores/rayneo-discount-code" },
];

export default function JackeryCouponsContent() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [toastCode, setToastCode] = useState("");
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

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
              <span className="text-black font-extrabold">Jackery</span>
            </nav>
          </div>
        </div>

        {/* Store Header */}
        <section className="bg-white py-4 md:py-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              <div className="lg:w-[45%]">
                <div className="flex flex-col sm:flex-row items-start gap-6 mb-0 md:mb-8">
                  <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#f0f0f0] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796904960/jackery-logo.webp" alt="Jackery" width={112} height={112} className="w-full h-full object-contain" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Jackery Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.6</span>
                      <span className="text-gray-600 font-bold text-sm">(31.4k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Jackery Promo Code helps shoppers save big on reliable backup power with offers like 52% off Explorer 2000 v2 and $1,600 off HomePower 3000. Find portable power stations, solar generators, and home backup systems designed for emergencies, outdoor trips, and everyday energy needs. These verified Jackery deals are working in Dec 2026 and include models with powerful capacity and long battery life. Use a Jackery Discount Code to get tested savings on premium power solutions before the offers end.
                    </p>
                    <a
                      href={AFFILIATE_URL}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 mb-2 bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-colors"
                    >
                      Visit Store <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="hidden md:grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 md:pl-[136px]">
                  {[
                    { icon: Tag, val: "8", label: "Coupons" },
                    { icon: Percent, val: "2.1k", label: "Deals" },
                    { icon: Users, val: "6M+", label: "Shoppers" },
                    { icon: BadgeCheck, val: "100%", label: "Verified" }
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

              {/* Banner Slider */}
              <div className="hidden md:block flex-1">
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg group bg-gradient-to-br from-[#056bfa]/10 to-[#056bfa]/5 flex items-center justify-center">
                  {[0, 1, 2].map((slide) => (
                    <div key={slide} className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center" style={{ opacity: activeSlide === slide ? 1 : 0 }}>
                      <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="flex flex-col items-center justify-center w-full h-full gap-6">
                        <div className="w-40 h-40 bg-white rounded-3xl shadow-lg flex items-center justify-center overflow-hidden border-2 border-[#f0f0f0]">
                          <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796904960/jackery-logo.webp" alt="Jackery" className="w-full h-full object-contain" />
                        </div>
                        <span className="text-[#056bfa] font-black text-lg">
                          {slide === 0 ? "Up To 30% OFF Power Stations" : slide === 1 ? "Free Shipping on Orders" : "Solar Generator Deals"}
                        </span>
                      </a>
                    </div>
                  ))}
                  <button onClick={() => setActiveSlide((prev) => (prev - 1 + 3) % 3)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/10 hover:bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-[#056bfa] rotate-180" />
                  </button>
                  <button onClick={() => setActiveSlide((prev) => (prev + 1) % 3)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/10 hover:bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-[#056bfa]" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {[0, 1, 2].map(i => (
                      <button key={i} onClick={() => setActiveSlide(i)} className={cn("w-1.5 h-1.5 rounded-full transition-all", activeSlide === i ? "bg-[#056bfa] w-4" : "bg-[#056bfa]/30")} />
                    ))}
                  </div>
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
                { icon: Star, title: "Top Deals", sub: "Best offers handpicked for you" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank, title: "Big Savings", sub: "Save more on every order" },
                { icon: RefreshCw, title: "Updated Daily", sub: "New offers every single day" }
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

              <div className="top-offers lg:w-[65%]">
                <div className="mb-10">
                  <h2 className="text-2xl font-black text-black leading-tight">Jackery Promo Codes &amp; Offers</h2>
                </div>

                {JACKERY_COUPONS.map((coupon) => (
                  <div key={coupon.id} id={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#006d9b] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
                          <div className="absolute -right-3 top-8 sm:top-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="absolute -right-3 bottom-8 sm:bottom-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="text-center px-1">
                            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[8px] sm:text-[9px] font-semibold leading-3">{coupon.topLabel}</p>
                            <div className={`${coupon.valueFontClass} font-extrabold leading-none mt-2`}>{coupon.mainValue}</div>
                            {coupon.offText && <p className="text-[11px] sm:text-sm font-bold mt-2 uppercase">{coupon.offText}</p>}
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
                                  <li key={pi} className="flex items-start gap-2"><span className="text-[#0344b0]">•</span>{point}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="w-full lg:w-[210px] flex flex-col items-center justify-center gap-2 px-3 sm:px-5 py-3 sm:py-6">
                            <a
                              href={AFFILIATE_URL}
                              target="_blank"
                              rel="nofollow noopener noreferrer"
                              aria-label={`Get Jackery deal: ${coupon.title}`}
                              className="w-full lg:w-auto bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block"
                            >
                              Get Deal
                            </a>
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
                  <a href="https://www.google.com/preferences/source?q=couponsbit.us" target="_blank" rel="nofollow noopener noreferrer" className="inline-block transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg">
                    <Image src="https://res.cloudinary.com/couponsbit/image/upload/v1788251342/google_preferred_source_badge_light_en_j9wixw.png" alt="Add as a preferred source on Google" width={280} height={70} className="w-full max-w-[260px] h-auto object-contain" priority />
                  </a>
                </div>

                <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    How to Use a Jackery Promo Code
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    If you find an eligible Jackery discount code on CouponsBit, follow these steps to redeem it:
  </p>

  <ol className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-decimal list-inside mb-4">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Visit the Jackery website and browse the available products.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Choose a portable power station, solar generator, solar panel, or accessory.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Add your selected products to the shopping cart.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Proceed to checkout and look for the promo code or discount code field.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Enter your Jackery promo code and apply it.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Review your order summary to confirm the discount has been applied.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Complete your purchase after checking the final price and applicable terms.
      </span>
    </li>
  </ol>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Some Jackery discounts may be automatically applied during a sale, while others may require a promo code. If a code does not work, check its validity, product eligibility, and any minimum purchase requirements.
  </p>
</div>

                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                  <h3 className="text-black font-black text-lg mb-6">Top Categories</h3>
                  <div className="space-y-1">
                    {[
                      { icon: Laptop, name: "Electronics",        count: "850+", color: "text-blue-500",   href: "/categories/electronics" },
                      { icon: Zap,    name: "Mobile & Telecom",   count: "320+", color: "text-green-500",  href: "/categories/mobile" },
                      { icon: Plane,  name: "Travel",             count: "420+", color: "text-teal-500",   href: "/categories/travel" },
                      { icon: Tv,     name: "Entertainment",      count: "210+", color: "text-purple-500", href: "/categories/entertainment" },
                      { icon: Code,   name: "Software & Digital", count: "300+", color: "text-violet-500", href: "/categories/software" },
                    ].map((cat, i) => (
                      <Link key={i} href={cat.href} className="flex items-center justify-between py-3 border-b border-[#f0f0f0] last:border-0 group cursor-pointer">
                        <div className="flex items-center gap-3">
                          <cat.icon className={cn("w-4.5 h-4.5", cat.color)} />
                          <span className="text-gray-600 font-bold text-sm group-hover:text-black transition-colors">{cat.name}</span>
                        </div>
                        <span className="bg-[#e8f6f8] text-[#0451c4] px-2.5 py-0.5 rounded-full text-[12px] font-black">{cat.count} Coupons</span>
                      </Link>
                    ))}
                  </div>
                  <Link href="/categories" className="block mt-6 text-[#056bfa] font-black text-[11px] uppercase tracking-widest hover:underline">View All Categories →</Link>
                </div>

                <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Why Check Jackery Promo Codes on CouponsBit?
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed">
    <p>
      Power stations and solar generators are purchases worth comparing carefully. Along with choosing the right capacity and features, finding an available discount can help make your purchase more affordable.
    </p>
    <p>
      CouponsBit helps US shoppers discover Jackery promo codes, coupon offers, and seasonal deals in one place. Instead of checking multiple deal pages, you can visit the Jackery store page on CouponsBit to explore available savings before completing your order.
    </p>
    <p>
      Whether you're buying a portable power station for camping, a solar generator for home backup, or accessories for an existing setup, check for the latest Jackery offers before you buy.
    </p>
  </div>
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
              <LayoutGrid className="w-4 h-4" />
              View More Stores
            </Link>
          </div>
        </section>

        {/* SEO Section */}
        <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Main Content Column */}
      <div className="prose max-w-none">
        
        {/* Main Title - Top Heading in H2 */}
        <h2 className="text-3xl font-black text-black mb-10 leading-tight italic">
          Jackery Promo Code: Save on Solar Generators &amp; Portable Power Stations
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Whether you&apos;re preparing for a power outage, planning a camping trip, or looking for a reliable power source for your RV, having portable backup power can make a big difference. Jackery offers portable power stations, solar generators, solar panels, and related accessories designed to keep essential devices and appliances powered at home and on the go.
          </p>

          <p>
            With Jackery, you can explore different power solutions based on your energy needs, from compact portable stations for everyday electronics to larger systems for home backup. Before shopping, check CouponsBit for the latest Jackery promo codes, coupon offers, and seasonal discounts to find opportunities to save on your purchase.
          </p>

          <div className="overflow-x-auto my-8">
  <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
    <thead>
      <tr className="bg-[#056bfa] text-white text-sm">
        <th scope="col" className="p-4 font-bold whitespace-nowrap">
          Product / Model
        </th>
        <th scope="col" className="p-4 font-bold">
          Jackery Offer Details
        </th>
        <th scope="col" className="p-4 font-bold whitespace-nowrap">
          Discount
        </th>
        <th scope="col" className="p-4 font-bold whitespace-nowrap">
          Valid Till
        </th>
      </tr>
    </thead>
    <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
      <tr>
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          Explorer 2000 v2
        </td>
        <td className="p-4">
          Jackery Promo Code: 52% Off Explorer 2000 v2 Portable Power Station ($1,199 instead of $2,499)
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            52% OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>

      <tr className="bg-gray-50/50">
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          HomePower 3000
        </td>
        <td className="p-4">
          Jackery Discount Code: 45% Off HomePower 3000 Backup System (3072Wh, 3600W output)
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            45% OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>

      <tr>
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          HomePower 3600+
        </td>
        <td className="p-4">
          Jackery Coupon Code: 36% Off HomePower 3600 Plus ($2,559 down from $3,999)
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            36% OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>

      <tr className="bg-gray-50/50">
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          Explorer 5000+
        </td>
        <td className="p-4">
          Jackery Voucher Code: 22% Off Explorer 5000 Plus ($3,899 rather than $4,999)
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            22% OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>

      <tr>
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          Solar Bundle
        </td>
        <td className="p-4">
          Jackery Voucher Code: Save $1,710 on HomePower 3600 Plus + SolarSaga 340 X
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            $1,710 OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>

      <tr className="bg-gray-50/50">
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          FridgeGuard
        </td>
        <td className="p-4">
          Jackery Referral Code: Save $230 on FridgeGuard (1024Wh, 800W output)
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            $230 OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>

      <tr>
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          Explorer 2000 v2
        </td>
        <td className="p-4">
          Jackery Referral Code: Save $1,300 on Explorer 2000 v2 ($1,199, regularly $2,499)
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            $1,300 OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>

      <tr className="bg-gray-50/50">
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          HomePower 3000
        </td>
        <td className="p-4">
          Jackery Deals: Save $1,600 on HomePower 3000 ($1,899 instead of $3,499)
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            $1,600 OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>

      <tr>
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          Explorer 5000+
        </td>
        <td className="p-4">
          Jackery Deals: Save $1,100 on Explorer 5000 Plus ($3,899 vs. $4,999)
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            $1,100 OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>

      <tr className="bg-gray-50/50">
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          Solar Gen 3000
        </td>
        <td className="p-4">
          Jackery Cart Code: Save $2,030 on Solar Generator 3000 + 340 X Panel ($2,369, reduced from $4,399)
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            $2,030 OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>

      <tr>
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          Solar Gen 3000
        </td>
        <td className="p-4">
          Jackery Cart Code: Save $2,030 on Solar Generator 3000 + Two 100 Air Panels ($2,169 instead of $4,199)
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            $2,030 OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>

      <tr className="bg-gray-50/50">
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          HomePower 3600+
        </td>
        <td className="p-4">
          Jackery Promo Code: Save $1,440 on HomePower 3600 Plus Basic ($2,559, regularly $3,999)
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            $1,440 OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>

      <tr>
        <td className="p-4 font-semibold text-gray-900 whitespace-nowrap">
          Solar Gen 3600+
        </td>
        <td className="p-4">
          Jackery Promo Code: Save $1,710 on Solar Generator 3600 Plus + 340 X Panel ($3,189 instead of $4,899)
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block bg-[#e8f6f8] text-[#056bfa] font-bold px-2.5 py-1 rounded-lg text-xs">
            $1,710 OFF
          </span>
        </td>
        <td className="p-4 text-gray-500 whitespace-nowrap">31 Dec 2026</td>
      </tr>
    </tbody>
  </table>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Latest Jackery Promo Codes and Deals
              </h3>

              <p>
                Looking for a Jackery discount? This section features the latest promotional offers, seasonal sales, and available savings on selected products.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Jackery Deals</th>
                      <th className="p-4 font-bold">Available Savings</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Portable Power Stations</td>
                      <td className="p-4">Check for current product discounts</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Solar Generators</td>
                      <td className="p-4">Explore savings on selected models and kits</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Solar Panels</td>
                      <td className="p-4">Find current deals on compatible solar panels</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Home Backup Solutions</td>
                      <td className="p-4">Look for discounts on home power systems</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Accessories</td>
                      <td className="p-4">Check offers on selected power station accessories</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Special Bundles</td>
                      <td className="p-4">Explore savings on eligible product combinations</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Current Promotions: Add the latest Jackery campaign name, discount percentage, promo code, eligible products, and offer validity here whenever a new sale goes live.
              </p>

              <p>
                Note: Jackery promotions and product eligibility can change. Check the applicable terms and final checkout price before placing your order.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Explore Jackery&apos;s Portable Power and Solar Products
              </h3>

              <p>
                Jackery offers several categories of portable and solar-powered energy products. Understanding what each category does can help you choose the right equipment for your home, outdoor activities, or emergency backup needs.
              </p>

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                1. Portable Power Stations
              </h3>

              <p>
                Portable power stations are rechargeable battery units that provide electricity without requiring a traditional fuel-powered generator. They can power compatible electronics and appliances through different output ports.
              </p>

              <p>
                Jackery&apos;s Explorer series includes options for different power requirements. Depending on the model, you can use a portable power station to charge phones, laptops, cameras, and other compatible devices during road trips, camping trips, or power interruptions.
              </p>

              <p>
                Popular models include:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Explorer 300</li>
                <li>Explorer 600 series</li>
                <li>Explorer 1000 series</li>
                <li>Explorer 1500 series</li>
                <li>Explorer 2000 v2</li>
                <li>Explorer 5000 Plus</li>
              </ul>

              <p>
                Compare battery capacity, output wattage, available ports, and portability before choosing a model.
              </p>

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                2. Solar Generators
              </h3>

              <p>
                If you want to use solar energy for portable power, Jackery&apos;s solar generators are worth exploring. These systems typically combine a portable power station with compatible solar panels, allowing you to collect sunlight and store the generated electricity for later use.
              </p>

              <p>
                They can be useful for camping, RV travel, off-grid activities, and home backup planning.
              </p>

              <p>
                Some popular product options include:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Solar Generator 1000 series</li>
                <li>Solar Generator 2000 v2</li>
                <li>HomePower 3600 Plus</li>
                <li>Solar Generator 5000 Plus</li>
              </ul>

              <p>
                The right setup depends on how much electricity you need, which devices you want to power, and how often you can recharge the system.
              </p>

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                3. Solar Panels
              </h3>

              <p>
                Jackery&apos;s SolarSaga panels are designed to work with compatible power stations and solar generator systems. They provide another way to recharge your battery equipment when sunlight is available.
              </p>

              <p>
                Solar panels can be useful for outdoor trips, RV setups, and situations where access to a regular electrical outlet is limited.
              </p>

              <p>
                Before purchasing, check the panel&apos;s output and compatibility with your selected Jackery power station.
              </p>

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                4. Home Backup Power Solutions
              </h3>

              <p>
                For households looking to prepare for unexpected outages, Jackery offers larger-capacity power stations and expandable backup systems.
              </p>

              <p>
                Products such as the HomePower series and Explorer 5000 Plus are designed for different home backup requirements. Depending on the system, capacity, and output, they can support selected household appliances and essential circuits.
              </p>

              <p>
                When comparing home backup solutions, consider:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Total battery capacity.</li>
                <li>Continuous and peak power output.</li>
                <li>The appliances you need to operate.</li>
                <li>Expected backup duration.</li>
                <li>Battery expansion options.</li>
                <li>Available charging methods.</li>
              </ul>

              <p>
                Choosing a system based on your actual power requirements can help avoid paying for more capacity than you need.
              </p>

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                5. Batteries and Accessories
              </h3>

              <p>
                You can also find additional products that help expand or complement your Jackery setup. These include compatible battery packs, charging cables, adapters, protective cases, and other accessories.
              </p>

              <p>
                Battery packs can increase the available energy capacity of compatible systems, while accessories help support charging, storage, and everyday use.
              </p>

              <p>
                Always verify product compatibility before purchasing additional batteries or accessories.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Choose the Right Jackery Power Station
              </h3>

              <p>
                Not sure which Jackery product to buy? Start by identifying what you want to power and where you plan to use it.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Your Power Needs</th>
                      <th className="p-4 font-bold">What to Explore</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Phones, tablets, and laptops</td>
                      <td className="p-4">Compact portable power stations</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Camping and weekend trips</td>
                      <td className="p-4">Portable power stations and solar panel kits</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">RV and off-grid use</td>
                      <td className="p-4">Higher-capacity power stations and compatible solar panels</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Refrigerators and essential appliances</td>
                      <td className="p-4">Larger-capacity power stations</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Extended home backup</td>
                      <td className="p-4">Expandable home backup systems</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Additional backup capacity</td>
                      <td className="p-4">Compatible battery packs</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Remember that actual runtime depends on the appliance&apos;s power consumption, battery capacity, output limits, and operating conditions. Check the specifications of each model before making a decision.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Jackery Promo Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                1. Does Jackery offer promo codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes, Jackery features promotional discounts, seasonal sales, and special offers throughout the year. You can check CouponsBit for available Jackery promo codes and deals.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                2. Where can I find the latest Jackery discount codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can visit CouponsBit to explore the latest Jackery coupon codes, promotional offers, and seasonal discounts. Check the listed terms to confirm which products qualify.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                3. What products can I buy from Jackery?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Jackery offers portable power stations, solar generators, SolarSaga solar panels, battery packs, and accessories. Its product range includes options for camping, RV travel, outdoor activities, and home backup.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                4. Are Jackery solar generators suitable for home backup?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Jackery offers larger-capacity solar generator and home backup systems designed to power selected household appliances and essential devices. The right system depends on your home&apos;s energy requirements, appliance wattage, and desired backup duration.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                5. Can Jackery power stations be charged using solar panels?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Compatible Jackery power stations can be recharged using Jackery solar panels, along with other supported charging methods such as AC outlets and car charging. Check the specifications of your model for compatibility.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                6. What is the difference between a portable power station and a solar generator?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                A portable power station is a rechargeable battery unit that stores electricity and supplies power to compatible devices. A solar generator generally combines a portable power station with solar panels, allowing you to recharge the battery using sunlight.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                7. Does Jackery offer accessories for its power stations?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Jackery offers accessories such as compatible battery packs, charging cables, adapters, protective cases, and solar panels. Product compatibility varies by model.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                8. Can I use a Jackery promo code during a sale?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                This depends on the specific promotion. Some discounts may be combined with other offers, while others may have restrictions. Review the terms of the promo code and sale before checking out.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Shop Jackery and Save More with CouponsBit
          </h3>

          <p>
            From portable power stations for outdoor adventures to larger solar generator systems for home backup, Jackery offers different ways to stay powered wherever you need electricity.
          </p>

          <p>
            Before choosing your next power solution, visit CouponsBit to check the latest Jackery promo codes, discount offers, and seasonal deals. Compare the available products, find an option that fits your power requirements, and make the most of eligible savings on your order.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f6f8] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Jackery Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Jackery Coupons", "Portable Power Stations", "Solar Generators", "SolarSaga Panels", "Home Backup Systems", "Explorer Series", "CouponsBit Home"].map(tag => (
              <span
                key={tag}
                className="bg-white px-4 py-2.5 rounded-full text-[12px] font-black text-[#056bfa] uppercase tracking-widest shadow-sm border border-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

      </main>

      <Footer />
    </div>
  );
}
