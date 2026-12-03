"use client";

import { useState, useEffect } from "react";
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
  CheckCircle,
  Ticket,
  Tv,
  Plane, Music, Trophy, Theater, Laugh, Tent,
  Code,
  Zap,
  LayoutGrid,
  Sparkles,
  Laptop,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, VIAGOGO_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Stubhub", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1781775923/stubhub-coupon-code_fplhay.webp", dealText: "Flat 10% OFF", href: "/stores/stubhub-discount-code" },
  { name: "Spirit Halloween", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784699426/spirti-logo_x4nbor.webp", dealText: "Up To 75% OFF", href: "/stores/spirit-halloween-discount-code" },
  { name: "vegas", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784707355/vegas-logo_sifnax.webp", dealText: "Up To 35% OFF", href: "/stores/vegas-discount-code" },
  { name: "Klook", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002063/klook-logo_alzz2a.webp", dealText: "Up To 50% OFF", href: "/stores/klook-discount-code" },
  { name: "Yas Island", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1788248210/yas-island-logo_krotjw.webp", dealText: "Up To 50% OFF", href: "/stores/yas-island-promo-code" },
  { name: "Expedia", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1783502778/Expedia-coupon-code_k8dosy.jpg", dealText: "Up to 40% OFF", href: "/stores/expedia-discount-code" },
];

export default function ViaggogoCouponsContent() {
  const [activeSlide, setActiveSlide]             = useState(0);
  const [showToast, setShowToast]                 = useState(false);
  const [toastCode, setToastCode]                 = useState("");
  const [expandedCouponId, setExpandedCouponId]   = useState<string | null>(null);
  const [isReadMore, setIsReadMore]               = useState(false);
  const [openFaq, setOpenFaq]                     = useState<number | null>(null);
  const [showModal, setShowModal]                 = useState(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);

  // Slide auto-play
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

      {/* Code Copy Modal */}
      {showModal && activeModalCoupon && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-black font-black text-xl mb-2">Coupon Code Copied!</h3>
            <div className="bg-[#e8f6f8] border border-[#056bfa]/20 rounded-2xl px-6 py-3 mb-6">
              <span className="text-[#056bfa] font-black text-2xl font-mono">{activeModalCoupon.code}</span>
            </div>
            <a
              href="https://performance.gotrackier.com/click?campaign_id=3186&pub_id=1015"
              target="_blank"
              rel="nofollow noopener noreferrer"
              onClick={() => setShowModal(false)}
              className="block w-full bg-[#056bfa] text-white font-black py-4 rounded-2xl mb-3 hover:bg-[#005f91] transition-colors"
            >
              Continue to Viagogo →
            </a>
            <button
              onClick={() => setShowModal(false)}
              className="text-gray-500 font-bold text-sm hover:text-black transition-colors"
            >
              Close Window
            </button>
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
              <span className="text-black font-extrabold">Viagogo</span>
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
                  <a href="https://performance.gotrackier.com/click?campaign_id=3186&pub_id=1015" target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#f0f0f0] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1781775923/viagogo-coupon-code_t65aol.webp" alt="Viagogo" width={112} height={112} className="w-full h-full object-contain" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Viagogo Discount Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.4</span>
                      <span className="text-gray-600 font-bold text-sm">(12k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Save on live entertainment with the latest Viagogo Discount Code and Viagogo Promo Code for December 2026. Book event tickets from just $49 or grab World Cup tickets from $120 and Coachella Music Festival tickets from $603. You can also find deals on Westlife concerts, Katseye Governors Ball, Madonna parking passes, sports events, theater shows, and thousands of live experiences worldwide. Browse verified Viagogo offers to secure your seats before tickets sell out.
                    </p>
                    <a
                      href="https://performance.gotrackier.com/click?campaign_id=3186&pub_id=1015"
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
                    { icon: Tag, val: "9", label: "Coupons" },
                    { icon: Percent, val: "100+", label: "Deals" },
                    { icon: Users, val: "1.5M+", label: "Shoppers" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] md:h-[250px] shadow-lg group">
                  {/* Slide 1 */}
                  <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: activeSlide === 0 ? 1 : 0 }}>
                    <a href="https://performance.gotrackier.com/click?campaign_id=3186&pub_id=1015" target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782128527/viagogo_promo_code_esys0c.webp" alt="Viagogo Discount Code" width={800} height={350} className="w-full h-full object-cover" loading="lazy" />
                    </a>
                  </div>

                  {/* Slide 2 */}
                  <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: activeSlide === 1 ? 1 : 0 }}>
                    <a href="https://performance.gotrackier.com/click?campaign_id=3186&pub_id=1015" target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782128527/viagogo_voucher_code_ufnybk.webp" alt="Viagogo Promo Code" width={800} height={350} className="w-full h-full object-cover" loading="lazy" />
                    </a>
                  </div>

                  {/* Slide 3 */}
                  <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: activeSlide === 2 ? 1 : 0 }}>
                    <a href="https://performance.gotrackier.com/click?campaign_id=3186&pub_id=1015" target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782128527/viagogo_discount_code_vkpkpp.webp" alt="Viagogo Voucher Code" width={800} height={350} className="w-full h-full object-cover" loading="lazy" />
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
                <div className="mb-8">
                  <h2 className="text-2xl font-black text-black leading-tight">Viagogo Coupon Codes & Offers</h2>
                  <p className="text-gray-500 font-bold text-sm tracking-wide mt-1">9 Coupons & Offers Available</p>
                </div>

                {VIAGOGO_COUPONS.map((coupon) => (
                  <div key={coupon.id} id={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">

                        {/* LEFT BADGE */}
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#005f91] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
                          <div className="absolute -right-3 top-8 sm:top-10 w-6 h-6 bg-[#f8f8f8] rounded-full" />
                          <div className="absolute -right-3 bottom-8 sm:bottom-10 w-6 h-6 bg-[#f8f8f8] rounded-full" />
                          <div className="text-center px-1">
                            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[8px] sm:text-[9px] font-semibold leading-3">
                              {coupon.topLabel}
                            </p>
                            <div className="text-[24px] sm:text-5xl font-extrabold leading-none mt-2">
                              {coupon.mainValue}
                            </div>
                            <p className="text-[11px] sm:text-sm font-bold mt-2 uppercase">
                              {coupon.offText}
                            </p>
                          </div>
                        </div>

                        {/* CONTENT SECTION */}
                        <div className="flex-1 flex flex-col lg:flex-row min-w-0">

                          {/* CENTER CONTENT */}
                          <div className="flex-1 px-3 sm:px-6 py-3 sm:py-5 border-b lg:border-b-0 lg:border-r border-dashed border-gray-300 min-w-0">

                            {/* BADGES */}
                            <div className="flex flex-wrap gap-2 mb-3">
                              <span className="bg-red-100 text-red-700 text-[7px] sm:text-[9px] font-bold px-2 sm:px-3 py-1 rounded-full uppercase whitespace-nowrap">
                                Limited Time
                              </span>
                              <span className="bg-green-100 text-green-700 text-[7px] sm:text-[9px] font-bold px-2 sm:px-3 py-1 rounded-full uppercase whitespace-nowrap">
                                Verified Deal
                              </span>
                            </div>

                            {/* HEADING */}
                            <h3 className="text-[15px] sm:text-[22px] font-extrabold text-[#061b3a] leading-[22px] sm:leading-snug">
                              {coupon.title}
                            </h3>

                            {/* DESCRIPTION */}
                            <p className="mt-2 sm:mt-3 text-gray-600 text-[13px] sm:text-sm leading-6">
                              {coupon.description}
                            </p>

                            {/* VIEW DETAILS — per-coupon accordion */}
                            <button
                              type="button"
                              onClick={() => setExpandedCouponId(expandedCouponId === coupon.id ? null : coupon.id)}
                              className="mt-3 sm:mt-4 text-[#061b3a] font-bold text-[13px] sm:text-sm flex items-center gap-1"
                            >
                              View Details
                              <ChevronDown
                                size={16}
                                className={`transition-transform duration-300 ${expandedCouponId === coupon.id ? "rotate-180" : ""}`}
                              />
                            </button>

                            {/* ACCORDION BODY */}
                            <div className={`overflow-hidden transition-all duration-300 ${
                              expandedCouponId === coupon.id ? "max-h-[250px] opacity-100 mt-3" : "max-h-0 opacity-0"
                            }`}>
                              <ul className="space-y-2 text-gray-700 text-[13px] sm:text-sm leading-6">
                                {coupon.points.map((point, pi) => (
                                  <li key={pi} className="flex items-start gap-2">
                                    <span className="text-[#0344b0]">•</span>
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* BUTTON SECTION */}
                          <div className="w-full lg:w-[210px] flex flex-col items-center justify-center px-3 sm:px-5 py-3 sm:py-6 gap-3">
                            {coupon.code && (
                              <button
                                onClick={() => handleCopy(coupon)}
                                className="w-full bg-white border-2 border-dashed border-[#056bfa] text-[#056bfa] font-black text-sm px-4 py-2.5 rounded-xl flex items-center justify-between gap-2 hover:bg-[#e8f6f8] transition-colors"
                              >
                                <span className="font-mono">{coupon.code}</span>
                                <Copy className="w-4 h-4 shrink-0" />
                              </button>
                            )}
                            <a
                              href="https://performance.gotrackier.com/click?campaign_id=3186&pub_id=1015"
                              target="_blank"
                              rel="nofollow noopener noreferrer"
                              aria-label={`Get deal: ${coupon.title}`}
                              className="w-full bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block"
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
                  <a
                    href="https://www.google.com/preferences/source?q=couponsbit.us"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="inline-block transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
                  >
                    <img
                      src="https://res.cloudinary.com/couponsbit/image/upload/v1788251342/google_preferred_source_badge_light_en_j9wixw.png"
                      alt="Add as a preferred source on Google"
                      width={280}
                      height={70}
                      className="w-full max-w-[260px] h-auto object-contain"
                    />
                  </a>
                </div>

                {/* About Card */}
                <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Where to Find a Working Viagogo Coupon Code
  </h3>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Verified deal sites</span>{" "}
      <span className="text-[#2C2C40]">
        — Sites like Picodi and GrabOn list codes offering up to 15% off bookings, including codes like GET15 for concert tickets. These tend to be the most consistently active.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">New user offers</span>{" "}
      <span className="text-[#2C2C40]">
        — Some viagogo discount codes apply to first-time customers only — check whether the code you have is restricted before you try it at checkout.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Event-specific promotions</span>{" "}
      <span className="text-[#2C2C40]">
        — viagogo occasionally runs discounts tied to specific events or categories, like motorsports or theater. These usually have short windows and are worth checking right before you buy.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Cashback portals</span>{" "}
      <span className="text-[#2C2C40]">
        — Picodi offers around 1.8% cashback on viagogo purchases, which isn't a code but effectively reduces your total on every order.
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
    Is Viagogo Legit? What US Buyers Should Know
  </h3>

  <div className="space-y-2 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    <p>
      viagogo is a legal, operational ticket resale platform founded in 2006, now part of the same company that owns StubHub. It has a 100% order guarantee — if your tickets are invalid, they will replace them or refund you.
    </p>
    <p>
      That said, buyer experiences vary widely. viagogo holds a 3.4 "Average" rating on Trustpilot, with reviews ranging from smooth transactions to unresolved disputes over invalid tickets and fee transparency.
    </p>
    <p className="font-extrabold text-[#1A1A2E] pt-1">
      Common issues reported by buyers:
    </p>
  </div>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Tickets arriving close to the event date (sometimes within 24 hours)
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        The site can appear to be an official ticket provider, which sometimes misleads buyers into thinking they're purchasing at face value
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Refund disputes when sellers don't deliver
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    <span className="font-extrabold text-[#1A1A2E]">What works in your favor:</span> viagogo's buyer guarantee does cover invalid tickets. Customer support has been able to source replacement tickets within minutes in some cases. If you need to pursue a refund and support isn't responsive, a chargeback through your card issuer is a documented path that buyers have used successfully.
  </p>
</div>

              
              </div>

            </div>
          </div>
        </section>



        {/* Section 5: More Stores You'll Love */}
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

        <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Main Content Column */}
      <div className="prose max-w-none">
        
        {/* Main Title - Top Heading in H2 */}
        <h2 className="text-3xl font-black text-black mb-10 leading-tight italic">
          Viagogo Promo Code (December 2026) — What to Know Before You Buy
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Updated: December 3, 2026 | By Couponsbit
          </p>

          <p>
            A viagogo promo code gives you a percentage off your ticket order at checkout. Codes of 10% to 15% off do circulate on third-party sites, and viagogo has an official promo code field at checkout. That said, most codes found online have restrictions — specific event categories, minimum spend, or first-time buyer eligibility — and many expire quickly. Here&apos;s how to use one and what to watch for.
          </p>

          <div className="my-12 overflow-hidden rounded-[24px] border-2 border-gray-100 bg-white shadow-sm">
  <div className="overflow-x-auto">
    <table className="w-full text-left border-collapse min-w-[850px]">
      <thead>
        <tr className="bg-[#056BFA]">
          <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Offer</th>
          <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Discount</th>
          <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Eligibility</th>
          <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Key Conditions</th>
          <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Applicable On</th>
        </tr>
      </thead>
      <tbody className="text-gray-600 font-bold text-[14px]">
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Concert Tickets</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From $49</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Starting price; subject to availability</td>
          <td className="p-5 text-gray-500 align-middle">Selected live concert tickets</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Madonna Parking Passes</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From $65</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Starting pass price; limited spots</td>
          <td className="p-5 text-gray-500 align-middle">Event parking passes for Madonna shows</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Westlife Concert Tickets</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From $109</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Starting price; select dates & seating</td>
          <td className="p-5 text-gray-500 align-middle">Westlife live concert tickets</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">World Cup Tickets</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From $120</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Starting price; subject to match availability</td>
          <td className="p-5 text-gray-500 align-middle">International football World Cup tickets</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Katseye Governors Ball</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From $332</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Starting price; limited festival passes</td>
          <td className="p-5 text-gray-500 align-middle">Governors Ball music festival tickets</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Coachella Music Festival</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From $603</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Starting price; subject to pass availability</td>
          <td className="p-5 text-gray-500 align-middle">Coachella music festival passes</td>
        </tr>
        <tr className="hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Concerts, Festivals & Global Events</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Special Offers</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; availability varies by event</td>
          <td className="p-5 text-gray-500 align-middle">Concerts, festivals, sports & global live events</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Use a Viagogo Discount Code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Go to viagogo.com and find the event and tickets you want.</li>
                <li>Click &quot;Buy&quot; on your selected seats.</li>
                <li>On the checkout page, look for the promo code or gift code field.</li>
                <li>Paste your code and click Apply — the discount should appear in your order total.</li>
                <li>Review the full price, including all fees, before confirming.</li>
                <li>Complete payment.</li>
              </ol>

              <p>
                If a code doesn&apos;t apply, check whether it&apos;s restricted to new accounts, a specific event category (concerts, sports, theater), or a minimum order amount. viagogo typically allows one promotional code per order.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Understanding Viagogo&apos;s Fee Structure
              </h3>

              <p>
                This is the part most coupon pages skip entirely — and it&apos;s the number that actually determines your total.
              </p>

              <p>
                viagogo is a secondary ticket marketplace, meaning sellers set their own prices on top of the face value. The platform then adds a service fee at checkout. On a ticket priced around €160, buyers have reported fees of approximately €70 added at checkout — a significant addition to the listed price.
              </p>

              <p>
                A 10% promo code on a heavily marked-up resale ticket may still leave you paying more than face value elsewhere. Always check the all-in price before applying any code, and compare against the event&apos;s official ticketing source first.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Viagogo vs. Alternatives: A Practical Comparison
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Platform</th>
                      <th className="p-4 font-bold">Ticket Type</th>
                      <th className="p-4 font-bold">Buyer Guarantee</th>
                      <th className="p-4 font-bold">Fee Transparency</th>
                      <th className="p-4 font-bold">Promo Codes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">viagogo</td>
                      <td className="p-4">Resale only</td>
                      <td className="p-4">Yes (100% guarantee)</td>
                      <td className="p-4">Fees shown at checkout</td>
                      <td className="p-4">Yes, limited</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">StubHub</td>
                      <td className="p-4">Resale only</td>
                      <td className="p-4">Yes (FanProtect)</td>
                      <td className="p-4">Full price shown upfront</td>
                      <td className="p-4">Account-specific</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">SeatGeek</td>
                      <td className="p-4">Resale + primary</td>
                      <td className="p-4">Yes</td>
                      <td className="p-4">All-in pricing displayed</td>
                      <td className="p-4">Occasional codes</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Ticketmaster</td>
                      <td className="p-4">Primary + resale</td>
                      <td className="p-4">Yes</td>
                      <td className="p-4">Full price shown upfront</td>
                      <td className="p-4">Rare</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">TickPick</td>
                      <td className="p-4">Resale only</td>
                      <td className="p-4">Yes + BestPrice match</td>
                      <td className="p-4">No buyer fees at all</td>
                      <td className="p-4">N/A — no fees</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                If you&apos;re considering viagogo specifically for a US event, check whether the same event is available on StubHub or SeatGeek first. For sold-out or international events where options are limited, viagogo&apos;s global inventory is its main advantage.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Frequently Asked Questions
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does viagogo have a first-time buyer discount?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Some codes are restricted to first-time customers — if you&apos;re a new user, it&apos;s worth trying a first-order code at checkout before assuming it won&apos;t work. These offers aren&apos;t always publicly announced.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Why isn&apos;t my viagogo promo code working?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Some sites list codes that have no active discount field on the viagogo checkout, particularly in certain regions. If the code field isn&apos;t visible or the code doesn&apos;t apply, it may be region-locked, expired, or tied to a specific event category your order doesn&apos;t match.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does viagogo guarantee my tickets?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. viagogo&apos;s buyer guarantee covers you if tickets are invalid or don&apos;t arrive. If that happens, they will provide replacement tickets or a full refund. Document everything — save confirmation emails and any support chat transcripts if you need to follow up.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is it safe to buy tickets on viagogo for US events?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                viagogo is a functioning marketplace, not a scam site. The risks are the same as with any secondary market: prices above face value, late ticket delivery, and occasional fulfillment issues. Using a credit card gives you chargeback protection as a backup if the guarantee process stalls.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            A viagogo promo code can take a real amount off a ticket order — 10% to 15% on a $200 ticket is worth having. Just go in knowing the all-in price before the code, and compare it to what the same event costs on the primary market or a competing resale site. That two-step check is what separates a good deal from one that only looks like one.
          </p>

          <p>
            Couponsbit tracks active ticket offers for US shoppers. Last verified: December 2026.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f8f6] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Viagogo Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Viagogo Coupons", "Concert Tickets", "Sports Tickets", "Buyer Guarantee", "Resale Tickets", "Event Deals", "CouponsBit Home"].map(tag => (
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
        
      {/* Continue Reading */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="text-black font-extrabold text-3xl md:text-4xl mb-3">
              Continue <span className="text-[#056bfa]">Reading</span>
            </h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              Discover more shopping guides, coupon tips, and seasonal savings from CouponsBit.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                href: "/blog/stubhub-vs-viagogo-vs-ticketmaster-best-deal-2026",
                image: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796290800/StubHub_vs_Viagogo_vs_Ticketmaster_Deals.webp",
                alt: "StubHub vs Viagogo vs Ticketmaster: Best Deal in 2026?",
                date: "DECEMBER 3, 2026",
                readTime: "10 MIN READ",
                title: "StubHub vs Viagogo vs Ticketmaster: Which Site Gives You the Best Deal in 2026?",
                desc: "Buying tickets in 2026? We compare StubHub, Viagogo & Ticketmaster on fees, buyer protection & deals. Find out which site saves you the most money.",
              },
              {
                href: "/blog/reasons-to-shop-black-friday-sale",
                image: "https://res.cloudinary.com/zzlsqavg/image/upload/v1794915843/reasons-to-shop-black-friday-sale.webp",
                alt: "Top 5 Reasons to Shop During the Black Friday Sale",
                date: "NOVEMBER 17, 2026",
                readTime: "6 MIN READ",
                title: "Top 5 Reasons to Shop During the Black Friday Sale",
                desc: "Discover 5 reasons to shop during the Black Friday sale in the US. Find seasonal deals, save on gifts, compare prices, and use promo codes.",
              },
              {
                href: "/blog/amd-vs-nvidia-ai-chip-war",
                image: "https://res.cloudinary.com/zzlsqavg/image/upload/v1795154734/amd-vs-nvidia-ai-chip-war.webp",
                alt: "AMD vs NVIDIA: Is the AI Chip War Changing?",
                date: "NOVEMBER 20, 2026",
                readTime: "4 MIN READ",
                title: "AMD vs NVIDIA: Is the AI Chip War Changing?",
                desc: "Discover how AMD is challenging NVIDIA in AI chips and what their growing competition could mean for technology and consumers.",
              },
            ].map((post) => (
              <Link key={post.href} href={post.href} className="bg-white rounded-2xl border border-[#f0f0f0] shadow-sm overflow-hidden flex flex-col hover:shadow-md hover:border-[#056bfa] transition-all duration-300 group">
                <div className="w-full h-[200px] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-gray-400 text-[11px] mb-3">
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="2"/><line x1="3" y1="9" x2="21" y2="9" strokeWidth="2"/></svg>
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth="2"/><polyline points="12 6 12 12 16 14" strokeWidth="2"/></svg>
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-[#056bfa] font-bold text-base leading-snug mb-3 group-hover:underline line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-1">
                    {post.desc}
                  </p>
                  <div className="mt-4 text-[#056bfa] font-bold text-sm flex items-center gap-1">
                    READ MORE <span>›</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      </main>

      <Footer />
    </div>
  );
}
