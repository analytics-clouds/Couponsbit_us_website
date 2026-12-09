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
  X,
  Plane,
  Glasses, Sun, Monitor, Maximize, Smile,
  Tv,
  Code, LayoutGrid, Copy,
  BookOpen,
  Zap
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, FYTOO_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Rayneo", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1781775923/reyneo-coupon-code_q3crak.webp", dealText: "Save $130 OFF", href: "/stores/rayneo-discount-code" },
  { name: "Vooglam", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784699425/vooglam-logo_qe8mis.webp", dealText: "Eyeglasses From $65", href: "/stores/vooglam-discount-code" },
  { name: "Sungait", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1785130842/sungait-logo_tfolql.webp", dealText: "Up To 50% OFF", href: "/stores/sungait-discount-code" },
  { name: "Wiskii", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784699426/wishki-logo_qveoyb.webp", dealText: "Up To 60% OFF", href: "/stores/wiskii-discount-code" },
  { name: "Bamboocool", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787205194/bamboocool-logo_pzkzgu.webp", dealText: "Up To 25% OFF", href: "/stores/bamboocool-discount-code" },
  { name: "Aporro", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1786949027/apporro-logo_og5y93.webp", dealText: "Save Up To 45% OFF", href: "/stores/aporro-discount-code" },
];

export default function FytooCouponsContent() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [toastCode, setToastCode] = useState("");
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);
  const [isReadMore, setIsReadMore] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = (coupon: Coupon) => {
    navigator.clipboard.writeText(coupon.code);
    setToastCode(coupon.code);
    setShowToast(true);
    setActiveModalCoupon(coupon);
    setShowModal(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#056bfa] selection:text-white">

      {/* Modal */}
      {showModal && activeModalCoupon && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative bg-white rounded-[32px] shadow-2xl max-w-md w-full p-8 z-10" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowModal(false)} className="absolute top-5 right-5 w-9 h-9 bg-[#f5f5f5] hover:bg-[#e0e0e0] rounded-full flex items-center justify-center transition-colors">
              <X className="w-4 h-4 text-gray-600" />
            </button>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#056bfa] text-white font-black text-2xl italic rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg">F</div>
              <h3 className="text-black font-black text-xl mb-2">{activeModalCoupon.title}</h3>
              <p className="text-gray-500 font-bold text-sm mb-6">{activeModalCoupon.description}</p>
              {activeModalCoupon.code && (
                <div className="bg-[#f5f5f5] border-2 border-dashed border-[#056bfa] rounded-2xl p-4 mb-6">
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Your Coupon Code</p>
                  <p className="text-[#056bfa] font-black text-2xl tracking-widest">{activeModalCoupon.code}</p>
                </div>
              )}
              <a
                href="http://fytoo.sjv.io/c/4303217/1383992/16551?subid=1016b"
                target="_blank"
                rel="nofollow noopener noreferrer"
                onClick={() => setShowModal(false)}
                className="w-full bg-[#056bfa] hover:bg-[#005f91] text-white font-black text-base px-8 py-4 rounded-2xl shadow-md transition-all duration-300 text-center block"
              >
                Continue to Fytoo →
              </a>
            </div>
          </div>
        </div>
      )}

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
              <span className="text-black font-extrabold">Fytoo</span>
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
                  <a href="http://fytoo.sjv.io/c/4303217/1383992/16551?subid=1016b" target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#f0f0f0] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <Image src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782114026/fytoo-logo_pp9aoo.webp" alt="Fytoo" width={112} height={112} sizes="112px" className="w-full h-full object-contain" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Fytoo Discount Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.6</span>
                      <span className="text-gray-600 font-bold text-sm">(32.5k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Save more with the latest Fytoo Discount Code and Fytoo Promo Code for December 2026. Enjoy Buy 1 Frame, Get the 2nd 50% OFF or save up to 40% OFF during the Weekly Savings Event. You can also shop Flash Sale and Clearance frames from just $1, get 20% OFF prescription glasses, and explore Premium Frames from $109. Browse verified Fytoo offers to find stylish prescription glasses, trendy frames, and everyday eyewear at unbeatable prices.
                    </p>
                    <a
                      href="http://fytoo.sjv.io/c/4303217/1383992/16551?subid=1016b"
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
                    { icon: Tag, val: "35", label: "Coupons" },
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
                    <a href="http://fytoo.sjv.io/c/4303217/1383992/16551?subid=1016b" target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782196100/fytoo_discount_code_dajcyx.webp" alt="Fytoo Discount Code" width={800} height={350} className="w-full h-full object-cover" fetchPriority="high" />
                    </a>
                  </div>

                  {/* Slide 2 */}
                  <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: activeSlide === 1 ? 1 : 0 }}>
                    <a href="http://fytoo.sjv.io/c/4303217/1383992/16551?subid=1016b" target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782196100/fytoo_voucher_code_zi6hrv.webp" alt="Fytoo Promo Code" width={800} height={350} className="w-full h-full object-cover" loading="lazy" />
                    </a>
                  </div>

                  {/* Slide 3 */}
                  <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: activeSlide === 2 ? 1 : 0 }}>
                    <a href="http://fytoo.sjv.io/c/4303217/1383992/16551?subid=1016b" target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782196100/fytoo_promo_code_qlw5iu.webp" alt="Fytoo Voucher Code" width={800} height={350} className="w-full h-full object-cover" loading="lazy" />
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
        <section className="py-6 md:py-16 bg-white overflow-hidden">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-12">

              {/* Left Column: Coupons */}
              <div className="top-offers lg:w-[65%]">
                <div className="mb-10">
                  <h2 className="text-2xl font-black text-black leading-tight">Fytoo Coupon Codes &amp; Offers</h2>
                </div>

                {FYTOO_COUPONS.map((coupon) => (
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
                              href="http://fytoo.sjv.io/c/4303217/1383992/16551?subid=1016b"
                              target="_blank"
                              rel="nofollow noopener noreferrer"
                              aria-label={`Get Fytoo deal: ${coupon.title}`}
                              className="w-full lg:w-auto bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block"
                            >
                              Get Deal
                            </a>
                            {coupon.code && (
                              <button
                                type="button"
                                onClick={() => handleCopy(coupon)}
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
    Explore FYTOO's Eyewear Collection
  </h3>

  <div className="space-y-2 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    <p>
      FYTOO offers different eyewear styles and lens options for shoppers looking for a combination of comfort, functionality and personal style.
    </p>
    <p className="font-extrabold text-[#1A1A2E] pt-1">
      Here are some of the categories you can explore:
    </p>
  </div>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Prescription Glasses:</span>{" "}
      <span className="text-[#2C2C40]">
        Find everyday frames in different shapes, colors and designs to suit your prescription and personal preferences.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Sunglasses:</span>{" "}
      <span className="text-[#2C2C40]">
        Explore fashionable sunglasses for outdoor activities, travel and everyday styling.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Blue Light Glasses:</span>{" "}
      <span className="text-[#2C2C40]">
        Browse eyewear options designed for people who spend extended periods using digital screens.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Reading Glasses:</span>{" "}
      <span className="text-[#2C2C40]">
        Discover practical options for everyday reading and close-up activities.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Contact Lenses:</span>{" "}
      <span className="text-[#2C2C40]">
        Explore contact lens options for vision correction and everyday convenience.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Lens Upgrades:</span>{" "}
      <span className="text-[#2C2C40]">
        Check available lens options, including Clear Pro and Gilded lenses, to customize your eyewear purchase.
      </span>
    </li>
  </ul>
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
    Why Shop FYTOO with CouponsBit?
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed">
    <p>
      Buying eyewear is about finding the right balance between style, vision requirements and budget. FYTOO offers a variety of frames and lens options, giving shoppers the flexibility to explore different eyewear styles.
    </p>
    <p>
      With CouponsBit, you can discover available FYTOO promo codes, coupon codes and seasonal discounts before placing your order. From the Christmas discount to the Holiday Lenses Upgrade Sale, these offers make it easier to find savings while shopping for your preferred eyewear.
    </p>
    <p>
      Whether you're replacing your everyday prescription glasses, looking for fashionable sunglasses or planning a lens upgrade, check CouponsBit for the latest FYTOO deals before checkout.
    </p>
  </div>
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
          FYTOO Promo Code: Get 15% Off Orders Over $90 + Holiday Lens Deals
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Looking for stylish eyewear that complements your personality without stretching your budget? FYTOO offers a wide selection of eyeglasses, prescription frames, sunglasses and contact lenses designed for different styles and everyday needs. Whether you prefer classic frames for work, trendy designs for casual outings or prescription eyewear for daily use, FYTOO makes it easier to find options that match your personal style.
          </p>

          <p>
            Shopping for new eyewear becomes even more rewarding with the latest FYTOO promo codes and deals on CouponsBit. Celebrate the holiday season with the Holiday Lenses Upgrade Sale, featuring 30% off Clear Pro lenses and 20% off Gilded lenses. You can also use the Christmas promo code XMAS15 to get 15% off orders over $90. Explore these seasonal offers and find your favorite eyewear at better prices.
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
          Fytoo Christmas Promo Code – 30% Off High-Index Lenses
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          30% OFF
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            XMAS15
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Selected High-Index Lenses during Christmas Sale; valid till 30 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Selected High-Index Lenses
        </td>
      </tr>
      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Fytoo Christmas Promo Code – 20% Off Gilded Lenses
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          20% OFF
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            XMAS15
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Selected Gilded Lenses during Christmas Sale; limited time till 30 Dec 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Selected Gilded Lenses
        </td>
      </tr>
      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Fytoo Christmas Discount Code – 15% Off Orders Over $90
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          15% OFF
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            XMAS15
          </span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Orders over $90 during Christmas promotion; check terms for exclusions
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Qualifying orders over $90
        </td>
      </tr>
      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Fytoo Discount Code – Buy 1 Frame, Get the 2nd at 50% Off
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          50% OFF 2nd Pair
        </td>
        <td className="p-5 align-middle">
          <span className="text-gray-400">No code needed</span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Buy one frame and get the second at 50% off; valid till 30 Nov 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Eligible eyewear styles
        </td>
      </tr>
      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Fytoo Discount Code – Premium Frames from $109
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          From $109
        </td>
        <td className="p-5 align-middle">
          <span className="text-gray-400">No code needed</span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Premium eyewear starting at $109; valid till 30 Nov 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Premium eyewear frames
        </td>
      </tr>
      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Fytoo Promo Code – Bestselling Frames
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          Top Picks
        </td>
        <td className="p-5 align-middle">
          <span className="text-gray-400">No code needed</span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Customer-favorite styles for men and women; valid till 30 Nov 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Bestselling eyewear frames
        </td>
      </tr>
      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Fytoo Promo Code – Flash Sale Frames from $1
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          From $1
        </td>
        <td className="p-5 align-middle">
          <span className="text-gray-400">No code needed</span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Select Flash Sale styles while stock lasts; valid till 30 Nov 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Select Flash Sale frames
        </td>
      </tr>
      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Fytoo Voucher Code – Clearance Frames from $1
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          From $1
        </td>
        <td className="p-5 align-middle">
          <span className="text-gray-400">No code needed</span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Clearance collection on select styles while stock lasts; valid till 30 Nov 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Clearance eyewear styles
        </td>
      </tr>
      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Fytoo Voucher Code – Flat 20% Off on Prescription Glasses
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          Flat 20% OFF
        </td>
        <td className="p-5 align-middle">
          <span className="text-gray-400">No code needed</span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Flat 20% off prescription glasses; valid till 30 Nov 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Prescription glasses &amp; frames
        </td>
      </tr>
      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Fytoo Coupon Code – Weekly Savings Event, Up to 40% Off
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          Up to 40% OFF
        </td>
        <td className="p-5 align-middle">
          <span className="text-gray-400">No code needed</span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Weekly sale on selected frames for a limited time; valid till 30 Nov 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Selected eyewear frames
        </td>
      </tr>
      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Fytoo Coupon Code – Latest Eyewear Deals
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          SPECIAL OFFERS
        </td>
        <td className="p-5 align-middle">
          <span className="text-gray-400">No code needed</span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Seasonal and new-arrival promotions for a limited time; valid till 30 Nov 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Selected eyewear collections
        </td>
      </tr>
      <tr className="transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Fytoo Referral Code – Stylish Eyewear Savings
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          EXCLUSIVE SAVINGS
        </td>
        <td className="p-5 align-middle">
          <span className="text-gray-400">No code needed</span>
        </td>
        <td className="p-5 align-middle text-gray-500">
          All Users
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Selected collections and modern frame styles; valid till 30 Nov 2026
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Selected eyewear collections
        </td>
      </tr>
    </tbody>
  </table>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Latest FYTOO Promo Codes and Offers
              </h3>

              <p>
                Planning to upgrade your eyewear collection this holiday season? Check out the latest FYTOO promotional offers available for US shoppers.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">FYTOO Promo Code / Offer</th>
                      <th className="p-4 font-bold">Discount Benefit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Christmas Promo Code: XMAS15</td>
                      <td className="p-4">Get 15% off orders over $90</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Clear Pro Lens Upgrade Sale</td>
                      <td className="p-4">Get 30% off Clear Pro lenses</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Gilded Lens Upgrade Sale</td>
                      <td className="p-4">Get 20% off Gilded lenses</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Whether you&apos;re shopping for everyday prescription glasses or upgrading your lenses, these FYTOO deals offer different ways to save. Check the applicable terms and conditions before checkout.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Get 15% Off with FYTOO Christmas Promo Code XMAS15
              </h3>

              <p>
                Christmas is a great time to refresh your everyday essentials, and a new pair of stylish glasses can be a practical addition to your shopping list. FYTOO makes seasonal shopping more affordable with its Christmas discount offer.
              </p>

              <p>
                Use the exclusive CouponsBit promo code XMAS15 to get 15% off orders over $90. Simply browse FYTOO&apos;s eyewear collection, add your preferred products to the cart and apply the code during checkout.
              </p>

              <p>
                Whether you&apos;re looking for prescription frames, sunglasses or new eyewear for everyday use, this Christmas promo code can help you save on qualifying purchases.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Explore FYTOO Holiday Lens Upgrade Deals
              </h3>

              <p>
                Want to upgrade your lenses along with your frames? FYTOO&apos;s Holiday Lenses Upgrade Sale brings additional savings on selected lens options.
              </p>

              <p>
                Here are the available lens upgrade offers:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Clear Pro Lenses – 30% Off: Upgrade to Clear Pro lenses and enjoy a 30% discount during the holiday sale.</li>
                <li>Gilded Lenses – 20% Off: Get 20% off Gilded lenses and explore another lens upgrade option for your eyewear.</li>
              </ul>

              <p>
                These offers are worth checking out if you&apos;re planning to purchase new prescription glasses or upgrade your existing eyewear. Review the available lens features and offer eligibility before selecting your preferred option.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Use a FYTOO Promo Code on CouponsBit
              </h3>

              <p>
                Applying a FYTOO discount code is simple. Follow these steps to redeem your Christmas offer:
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Visit the FYTOO store page on CouponsBit.</li>
                <li>Find the Christmas promo code XMAS15.</li>
                <li>Visit the FYTOO website and browse the available eyewear collection.</li>
                <li>Select your preferred frames, lenses or other eligible products.</li>
                <li>Add your items to the shopping cart and proceed to checkout.</li>
                <li>Enter XMAS15 in the promotional code field.</li>
                <li>Apply the code and check that the 15% discount is reflected on eligible orders over $90.</li>
                <li>Complete your purchase after reviewing the final order total.</li>
              </ol>

              <p>
                If you&apos;re interested in the Holiday Lenses Upgrade Sale, check the Clear Pro and Gilded lens offers on the relevant product pages before completing your order.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Frequently Asked Questions About FYTOO Promo Codes
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                1. What is the FYTOO Christmas promo code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The FYTOO Christmas promo code is XMAS15. Use this code to get 15% off eligible orders over $90.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                2. How can I get 15% off at FYTOO?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Visit CouponsBit, copy the FYTOO promo code XMAS15 and apply it during checkout on the FYTOO website. The offer provides 15% off qualifying orders over $90.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                3. Does FYTOO offer discounts on lens upgrades?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. FYTOO&apos;s Holiday Lenses Upgrade Sale offers 30% off Clear Pro lenses and 20% off Gilded lenses.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                4. How much discount can I get on Clear Pro lenses?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can get 30% off Clear Pro lenses as part of FYTOO&apos;s Holiday Lenses Upgrade Sale, subject to the applicable offer terms.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                5. Does FYTOO offer a discount on Gilded lenses?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. You can enjoy 20% off Gilded lenses during the Holiday Lenses Upgrade Sale.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                6. Can I use the XMAS15 promo code on orders below $90?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. The Christmas promo code XMAS15 is applicable to qualifying orders over $90. Your cart must meet the minimum purchase requirement to redeem the offer.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                7. What products can I shop for at FYTOO?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                FYTOO offers a selection of eyewear, including prescription glasses, sunglasses, reading glasses, blue light glasses, contact lenses and different lens options.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                8. Where can I find the latest FYTOO promo codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can visit the FYTOO store page on CouponsBit to discover available promo codes, coupon codes, seasonal discounts and lens upgrade offers before placing your order.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Upgrade Your Eyewear and Save More with FYTOO
          </h3>

          <p>
            From everyday prescription glasses to fashionable sunglasses and customized lens options, FYTOO offers plenty of ways to refresh your eyewear collection. And with its holiday promotions, you can make your purchase more affordable this festive season.
          </p>

          <p>
            Before checking out, visit CouponsBit to explore the latest FYTOO promo codes and offers. Use XMAS15 for 15% off orders over $90, get 30% off Clear Pro lenses or enjoy 20% off Gilded lenses through the Holiday Lenses Upgrade Sale. Find the eyewear that suits your style, take advantage of the available discounts and make your holiday shopping more rewarding.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#E8F6FA] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular FYTOO Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["FYTOO Coupons", "XMAS15 Code", "Prescription Glasses", "Clear Pro Lenses", "Gilded Lenses Sale", "Sunglasses Deals", "CouponsBit Home"].map(tag => (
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
