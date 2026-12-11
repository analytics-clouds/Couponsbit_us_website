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
  Shirt
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, ANTA_COUPONS } from "./offers";

const AFFILIATE_URL = "https://anta.com/";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Nike", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787050069/nike-logo_loaadj.webp", dealText: "Up To 60% OFF", href: "/stores/nike-discount-code" },
  { name: "Adidas", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1788783181/adidas-logo_brulmo.webp", dealText: "Up To 50% OFF", href: "/stores/adidas-promo-code" },
  { name: "Gymshark", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1792648467/gymshark-logo_hvljlf.webp", dealText: "Up To 50% OFF", href: "/stores/gymshark-discount-code" },
  { name: "New Balance", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1795168908/newbalance-logo.webp", dealText: "Up To 40% OFF", href: "/stores/newbalance-promo-code" },
  { name: "HOKA", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1789994531/hoka-logo_zrq4ot.webp", dealText: "Up To 50% OFF", href: "/stores/hoka-coupon-code" },
  { name: "JD Sports", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1791446502/jD-logo_lfuzxu.webp", dealText: "Up To 50% OFF", href: "/stores/jdsports-discount-code" },
];

export default function AntaCouponsContent() {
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
              <span className="text-black font-extrabold">Anta</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796904710/anta-logo.webp" alt="Anta" width={112} height={112} className="w-full h-full object-contain" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Anta Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(24.6k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Shop the ANTA holiday event with an ANTA Promo Code and save up to 60% off selected footwear, apparel, and basketball gear. Get extra seasonal savings with 25% off orders of $350+, 20% off $250+ orders, and 15% off $150+ orders on qualifying purchases. Explore popular collections like KAI basketball shoes, running footwear, jackets, and activewear. These verified offers are available in Dec 2026. Looking for an ANTA Discount Code? These hand-picked holiday deals help you upgrade your sports wardrobe for less.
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
                    { icon: Percent, val: "1.8k", label: "Deals" },
                    { icon: Users, val: "8M+", label: "Shoppers" },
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
                          <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796904710/anta-logo.webp" alt="Anta" className="w-full h-full object-contain" />
                        </div>
                        <span className="text-[#056bfa] font-black text-lg">
                          {slide === 0 ? "Up To 30% OFF Sitewide" : slide === 1 ? "Free Shipping on Orders" : "Seasonal Sportswear Deals"}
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
                  <h2 className="text-2xl font-black text-black leading-tight">Anta Promo Codes &amp; Offers</h2>
                </div>

                {ANTA_COUPONS.map((coupon) => (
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
                              aria-label={`Get Anta deal: ${coupon.title}`}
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
    Why Check ANTA Deals on CouponsBit?
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed">
    <p>
      Shopping for sportswear is easier when you can compare available styles and check for savings before making a purchase. CouponsBit helps Australian shoppers discover ANTA promo codes, discount offers and seasonal deals in one place.
    </p>
    <p>
      Whether you're looking for basketball shoes, running footwear, sportswear or accessories, check the CouponsBit ANTA page before heading to checkout. You can explore the latest listed promotions and review their conditions to find an offer that suits your purchase.
    </p>
  </div>
</div>

                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                  <h3 className="text-black font-black text-lg mb-6">Top Categories</h3>
                  <div className="space-y-1">
                    {[
                      { icon: Shirt, name: "Fashion",             count: "620+", color: "text-pink-500",   href: "/categories/fashion" },
                      { icon: Laptop, name: "Electronics",        count: "850+", color: "text-blue-500",   href: "/categories/electronics" },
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
    How to Use an ANTA Promo Code
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Found an ANTA discount code on CouponsBit? Follow these steps to apply it to your purchase:
  </p>

  <ol className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-decimal list-inside mb-4">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Visit the ANTA Australia online store.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Browse the available basketball shoes, running shoes, apparel and accessories.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Select your preferred products and choose the correct size.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Add the items to your shopping bag.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Proceed to checkout and look for the promo code or discount code field.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Enter your eligible ANTA promo code and apply it.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Review the order summary to confirm the discount before completing your purchase.
      </span>
    </li>
  </ol>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Some promotions may be automatically applied, while others may require a code. Always check the offer conditions and final order total before paying.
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
          ANTA Promo Code: Save on Running Shoes, Basketball Gear &amp; Sportswear
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Whether you&apos;re training for your next run, improving your basketball game or refreshing your everyday sportswear, having the right gear can make a difference. ANTA is a global sportswear brand offering performance footwear, apparel and accessories for different sporting activities and everyday use.
          </p>

          <p>
            From basketball shoes inspired by professional athletes to running footwear designed for different training needs, ANTA brings together performance-focused designs and contemporary sportswear. If you&apos;re planning to shop from ANTA Australia, check CouponsBit for the latest ANTA promo codes, discount offers and sale deals before placing your order.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Latest ANTA Promo Codes and Offers
              </h3>

              <p>
                Looking for an ANTA discount code in Australia? This section brings together current promotions and seasonal deals to help you find savings on selected footwear, apparel and accessories.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">ANTA Offers</th>
                      <th className="p-4 font-bold">Discount Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Running Shoes</td>
                      <td className="p-4">Check current discounts on selected running styles</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Basketball Shoes</td>
                      <td className="p-4">Explore offers on selected basketball collections</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Sportswear</td>
                      <td className="p-4">Look for deals on tops, shorts, pants and jackets</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Accessories</td>
                      <td className="p-4">Check available discounts on selected accessories</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Seasonal Sales</td>
                      <td className="p-4">Explore limited-time promotions and clearance deals</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Current Sale Update: ANTA Australia is currently featuring an End of Year Sale with up to 40% off, along with Buy More, Save More offers. Product eligibility and sale conditions may vary.
              </p>

              <p>
                Promotions, discount percentages, eligible products and validity dates can change. Update this section whenever ANTA launches a new campaign.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Explore ANTA&apos;s Sportswear and Footwear Collections
              </h3>

              <p>
                ANTA offers products for different sporting activities, with collections covering basketball, running and sportswear. Here&apos;s a closer look at what you can explore.
              </p>

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                1. ANTA Basketball Shoes
              </h3>

              <p>
                ANTA has a strong basketball footwear range, including signature collections associated with professional basketball players such as Kyrie Irving and Klay Thompson.
              </p>

              <p>
                Some popular collections include:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>KAI Series: A signature collection associated with Kyrie Irving, featuring basketball footwear and related apparel.</li>
                <li>KT Series: Basketball shoes inspired by Klay Thompson, designed for players who value court performance.</li>
                <li>Shock Wave Series: Basketball footwear designed for movement, quick changes of direction and on-court play.</li>
                <li>Scalpel Series: Another option to explore when comparing ANTA basketball shoes.</li>
              </ul>

              <p>
                Whether you&apos;re looking for footwear for regular court sessions or want to add a signature basketball style to your collection, compare the available models, sizes and features before choosing.
              </p>

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                2. ANTA Running Shoes
              </h3>

              <p>
                From everyday training to more performance-focused running, ANTA offers footwear across different running collections.
              </p>

              <p>
                Explore options such as:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>C202 Series: Performance-oriented running footwear, including models designed for runners looking for a more race-focused experience.</li>
                <li>PG7 Series: Running shoes for everyday movement and training.</li>
                <li>Zone Series: Running footwear designed for different training requirements.</li>
                <li>Fold Series: A collection worth exploring when comparing running shoe styles.</li>
              </ul>

              <p>
                Check the specifications of each model to understand its intended use, fit and features before purchasing.
              </p>

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                3. ANTA Sportswear and Apparel
              </h3>

              <p>
                Your training wardrobe needs more than just the right pair of shoes. ANTA also offers apparel for workouts, sports activities and casual everyday wear.
              </p>

              <p>
                The collection includes:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Sports T-shirts and tops</li>
                <li>Shorts and track pants</li>
                <li>Hoodies and long-sleeve T-shirts</li>
                <li>Lightweight jackets</li>
                <li>Everyday sportswear</li>
              </ul>

              <p>
                You can browse men&apos;s, women&apos;s and unisex styles to find clothing that suits your preferences and activities.
              </p>

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                4. ANTA Accessories
              </h3>

              <p>
                Complete your sportswear collection with accessories from ANTA. The range includes products such as sports socks, basketball hats and sports equipment.
              </p>

              <p>
                These essentials can complement your footwear and apparel, whether you&apos;re preparing for a training session or updating your everyday activewear collection.
              </p>

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                5. New Arrivals and Signature Collections
              </h3>

              <p>
                ANTA regularly introduces new designs, colourways and collections across its footwear and apparel categories. Its athlete-inspired collections are particularly worth exploring if you follow basketball or enjoy performance-led sportswear.
              </p>

              <p>
                Keep an eye on new arrivals and limited-edition styles, as availability and product selections can change.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Choose the Right ANTA Shoes
              </h3>

              <p>
                Not sure which collection to explore? Start with the activity you need the footwear for.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Your Requirement</th>
                      <th className="p-4 font-bold">ANTA Collection to Explore</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Basketball and court sessions</td>
                      <td className="p-4">KAI, KT and Shock Wave</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Everyday running</td>
                      <td className="p-4">PG7 and Zone</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Performance-focused running</td>
                      <td className="p-4">C202</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Sportswear for workouts</td>
                      <td className="p-4">ANTA apparel</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Everyday activewear</td>
                      <td className="p-4">T-shirts, shorts, pants and jackets</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Also consider your preferred fit, size, activity level and the type of surface you&apos;ll be using the shoes on. Checking product descriptions and size guides can help you make a more informed choice.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            ANTA Promo Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                1. Does ANTA offer promo codes in Australia?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                ANTA may offer promotional codes, seasonal discounts and special deals through its Australian store. Check CouponsBit for the latest listed ANTA promo codes and offers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                2. Where can I find the latest ANTA discount codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can visit CouponsBit to check available ANTA promo codes, coupon offers and seasonal promotions. Review the terms to confirm product eligibility and validity.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                3. What products can I buy from ANTA Australia?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                ANTA Australia offers basketball shoes, running shoes, sportswear, apparel and accessories for men, women and unisex shoppers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                4. Does ANTA sell basketball shoes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. ANTA has several basketball footwear collections, including KAI, KT, Shock Wave and Scalpel. Some collections are associated with professional basketball players such as Kyrie Irving and Klay Thompson.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                5. Does ANTA offer running shoes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Its running footwear range includes collections such as C202, PG7, Zone and Fold. Compare the available models to find footwear suited to your running requirements.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                6. Can I use an ANTA promo code on sale products?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                This depends on the promotion&apos;s terms. Some codes may apply to selected sale products, while others may exclude discounted or specific items. Check the conditions before applying a code.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                7. Does ANTA Australia have seasonal sales?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                ANTA runs promotional campaigns throughout the year, including seasonal sales and selected product discounts. Check CouponsBit for updates when new offers become available.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                8. How do I check my ANTA order discount?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                After entering a valid promo code at checkout, review your order summary. The applicable discount should appear before you complete payment.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Shop ANTA Australia and Save with CouponsBit
          </h3>

          <p>
            From basketball footwear and running shoes to everyday sportswear and accessories, ANTA offers plenty of options for active lifestyles. Before updating your training wardrobe or choosing your next pair of sneakers, check CouponsBit for the latest ANTA promo codes, discount offers and seasonal deals.
          </p>

          <p>
            Find the right gear, compare available offers and make your next ANTA purchase with greater confidence.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f8f6] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular ANTA Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["ANTA Coupons", "ANTA Basketball Shoes", "ANTA Running Shoes", "KAI Series", "KT Series", "ANTA Australia Sale", "CouponsBit Home"].map(tag => (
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
