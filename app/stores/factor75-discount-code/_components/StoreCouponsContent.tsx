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
  Copy,
  ChevronDown,
  Laptop,
  CheckCircle,
  X,
  Plane,
  Utensils, Dumbbell, Scale, Flame, Leaf, Apple,
  Tv,
  Code, LayoutGrid,
  Zap
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, FACTOR75_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "DoorDash", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002074/doordash-logo_pjyf0k.webp", dealText: "Up To 30% OFF", href: "/stores/doordash-promo-code" },
  { name: "Uber Eats", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1786949027/uber-eats-logo_d4dwih.webp", dealText: "Up To 60% OFF", href: "/stores/uber-eats-promo-code" },
  { name: "Kroger Digital", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787639269/kroger-logo_berwr1.webp", dealText: "Up To 50% OFF", href: "/stores/kroger-discount-code" },
  { name: "Subway", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787295215/subway-logo_eosuh6.webp", dealText: "Up To 20% OFF", href: "/stores/subway-discount-code" },
  { name: "Little Caesars", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787571687/little-ceaser-pizza_mbcw0k.webp", dealText: "Up To 20% OFF", href: "/stores/little-caesars-promo-code" },
  { name: "Burger King", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787639269/burger-king-logo_m4nwmx.webp", dealText: "Up To 50% OFF", href: "/stores/burger-king-promo-code" },
];

export default function Factor75CouponsContent() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [toastCode, setToastCode] = useState("");
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [isReadMore, setIsReadMore] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Slide auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setToastCode(code);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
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

      {/* Coupon Deal Modal */}
      {showModal && activeModalCoupon && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div className="relative bg-white rounded-[32px] shadow-2xl max-w-md w-full p-8 z-10" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 w-10 h-10 bg-[#f5f5f5] rounded-full flex items-center justify-center hover:bg-[#f0f0f0] transition-colors">
              <X className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-b from-[#056bfa] to-[#006d9b] rounded-2xl flex items-center justify-center text-white font-black text-2xl italic">F</div>
              <div>
                <p className="text-black font-black text-sm">Factor75</p>
                <p className="text-gray-500 font-bold text-xs">Exclusive Deal</p>
              </div>
            </div>
            <h3 className="text-black font-black text-lg leading-snug mb-2">{activeModalCoupon.title}</h3>
            <p className="text-gray-500 font-bold text-sm mb-6">{activeModalCoupon.description}</p>
            {activeModalCoupon.code && (
              <div className="bg-[#f5f5f5] rounded-2xl p-4 flex items-center justify-between mb-6">
                <span className="font-mono font-black text-black tracking-widest">{activeModalCoupon.code}</span>
                <button onClick={() => handleCopy(activeModalCoupon.code)} className="bg-[#056bfa] text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-[#005f91] transition-colors">
                  <Copy className="w-4 h-4" /> Copy
                </button>
              </div>
            )}
            <a
              href="https://factorus.sjv.io/c/4303217/3278845/41435?subId1=1016"
              target="_blank"
              rel="nofollow noopener noreferrer"
              onClick={() => setShowModal(false)}
              className="block w-full text-center bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-lg py-4 rounded-2xl shadow-md transition-colors"
            >
              Continue to Store
            </a>
          </div>
        </div>
      )}

      {/* Main Content Start */}
      <main>
        {/* Section 1: Breadcrumb */}
        <div className="bg-white border-b border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl py-3.5">
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link href="/" className="text-[#056bfa] hover:underline">Home</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <Link href="/stores" className="text-[#056bfa] hover:underline">Stores</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <span className="text-black font-extrabold">Factor75</span>
            </nav>
          </div>
        </div>

        {/* Section 2: Store Header */}
        <section className="bg-white py-4 md:py-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              {/* Left: Store Info */}
              <div className="lg:w-[45%]">
                <div className="flex flex-col sm:flex-row items-start gap-6 mb-0 md:mb-8">
                  <a href="https://factorus.sjv.io/c/4303217/3278845/41435?subId1=1016" target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#f0f0f0] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <Image src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782288848/factor75-coupon-code_a7lrym.webp" alt="Factor75" width={112} height={112} sizes="112px" className="w-full h-full object-contain" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Factor75 Discount Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.6</span>
                      <span className="text-gray-600 font-bold text-sm">(32.5k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Save on your first meal delivery with Factor Promo Code CB50FG and enjoy 50% off your first box plus a free 3-pack of Daily Greens with an active subscription. Factor provides chef-prepared meals delivered to your door, making healthy eating easier for busy schedules. This verified offer is available in Dec 2026, with free Greens included while supplies last until 03/31/2030. Searching for a Factor Discount Code? This hand-picked deal helps new subscribers try Factor meals at a lower cost.
                    </p>
                    <a
                      href="https://factorus.sjv.io/c/4303217/3278845/41435?subId1=1016"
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
                    { icon: Tag, val: "2", label: "Coupons" },
                    { icon: Percent, val: "2.5k", label: "Deals" },
                    { icon: Users, val: "10M+", label: "Shoppers" },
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

              {/* Right: Featured Banner Slider */}
              <div className="hidden md:block flex-1">
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg group">
                  {/* Slide 1 */}
                  <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: activeSlide === 0 ? 1 : 0 }}>
                    <a href="https://factorus.sjv.io/c/4303217/3278845/41435?subId1=1016" target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782382779/factor_75-voucher-code_mufil6.webp" alt="Factor75 Discount Code" width={800} height={350} className="w-full h-full object-cover" fetchPriority="high" />
                    </a>
                  </div>

                  {/* Slide 2 */}
                  <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: activeSlide === 1 ? 1 : 0 }}>
                    <a href="https://factorus.sjv.io/c/4303217/3278845/41435?subId1=1016" target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782382779/factor_75-promo-code_qdmtne.webp" alt="Factor75 Promo Code" width={800} height={350} className="w-full h-full object-cover" loading="lazy" />
                    </a>
                  </div>

                  {/* Slide 3 */}
                  <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: activeSlide === 2 ? 1 : 0 }}>
                    <a href="https://factorus.sjv.io/c/4303217/3278845/41435?subId1=1016" target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782382779/factor_75-voucher-code_mufil6.webp" alt="Factor75 Voucher Code" width={800} height={350} className="w-full h-full object-cover" loading="lazy" />
                    </a>
                  </div>

                  {/* Controls */}
                  <button onClick={() => setActiveSlide((prev) => (prev - 1 + 3) % 3)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-white rotate-180" />
                  </button>
                  <button onClick={() => setActiveSlide((prev) => (prev + 1) % 3)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {[0, 1, 2].map(i => (
                      <button key={i} onClick={() => setActiveSlide(i)} className={cn("w-1.5 h-1.5 rounded-full transition-all", activeSlide === i ? "bg-white w-4" : "bg-white/40")} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Trust Bar */}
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

        {/* Section 4: Coupons Section + Right Sidebar */}
        <section className="py-6 md:py-16 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-12">
              
              {/* Left Column: Coupons */}
              <div className="top-offers lg:w-[65%] lg:sticky lg:top-24 lg:self-start">
                <div className="mb-10">
                  <h2 className="text-2xl font-black text-black leading-tight">Factor75 Coupon Codes & Offers</h2>
                  
                </div>

                

                {FACTOR75_COUPONS.map((coupon) => (
                  <div key={coupon.id} id={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#006d9b] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
                          <div className="absolute -right-3 top-8 sm:top-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="absolute -right-3 bottom-8 sm:bottom-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="text-center px-1">
                            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[8px] sm:text-[9px] font-semibold leading-3">{coupon.topLabel}</p>
                            <div className={`${coupon.valueFontClass} font-extrabold leading-none mt-2`}>{coupon.mainValue}</div>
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
                                  <li key={pi} className="flex items-start gap-2"><span className="text-[#0344b0]">•</span>{point}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="w-full lg:w-[210px] flex flex-col items-center justify-center gap-2 px-3 sm:px-5 py-3 sm:py-6">
                            <button
                              type="button"
                              onClick={() => { setActiveModalCoupon(coupon); setShowModal(true); }}
                              aria-label={`Get Factor75 deal: ${coupon.title}`}
                              className="w-full lg:w-auto bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block"
                            >Get Deal</button>
                            {coupon.code && (
                              <button
                                type="button"
                                onClick={() => handleCopy(coupon.code)}
                                className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-[#056bfa] text-[#056bfa] hover:bg-[#e8f6f8] font-bold text-[13px] px-4 py-2 rounded-xl transition-all duration-200"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                {coupon.code}
                              </button>
                            )}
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
                  <a
                    href="https://www.google.com/preferences/source?q=couponsbit.us"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="inline-block transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
                  >
                    <Image
                      src="https://res.cloudinary.com/couponsbit/image/upload/v1788251342/google_preferred_source_badge_light_en_j9wixw.png"
                      alt="Add as a preferred source on Google"
                      width={280}
                      height={70}
                      className="w-full max-w-[260px] h-auto object-contain"
                      priority
                    />
                  </a>
                </div>

                
                <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    What Can You Explore with Factor?
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Factor focuses on ready-to-eat meals designed to make everyday eating more convenient. Its menu includes options for different dietary preferences and food goals.
  </p>

  <div className="space-y-4 text-xs font-semibold text-[#2C2C40]">
    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        High Protein Meals
      </p>
      <p className="leading-relaxed">
        For customers looking to include more protein in their meals, Factor offers high-protein options that can fit into a balanced eating routine.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        Calorie Smart Meals
      </p>
      <p className="leading-relaxed">
        These meals are designed for people who want to keep an eye on their calorie intake while enjoying convenient prepared food.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        Keto Meals
      </p>
      <p className="leading-relaxed">
        Factor also offers keto-friendly meal choices for customers following a low-carb eating approach.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        Vegan and Veggie Meals
      </p>
      <p className="leading-relaxed">
        Customers who prefer plant-based food can explore vegan and vegetarian options from the menu.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        Chef's Choice
      </p>
      <p className="leading-relaxed">
        If you enjoy trying different dishes, the Chef's Choice selection gives you another way to discover meals from Factor's menu.
      </p>
    </div>
  </div>

  <p className="mt-4 pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Menu availability and selections may change, so check the current menu before choosing your box.
  </p>
</div>

                {/* Categories Card */}
                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                   <h3 className="text-black font-black text-lg mb-6">Top Categories</h3>
                   <div className="space-y-1">
                      {[
                        { icon: Laptop, name: "Electronics",        count: "850+", color: "text-blue-500",   href: "/categories/electronics" },
                        { icon: Plane,  name: "Travel",             count: "420+", color: "text-teal-500",   href: "/categories/travel" },
                        { icon: Tv,     name: "Entertainment",      count: "210+", color: "text-purple-500", href: "/categories/entertainment" },
                        { icon: Code,   name: "Software & Digital", count: "300+", color: "text-violet-500", href: "/categories/software" },
                        { icon: Zap,    name: "Mobile & Telecom",   count: "320+", color: "text-green-500",  href: "/categories/mobile" }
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
    Get 50% Off Your First Factor Box with Code CB50FG
  </h3>

  <div className="space-y-3 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    <p>
      If you have been considering a Factor meal subscription, this offer is a good opportunity to try its prepared meals at a lower cost.
    </p>
    <p>
      Apply the Factor75 promo code CB50FG to get 50% off your first box. You can explore different meal options, discover dishes that suit your preferences, and experience the convenience of having prepared meals delivered to your home.
    </p>
    <p>
      The offer also includes free Daily Greens, giving eligible subscribers an additional benefit with their boxes.
    </p>
    <p className="font-extrabold text-[#1A1A2E] text-sm pt-2">
      Get Free Daily Greens with Your Factor Subscription
    </p>
    <p>
      Along with the first-box discount, Factor is offering a free 3-pack of Daily Greens with each box while the offer lasts.
    </p>
    <p className="font-extrabold text-[#1A1A2E] pt-1">
      Here is what to know:
    </p>
  </div>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        One free 3-pack of Daily Greens per box.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        An active Factor subscription is required.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        The offer is available while supplies last.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        The stated offer period runs until March 31, 2030.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    This makes the promotion useful for customers who plan to continue their Factor subscription beyond their first delivery. Review the offer conditions to understand how the free product is applied to eligible boxes.
  </p>
</div>
              


              </div>

            </div>
          </div>
        </section>

        {/* Section 6: More Stores You'll Love */}
        <section className="py-20 bg-white border-t border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-2xl font-black text-black mb-10">More Stores You'll Love</h2>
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

        {/* Section 7: SEO Text Section */}
      

        <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Main Content Column */}
      <div className="prose max-w-none">
        
        {/* Main Title - Top Heading in H2 */}
        <h2 className="text-3xl font-black text-black mb-10 leading-tight italic">
          Factor75 Promo Code: Get 50% Off Your First Box + Free Daily Greens
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Looking for a convenient way to enjoy chef-prepared meals without spending hours planning, shopping, and cooking? Factor makes eating well easier with ready-to-eat meals delivered to your doorstep. Whether you&apos;re following a high-protein diet, watching your calorie intake, or simply looking for convenient meal options, Factor offers a range of meals to fit different food preferences and routines.
          </p>

          <p>
            With the Factor75 promo code CB50FG, you can get 50% off your first box plus free Daily Greens. CouponsBit brings you this offer to help you save on your Factor subscription while making convenient meals part of your routine.
          </p>

          <div className="my-12 overflow-x-auto rounded-[24px] border-2 border-gray-100 bg-white shadow-sm">
  <table className="w-full min-w-[960px] border-collapse text-left">
    <thead>
      <tr className="bg-[#056BFA] rounded-tl-[24px] rounded-tr-[24px] rounded-bl-none rounded-br-none">
        <th className="p-5 text-[15px] font-black uppercase tracking-wider text-white rounded-l-xl">
          Offer
        </th>
        <th className="p-5 text-[15px] font-black uppercase tracking-wider text-white">
          Discount / Price
        </th>
        <th className="p-5 text-[15px] font-black uppercase tracking-wider text-white">
          Coupon Code
        </th>
        <th className="p-5 text-[15px] font-black uppercase tracking-wider text-white">
          Eligibility
        </th>
        <th className="p-5 text-[15px] font-black uppercase tracking-wider text-white">
          Key Conditions
        </th>
        <th className="p-5 text-[15px] font-black uppercase tracking-wider text-white rounded-r-xl">
          Applicable On
        </th>
      </tr>
    </thead>
    <tbody className="text-[14px] font-bold text-gray-600">
      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor Coupon Code – 50% Off First Box + Free Greens
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          50% OFF + Free Daily Greens
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Active subscription required; one free 3-pack of Daily Greens per box while supplies last; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          First Factor box &amp; Daily Greens
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor Discount Code – 50% Off Your First Box
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          50% OFF + Free Daily Greens
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Active subscription required; free 3-pack of Daily Greens while supplies last; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          First Factor meal box &amp; Daily Greens
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor Promo Code – 50% Off + Free Daily Greens
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          50% OFF + Free Daily Greens
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          New Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Applies to first box for new subscribers; one free 3-pack of Daily Greens per box; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          First Factor box &amp; Daily Greens
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor Promo Code – Save 50% on First Box
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          50% OFF + Free Daily Greens
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Active subscription required; claim while Daily Greens availability lasts; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          First Factor box &amp; Daily Greens
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor Voucher Code – 50% Off First Meal Box
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          50% OFF + Free Daily Greens
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          New Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          One free 3-pack per box while supplies last; recurring delivery continues until skipped or canceled; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          First Factor meal box order
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor Voucher Code – 50% Off + Free Greens
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          50% OFF + Free Greens
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Active subscription required; 3-pack of Greens included with qualifying boxes; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          First Factor order &amp; qualifying boxes
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor Coupon Code – 50% Off First Box + Daily Greens
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          50% OFF + Free Greens Pack
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Limited offer; one free 3-pack of Daily Greens per box while supplies remain available; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          First Factor box order
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor Coupon Code – 50% Off + Free Greens Bonus
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          50% OFF + Free Greens Bonus
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          New Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Active subscription offer; weekly deliveries—check delivery schedule; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          First Factor subscription box
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor Referral Code – 50% Off First Box + Free Greens
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          50% OFF + Free Daily Greens
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          One free 3-pack of Daily Greens per box while free Greens inventory lasts; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          First Factor box &amp; subscription meals
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor Referral Code – 50% Off + Daily Greens Offer
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          50% OFF + Free Daily Greens
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          New Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Active subscription required; one free 3-pack of Daily Greens per box while supplies last; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Initial Factor subscription box
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor75 Discount Code – Up to 65% Off
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          Up to 65% OFF
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Qualifying Factor75 subscriptions; check terms for covered boxes; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Eligible Factor75 meal plans
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor75 Discount Code – Up to 63% Off for Existing Customers
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          Up to 63% OFF
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          Existing Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Qualifying plans for existing customers; check terms for qualifying orders; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Eligible Factor75 subscriptions
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor75 Promo Code – Up to 63% Off for New Customers
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          Up to 63% OFF
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          New Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Intended for first-time Factor75 subscribers on eligible meal plans; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Eligible Factor75 meal plans
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor75 Promo Code – Up to 61% Off for Returning Customers
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          Up to 61% OFF
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          Returning Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          For returning customers restarting a meal plan on eligible subscriptions; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Eligible Factor75 subscriptions
        </td>
      </tr>

      <tr className="transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Factor75 Voucher Code – Up to 60% Off
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          Up to 60% OFF
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            CB50FG
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Qualifying meal plans; rotating menu &amp; limited-time availability; valid till 31 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Qualifying Factor75 meal plans
        </td>
      </tr>
    </tbody>
  </table>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Latest Factor75 Promo Code and Offers
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Factor75 Offer</th>
                      <th className="p-4 font-bold">Discount Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">First Box Discount</td>
                      <td className="p-4">Get 50% off your first box with code CB50FG</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Free Daily Greens</td>
                      <td className="p-4">Receive one free 3-pack of Daily Greens per box with an active subscription</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Offer Validity</td>
                      <td className="p-4">Free Daily Greens offer available through March 31, 2030, while supplies last</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Disclaimer: The free Daily Greens offer includes one 3-pack per box with an active subscription, while supplies last, until 03/31/2030. Check the applicable offer terms before placing your order.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Use a Factor75 Promo Code
              </h3>

              <p>
                Redeeming your Factor discount code is straightforward:
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Visit the Factor website and explore the available meal plans.</li>
                <li>Choose a plan and select the meals you want in your box.</li>
                <li>Continue to the checkout page.</li>
                <li>Enter the promo code CB50FG in the designated offer or promo code field.</li>
                <li>Check that the applicable discount has been applied before completing your order.</li>
              </ol>

              <p>
                Make sure you review your order summary and subscription details before confirming the purchase.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Why Find Factor Promo Codes on CouponsBit?
              </h3>

              <p>
                A meal subscription can make everyday food planning easier, but finding a suitable offer can make getting started more affordable. CouponsBit helps shoppers discover available Factor promo codes, discounts, and subscription offers in one place.
              </p>

              <p>
                Before ordering, check CouponsBit for the latest Factor75 coupon code and review the offer conditions. Using a verified code such as CB50FG can help you save on your first box while accessing the free Daily Greens promotion, subject to its terms and availability.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Factor75 Promo Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                1. What is the latest Factor75 promo code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can use CB50FG to get 50% off your first Factor box, along with the free Daily Greens offer subject to its conditions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                2. How much can I save with Factor promo code CB50FG?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The code offers 50% off your first box. The exact savings depend on your selected plan and order total.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                3. Does the Factor offer include free Daily Greens?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. The promotion includes one free 3-pack of Daily Greens per box with an active subscription, while supplies last, until March 31, 2030.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                4. Do I need an active subscription to receive free Daily Greens?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. The stated offer requires an active Factor subscription. The free 3-pack is provided per eligible box while supplies last.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                5. What types of meals does Factor offer?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Factor offers different meal selections, including High Protein, Calorie Smart, Keto, Vegan + Veggie, and Chef&apos;s Choice options. Menu availability can change.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                6. Where can I find Factor discount codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can check CouponsBit for available Factor promo codes, coupon offers, and subscription discounts. Review the terms of each offer before using a code.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Save on Your First Factor Box with CouponsBit
          </h3>

          <p>
            Ready to make meal planning more convenient? Explore Factor&apos;s menu and use promo code CB50FG to get 50% off your first box plus free Daily Greens with an eligible active subscription. Check the latest Factor offers on CouponsBit before placing your order and make the most of the available savings.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#E8F6F9] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Factor75 Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Factor75 Coupons", "CB50FG Code", "Meal Delivery Deals", "Free Daily Greens", "High Protein Meals", "Keto Meal Plans", "CouponsBit Home"].map(tag => (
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
