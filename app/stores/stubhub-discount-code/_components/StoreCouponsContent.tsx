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
  Search,
  CheckSquare,
  CheckCircle2,
  ChevronDown,
  Truck,
  Laptop,
  BookOpen,
  CheckCircle,
  X,
  Ticket,
  Tv,
  Plane,
  Code,
  Music,
  Trophy,
  Theater,
  Laugh,
  Tent,
  Sparkles,
  Zap,
  LayoutGrid,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, STUBHUB_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Viagogo", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1781775923/viagogo-coupon-code_t65aol.webp", dealText: "Starting at $332", href: "/stores/viagogo-discount-code" },
  { name: "Spirit Halloween", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784699426/spirti-logo_x4nbor.webp", dealText: "Up To 75% OFF", href: "/stores/spirit-halloween-discount-code" },
  { name: "vegas", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784707355/vegas-logo_sifnax.webp", dealText: "Up To 35% OFF", href: "/stores/vegas-discount-code" },
  { name: "Klook", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002063/klook-logo_alzz2a.webp", dealText: "Up To 50% OFF", href: "/stores/klook-discount-code" },
  { name: "Yas Island", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1788248210/yas-island-logo_krotjw.webp", dealText: "Up To 50% OFF", href: "/stores/yas-island-promo-code" },
  { name: "Expedia", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1783502778/Expedia-coupon-code_k8dosy.jpg", dealText: "Up to 40% OFF", href: "/stores/expedia-discount-code" },
];

export default function StubHubCouponsContent() {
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
      <Navbar />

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
            <div className="bg-[#f0f7ff] border border-[#056bfa]/20 rounded-2xl px-6 py-3 mb-6">
              <span className="text-[#056bfa] font-black text-2xl font-mono">{activeModalCoupon.code}</span>
            </div>
            <a
              href="https://performance.gotrackier.com/click?campaign_id=3250&pub_id=1015"
              target="_blank"
              rel="nofollow noopener noreferrer"
              onClick={() => setShowModal(false)}
              className="block w-full bg-[#056bfa] text-white font-black py-4 rounded-2xl mb-3 hover:bg-[#005f91] transition-colors"
            >
              Continue to StubHub →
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

      {/* Toast Notification */}
      <div className={cn(
        "fixed top-20 right-6 z-[60] bg-white rounded-2xl shadow-2xl border border-[#e8f6f8] p-4 flex items-center gap-3 transition-all duration-300 transform",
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
        <div className="bg-white border-b border-[#e8f6f8]">
          <div className="container mx-auto px-4 max-w-7xl py-3.5">
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link href="/" className="text-[#056bfa] hover:underline">Home</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <Link href="/stores" className="text-[#056bfa] hover:underline">Stores</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <span className="text-black font-extrabold">StubHub</span>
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
                  <a href="https://performance.gotrackier.com/click?campaign_id=3250&pub_id=1015" target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#e8f6f8] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1781775923/stubhub-coupon-code_fplhay.webp" alt="StubHub" width={112} height={112} className="w-full h-full object-contain" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Stubhub Discount Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(18k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-7 max-w-[400px] text-justify">
                      Save more on live events with the latest StubHub Discount Code and StubHub Promo Code for December 2026. Enjoy 10% OFF sitewide ticket orders over $40 or get $20 OFF your first booking as a new customer. Students can also save $25 OFF eligible ticket purchases. Browse verified StubHub deals on NBA Playoffs, The Lion King, Under The Big Sky Festival, rock concerts, sports events, theater shows, and thousands of live experiences at great prices.
                    </p>
                    <a
                      href="https://performance.gotrackier.com/click?campaign_id=3250&pub_id=1015"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 mb-2 bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-colors"
                    >
                      Visit Store <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="hidden md:grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 md:pl-32">
                  {[
                    { icon: Tag, val: "7", label: "Coupons" },
                    { icon: Percent, val: "150+", label: "Deals" },
                    { icon: Users, val: "2M+", label: "Shoppers" },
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
                  <div
                    className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center"
                    style={{ opacity: activeSlide === 0 ? 1 : 0 }}
                  >
                    <a href="https://performance.gotrackier.com/click?campaign_id=3250&pub_id=1015" target="_blank" rel="nofollow noopener noreferrer" className="block w-full">
                      <img
                        src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1781851154/stubhub-voucher-code_vmfi3h.webp"
                        alt="Banner 1"
                        width={800} height={270} className="w-full object-cover"
                        loading="lazy"
                      />
                    </a>
                  </div>

                  {/* Slide 2 */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center"
                    style={{ opacity: activeSlide === 1 ? 1 : 0 }}
                  >
                    <a href="https://performance.gotrackier.com/click?campaign_id=3250&pub_id=1015" target="_blank" rel="nofollow noopener noreferrer" className="block w-full">
                      <img
                        src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782127919/Stubhub_voucher_code_wl9gvl.webp"
                        alt="Banner 2"
                        width={800} height={270} className="w-full object-cover"
                        loading="lazy"
                      />
                    </a>
                  </div>

                  {/* Slide 3 */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center"
                    style={{ opacity: activeSlide === 2 ? 1 : 0 }}
                  >
                    <a href="https://performance.gotrackier.com/click?campaign_id=3250&pub_id=1015" target="_blank" rel="nofollow noopener noreferrer" className="block w-full">
                      <img
                        src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782127903/Stubhub_discount_code_s0bfnm.webp"
                        alt="Banner 3"
                        width={800} height={270} className="w-full object-cover"
                        loading="lazy"
                      />
                    </a>
                  </div>

                  {/* Controls */}
                  <button
                    onClick={() => setActiveSlide((prev) => (prev - 1 + 3) % 3)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight className="w-5 h-5 text-white rotate-180" />
                  </button>

                  <button
                    onClick={() => setActiveSlide((prev) => (prev + 1) % 3)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>

                  {/* Dots */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                    {[0, 1, 2].map((i) => (
                      <button
                        key={i}
                        onClick={() => setActiveSlide(i)}
                        className={cn(
                          "w-2 h-2 rounded-full transition-all",
                          activeSlide === i ? "bg-white w-5" : "bg-white/50"
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Trust Bar */}
        <section className="hidden md:block bg-[#f5f5f5] py-5 border-y border-[#e8f6f8]">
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
                  <h2 className="text-2xl font-black text-black leading-tight">StubHub Coupon Codes & Offers</h2>
                  <p className="text-gray-500 font-bold text-sm tracking-wide mt-1">7 Coupons & Offers Available</p>
                </div>

                {STUBHUB_COUPONS.map((coupon) => (
                  <div key={coupon.id} id={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">

                        {/* LEFT OFFER BOX */}
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#006d9b] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
                          <div className="absolute -right-3 top-8 sm:top-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="absolute -right-3 bottom-8 sm:bottom-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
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

                            {/* VIEW DETAILS */}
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

                            {/* ACCORDION */}
                            <div
                              className={`overflow-hidden transition-all duration-300 ${
                                expandedCouponId === coupon.id
                                  ? "max-h-[250px] opacity-100 mt-3"
                                  : "max-h-0 opacity-0"
                              }`}
                            >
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
                                className="w-full bg-white border-2 border-dashed border-[#056bfa] text-[#056bfa] font-black text-sm px-4 py-2.5 rounded-xl flex items-center justify-between gap-2 hover:bg-[#f0f7ff] transition-colors"
                              >
                                <span className="font-mono">{coupon.code}</span>
                                <Copy className="w-4 h-4 shrink-0" />
                              </button>
                            )}
                            <a
                              href="https://performance.gotrackier.com/click?campaign_id=3250&pub_id=1015"
                              target="_blank"
                              rel="nofollow noopener noreferrer"
                              aria-label={`Get StubHub deal: ${coupon.title}`}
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
    Where to Actually Get a StubHub Coupon Code
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Most codes listed on coupon sites are expired, fake, or account-locked. Here's where real StubHub discount codes come from:
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">StubHub promotional emails</span>{" "}
      <span className="text-[#2C2C40]">
        — Sign up for StubHub's email list. They occasionally send personalized offers, especially around major events or holidays. These codes are tied to your account and expire quickly.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Your StubHub account dashboard</span>{" "}
      <span className="text-[#2C2C40]">
        — Log in and check "My Account" or "Offers." Event-specific or loyalty promotions sometimes appear here without any email notification.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">GovX / military discount</span>{" "}
      <span className="text-[#2C2C40]">
        — StubHub offers a $20 off promo code for US military, law enforcement, and fire department members through the GovX verification program.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Credit card travel/entertainment credits</span>{" "}
      <span className="text-[#2C2C40]">
        — Certain premium cards (like the Amex Platinum) offer annual entertainment credits that apply to StubHub purchases. These credits are often split into two halves — one available January through June, the other July through December — so timing your ticket buys lets you use both.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Rakuten cashback</span>{" "}
      <span className="text-[#2C2C40]">
        — Rakuten offers up to 4% cash back on StubHub purchases when you shop through their portal, which isn't a code but functions like a discount on every order.
      </span>
    </li>
  </ul>
</div>

                {/* Categories Card */}
                <div className="bg-white rounded-[32px] border border-[#e8f6f8] p-8 shadow-sm">
                  <h3 className="text-black font-black text-lg mb-6">Top Categories</h3>
                  <div className="space-y-1">
                    {[
                      { icon: Laptop, name: "Electronics", count: "850+", color: "text-blue-500", href: "/categories/electronics" },
                      { icon: Plane, name: "Travel", count: "420+", color: "text-teal-500", href: "/categories/travel" },
                      { icon: Tv, name: "Entertainment", count: "210+", color: "text-purple-500", href: "/categories/entertainment" },
                      { icon: Code, name: "Software & Digital", count: "300+", color: "text-violet-500", href: "/categories/software" },
                      { icon: Zap, name: "Mobile & Telecom", count: "320+", color: "text-green-500", href: "/categories/mobile" }
                    ].map((cat, i) => (
                      <Link key={i} href={cat.href} className="flex items-center justify-between py-3 border-b border-[#e8f6f8] last:border-0 group cursor-pointer">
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
    4 Things Most StubHub Coupon Pages Get Wrong
  </h3>

  <div className="space-y-4 text-xs font-semibold text-[#2C2C40]">
    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        1. "Exclusive" codes aren't exclusive.
      </p>
      <p className="leading-relaxed">
        Any site claiming an "exclusive" StubHub promo code is using standard affiliate language. StubHub coupon codes are only available directly from StubHub — they create unique codes tied to each user's account. A code on a third-party site was either account-locked from the start or expired long ago.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        2. The percentage off applies to the ticket price, not the total.
      </p>
      <p className="leading-relaxed">
        A 20% discount on a $100 ticket saves you $20 — but you're still paying ~$28 in fees. The actual savings against the final checkout total is smaller than the headline suggests.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        3. FanProtect doesn't cover everything.
      </p>
      <p className="leading-relaxed">
        StubHub's buyer guarantee (FanProtect) covers you if tickets are invalid or don't arrive. It doesn't refund you if the event is postponed and you can't attend the new date, or if you simply change your mind.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        4. Last-minute prices often drop without any code.
      </p>
      <p className="leading-relaxed">
        On StubHub (and most ticket marketplaces), sellers lower prices as the event date approaches — especially for events that haven't sold out. For non-peak events, waiting 24–48 hours before the event can save more than a typical promo code.
      </p>
    </div>
  </div>
</div>


              </div>
            </div>
          </div>
        </section>

        {/* Section 5: More Stores You'll Love */}
        <section className="py-20 bg-white border-t border-[#e8f6f8]">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-2xl font-black text-black mb-10">More Stores You'll Love</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
              {RELATED_STORES.map((store, i) => (
                <Link
                  key={i}
                  href={store.href}
                  className="bg-white border border-[#e8f6f8] rounded-3xl p-6 text-center shadow-sm hover:border-[#056bfa] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="h-14 flex items-center justify-center mx-auto">
                    <img src={store.logo} alt={store.name} width={120} height={48} className="max-h-12 max-w-[120px] w-auto object-contain group-hover:scale-105 transition-transform duration-300" />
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
          StubHub Promo Code (December 2026) — What Actually Works
        </h2>

        

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Updated: December 3, 2026 | By Couponsbit
          </p>

          <p>
            A StubHub promo code gives you a percentage or dollar amount off your ticket order at checkout. The catch most coupon pages skip: StubHub creates unique codes for each user tied to an account — so a code that worked for someone else likely won&apos;t work for you. Searching Google for a StubHub discount code is largely pointless. The codes that do work come directly from StubHub via email or your account dashboard. Here&apos;s how to find them and use them right.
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
          <td className="p-5 text-black font-black align-middle">Student Ticket Discount</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat $25 OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">Students</td>
          <td className="p-5 text-gray-500 align-middle">Valid student eligibility; limited time</td>
          <td className="p-5 text-gray-500 align-middle">Eligible live event tickets</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">First Order Promo</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat $20 OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">New Customers</td>
          <td className="p-5 text-gray-500 align-middle">First booking only; limited time</td>
          <td className="p-5 text-gray-500 align-middle">First eligible ticket order</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Orders Over $40 Code</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 10% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Min. order $40; instant discount</td>
          <td className="p-5 text-gray-500 align-middle">Concerts, sports & live shows</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">NBA Playoffs Tickets</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 5% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; select playoff games</td>
          <td className="p-5 text-gray-500 align-middle">NBA Playoffs tickets</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Rock Concerts & Live Shows</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From $30</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Starting ticket price; subject to availability</td>
          <td className="p-5 text-gray-500 align-middle">Live rock music shows</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">The Lion King Broadway</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From $171</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Starting ticket price; select dates/seats</td>
          <td className="p-5 text-gray-500 align-middle">The Lion King theater tickets</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Under The Big Sky Festival</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From $582</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Starting ticket price; limited availability</td>
          <td className="p-5 text-gray-500 align-middle">Under The Big Sky music festival tickets</td>
        </tr>
        <tr className="hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">General Live Event Deals</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Special Offers</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; varies by event</td>
          <td className="p-5 text-gray-500 align-middle">Concerts, sports, theater & live entertainment</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Apply a StubHub Discount Code at Checkout
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Find your tickets — search by artist, team, or venue on StubHub.com.</li>
                <li>Select your seats and click through to checkout.</li>
                <li>On the payment screen, look for the field labeled &quot;Add a gift code or promo code.&quot;</li>
                <li>Paste your code and click Apply — the discount reflects in your order total immediately.</li>
                <li>Review the full price (fees included) before confirming.</li>
                <li>Complete your purchase.</li>
              </ol>

              <p>
                Usually, you can only use one StubHub promo code per order. You can often stack a promo code with a sale for extra savings — if you have both, try combining them before you check out.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                tubHub Fees: The Number That Actually Matters
              </h3>

              <p>
                Before you hunt for a coupon code, understand what you&apos;re working with. StubHub fees often average around 28% on top of the listed ticket price — meaning a $100 ticket costs roughly $128 at checkout.
              </p>

              <p>
                That&apos;s why a 10% promo code on StubHub still leaves you paying more than the same ticket on a lower-fee platform. The smartest move is to compare the all-in price across platforms before applying any code.
              </p>

              <p>
                Since May 2025, the FTC&apos;s junk fees rule requires Ticketmaster, StubHub, and SeatGeek to display the full price — fees included — before you reach the final payment screen. So you can now compare honestly upfront.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                StubHub vs. Competitors: All-In Price at a Glance
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Platform</th>
                      <th className="p-4 font-bold">Buyer Fees (approx.)</th>
                      <th className="p-4 font-bold">Free-Fee Option</th>
                      <th className="p-4 font-bold">Buyer Guarantee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">StubHub</td>
                      <td className="p-4">~15–28%</td>
                      <td className="p-4">No</td>
                      <td className="p-4">Yes (FanProtect)</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Ticketmaster</td>
                      <td className="p-4">~15–25%</td>
                      <td className="p-4">Box office only</td>
                      <td className="p-4">Yes</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">SeatGeek</td>
                      <td className="p-4">~20–38% (varies)</td>
                      <td className="p-4">No</td>
                      <td className="p-4">Yes</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Vivid Seats</td>
                      <td className="p-4">~15–30%</td>
                      <td className="p-4">No</td>
                      <td className="p-4">Yes</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">TickPick</td>
                      <td className="p-4">$0 buyer fees</td>
                      <td className="p-4">Yes — always</td>
                      <td className="p-4">Yes + BestPrice match</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                TickPick was built specifically to solve the hidden fee problem — $0 buyer fees on every transaction, including concerts, sports, and theater, with a BestPrice Guarantee: if you find the same ticket cheaper elsewhere (including their fees), TickPick will match it.
              </p>

              <p>
                Bottom line: A StubHub promo code makes most sense when StubHub has tickets other platforms don&apos;t, or when you&apos;ve already compared the all-in total and StubHub still wins on that specific event.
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
                Does StubHub offer a first-order discount?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Occasionally. StubHub has run first-time buyer promotions in the past, but these aren&apos;t always active. The best way to find one is to create an account and check for a welcome offer in your dashboard or email within the first 24 hours of signing up.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use a StubHub promo code on any event?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Most codes have restrictions — specific event categories, minimum order amounts, or expiration dates. After selecting your tickets and proceeding to payment, look for the field labeled &quot;Add a gift code or promo code&quot; and apply it there to see if the discount applies to your order.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is StubHub safe to buy from?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. StubHub is one of the largest ticket resale platforms in the US, operating since 2000. Their FanProtect guarantee means you receive valid tickets or a full refund. Since May 2025, fees are shown upfront before checkout.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                What&apos;s the best alternative if I can&apos;t find a working code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Compare the all-in price on TickPick (no buyer fees) against StubHub&apos;s total. For the same seats, TickPick&apos;s fee-free pricing often beats StubHub even without a promo code — especially on higher-priced tickets where the fee gap widens.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            Promo codes on StubHub are real, but they&apos;re rarer and more account-specific than most deal sites suggest. Your best moves: sign up for StubHub emails, check your account dashboard before every purchase, and always compare the full checkout price across two or three platforms before you buy.
          </p>

          <p>
            Couponsbit tracks active ticket platform offers for US shoppers. Last verified: December 2026.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f8f6] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular StubHub Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["StubHub Coupons", "Concert Tickets", "Sports Tickets", "FanProtect Guarantee", "Ticket Resale Deals", "No Fee Alternatives", "CouponsBit Home"].map(tag => (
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
