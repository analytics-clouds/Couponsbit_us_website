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
  Laptop,
  CheckCircle,
  X,
  Plane,
  Zap,
  LayoutGrid,
  Building2,
  ShoppingBag,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, TRAVALA_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Klook",    logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002063/klook-logo_alzz2a.webp",    dealText: "Up To 30% OFF",    href: "/stores/klook-discount-code" },
  { name: "Booking",  logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787639269/booking-logo_dtnn30.webp",                dealText: "Up To 40% OFF",    href: "/stores/booking-promo-code" },
  { name: "Agoda",    logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782892785/agoda-coupon-code_abuhau.jpg",            dealText: "Up To 60% OFF",    href: "/stores/agoda-discount-code" },
  { name: "Airalo",   logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784895740/airalo-logo_fc6u6p.webp",                 dealText: "Save On eSIMs",    href: "/stores/airalo-discount-code" },
  { name: "TrainPal", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782114026/trainpal-logo_lkwb0o.webp",               dealText: "10% Off Trains",   href: "/stores/trainpal-discount-code" },
  { name: "Expedia",  logo: "https://res.cloudinary.com/couponsbit/image/upload/v1783502778/Expedia-coupon-code_k8dosy.jpg",          dealText: "Up To 30% OFF",    href: "/stores/expedia-discount-code" },
];

const STORE_URL = "https://performance.gotrackier.com/click?campaign_id=3152&pub_id=1015";

export default function TravalaContent() {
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
              href={STORE_URL}
              target="_blank"
              rel="nofollow noopener noreferrer"
              onClick={() => setShowModal(false)}
              className="block w-full bg-[#056bfa] text-white font-black py-4 rounded-2xl mb-3 hover:bg-[#005f91] transition-colors"
            >
              Continue to Travala →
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
        {/* Section 1: Breadcrumb */}
        <div className="bg-white border-b border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl py-3.5">
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link href="/" className="text-[#056bfa] hover:underline">Home</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <Link href="/stores" className="text-[#056bfa] hover:underline">Stores</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <span className="text-black font-extrabold">Travala</span>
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
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#f0f0f0] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/travala-logo.webp" alt="Travala" width={112} height={112} className="w-full h-full object-contain" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Travala Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-60" />
                      </div>
                      <span className="text-black font-black text-sm">4.7</span>
                      <span className="text-gray-600 font-bold text-sm">(2.9k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-7 max-w-[400px] text-justify">
                      Book your next trip for less with a Travala promo code in Dec 2026. Verified offers include up to 65% off international flights, up to 55% off hotel bookings, and travel activities starting from just $3. Looking for a discount code? You can also find car rentals from $35, travel gift cards from $50, and savings on hotels, flights, tours, and experiences through regularly updated deals, helping you plan affordable trips worldwide.
                    </p>
                    <a
                      href={STORE_URL}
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
                    { icon: Tag, val: "8", label: "Coupons" },
                    { icon: Percent, val: "40%", label: "Max Off" },
                    { icon: Users, val: "1M+", label: "Properties" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg group bg-gradient-to-br from-[#056bfa] to-[#056bfa] flex items-center justify-center">

                  {/* Slide 1 */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8"
                    style={{ opacity: activeSlide === 0 ? 1 : 0 }}
                  >
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Top Hotel Deals</p>
                      <p className="text-6xl font-black">40%</p>
                      <p className="text-2xl font-bold mt-1">OFF Hotels</p>
                      <p className="text-sm opacity-80 mt-3">Save on 2.2M+ properties</p>
                    </a>
                  </div>

                  {/* Slide 2 */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8"
                    style={{ opacity: activeSlide === 1 ? 1 : 0 }}
                  >
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Crypto Rewards</p>
                      <p className="text-6xl font-black">EARN</p>
                      <p className="text-2xl font-bold mt-1">AVA Tokens</p>
                      <p className="text-sm opacity-80 mt-3">On every eligible booking</p>
                    </a>
                  </div>

                  {/* Slide 3 */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8"
                    style={{ opacity: activeSlide === 2 ? 1 : 0 }}
                  >
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">New Users</p>
                      <p className="text-6xl font-black">15%</p>
                      <p className="text-2xl font-bold mt-1">OFF First Booking</p>
                      <p className="text-sm opacity-80 mt-3">First-time user discount</p>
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
        <section className="hidden md:block bg-[#f5f5f5] py-5 border-y border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
              {[
                { icon: Star, title: "Top Deals", sub: "Best offers handpicked for you" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank, title: "Big Savings", sub: "Save more on every booking" },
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
                  <h2 className="text-2xl font-black text-black leading-tight">Travala Promo Codes & Offers</h2>
                  <p className="text-gray-500 font-bold text-sm tracking-wide mt-1">8 Coupons & Offers Available</p>
                </div>

                {TRAVALA_COUPONS.map((coupon) => (
                  <div key={coupon.id} id={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">

                        {/* LEFT OFFER BOX */}
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#056bfa] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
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
                              href={STORE_URL}
                              target="_blank"
                              rel="nofollow noopener noreferrer"
                              aria-label={`Get Travala deal: ${coupon.title}`}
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
    Why Book Your Travel With Travala?
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Travala can be an option for travelers looking for accommodation, flights, and flexible payment choices. Here are five reasons to explore the platform.
  </p>

  <div className="space-y-4 text-xs font-semibold text-[#2C2C40]">
    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        1. Hotel Choices Across Different Budgets
      </p>
      <p className="leading-relaxed">
        From budget accommodation to premium hotels and luxury resorts, travelers can explore different property types based on their destination and spending preferences.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        2. Cryptocurrency-Friendly Bookings
      </p>
      <p className="leading-relaxed">
        Travala is known for supporting cryptocurrency payments alongside conventional payment methods, making it particularly interesting for travelers who hold and use digital assets.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        3. Travel Bookings in One Place
      </p>
      <p className="leading-relaxed">
        The platform allows travelers to explore hotels, flights, and selected experiences without having to start their search across multiple travel websites.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        4. International Travel Options
      </p>
      <p className="leading-relaxed">
        Whether you're planning a trip within the USA or travelling overseas, Travala provides booking options for destinations around the world.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        5. Options for Different Travel Plans
      </p>
      <p className="leading-relaxed">
        From solo travel and business trips to romantic vacations and family holidays, you can explore accommodation and travel options for different types of journeys.
      </p>
    </div>
  </div>
</div>

                {/* Categories Card */}
                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                  <h3 className="text-black font-black text-lg mb-6">Top Categories</h3>
                  <div className="space-y-1">
                    {[
                      { icon: Plane, name: "Travel", count: "420+", color: "text-blue-500", href: "/categories/travel" },
                      { icon: Building2, name: "Hotels", count: "180+", color: "text-orange-500", href: "/categories/hotels" },
                      { icon: Laptop, name: "Electronics", count: "850+", color: "text-blue-500", href: "/categories/electronics" },
                      { icon: Zap, name: "Mobile & Telecom", count: "320+", color: "text-green-500", href: "/categories/mobile" },
                      { icon: ShoppingBag, name: "Fashion", count: "600+", color: "text-pink-500", href: "/categories/fashion" },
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
    Tips to Save More on Travala Bookings
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Travel savings aren't limited to promo codes. A few smart booking decisions can help you manage your vacation budget more effectively.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Compare accommodation options:</span>{" "}
      <span className="text-[#2C2C40]">
        Check different hotels and room types before making your final reservation.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Book strategically:</span>{" "}
      <span className="text-[#2C2C40]">
        Compare prices for different travel dates, as changing your dates may affect hotel and flight costs.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Look for seasonal promotions:</span>{" "}
      <span className="text-[#2C2C40]">
        Explore deals during holiday periods, travel campaigns, and promotional events.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Check booking inclusions:</span>{" "}
      <span className="text-[#2C2C40]">
        Compare breakfast, cancellation policies, taxes, resort fees, and other inclusions before choosing a hotel.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Explore payment options:</span>{" "}
      <span className="text-[#2C2C40]">
        Check whether your preferred payment method is eligible for any promotional benefit.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Consider reward opportunities:</span>{" "}
      <span className="text-[#2C2C40]">
        If you use supported cryptocurrencies, review Travala's eligible reward programs and payment benefits.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Check CouponsBit before booking:</span>{" "}
      <span className="text-[#2C2C40]">
        Browse available Travala promo codes and discounts before paying for your trip.
      </span>
    </li>
  </ul>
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
          Travala Promo Code, Coupon Codes &amp; Travel Deals
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Planning your next vacation and looking for a Travala promo code to save on travel bookings? From hotel stays and flights to vacation experiences, Travala makes it possible to explore and book travel services through an online platform that combines traditional travel booking with cryptocurrency payment options.
          </p>

          <p>
            Whether you&apos;re planning a weekend getaway, an international holiday, or a business trip, you can explore Travala deals and use a valid coupon code to reduce your travel expenses. With CouponsBit, discover available Travala promo codes, hotel deals, travel discounts, and booking offers before making your reservation.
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
          <td className="p-5 text-black font-black align-middle">International Flights Deal</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 65% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; select routes</td>
          <td className="p-5 text-gray-500 align-middle">Selected international flight bookings</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Worldwide Hotel Savings</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 55% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; select properties</td>
          <td className="p-5 text-gray-500 align-middle">Selected hotel bookings worldwide</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Hotel Promo & Voucher</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 40% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply promo/voucher code at checkout</td>
          <td className="p-5 text-gray-500 align-middle">Selected hotel bookings worldwide</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Multi-Category Travel Promo</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 20% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; eligible items only</td>
          <td className="p-5 text-gray-500 align-middle">Selected flights, hotels & activities</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Singapore Hotels & Storewide</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 10% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply code/referral on eligible bookings</td>
          <td className="p-5 text-gray-500 align-middle">Singapore hotels & eligible storewide bookings</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Seoul, Storewide & Select Offers</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 5% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; select exclusions apply</td>
          <td className="p-5 text-gray-500 align-middle">Seoul hotels/activities & selected bookings</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Bitcoin Prague 2026 Travel</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat $100 OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">Referral Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply referral code on qualifying trip</td>
          <td className="p-5 text-gray-500 align-middle">Eligible Bitcoin Prague 2026 travel</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">First Hotel Booking Gift</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Free Gift</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">First-Time Users</td>
          <td className="p-5 text-gray-500 align-middle">Complete first eligible hotel booking</td>
          <td className="p-5 text-gray-500 align-middle">First hotel reservation on Travala</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Tours, Cars & Gift Cards</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From $3 / $35 / $50</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Starting rates & denominations</td>
          <td className="p-5 text-gray-500 align-middle">Activities (from $3), rentals (from $35), gift cards (from $50)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                About Travala
              </h3>

              <p>
                Travala is an online travel booking platform that allows travelers to book hotels, flights, and other travel-related services across destinations worldwide. It combines a conventional travel booking experience with cryptocurrency-friendly payment options, making it an alternative for travelers who prefer flexibility in how they pay.
              </p>

              <p>
                The platform offers access to accommodation ranging from budget-friendly hotels to luxury properties, along with flight bookings and selected travel experiences. Travala is particularly known for integrating cryptocurrency payments into travel reservations, including support for digital assets alongside traditional payment options.
              </p>

              <p>
                For travelers looking to compare accommodation, plan international trips, or explore different payment methods, Travala offers a convenient way to organize travel bookings in one place.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Travala at a Glance
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Feature</th>
                      <th className="p-4 font-bold">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Brand</td>
                      <td className="p-4">Travala</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Category</td>
                      <td className="p-4">Online Travel Booking</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Main Services</td>
                      <td className="p-4">Hotels, flights and travel experiences</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Accommodation</td>
                      <td className="p-4">Hotels, resorts and other stays</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Destinations</td>
                      <td className="p-4">Global travel destinations</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Payment Options</td>
                      <td className="p-4">Traditional payment methods and supported cryptocurrencies</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Best For</td>
                      <td className="p-4">Leisure travellers, international travellers and crypto users</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Booking Purpose</td>
                      <td className="p-4">Holidays, business trips and accommodation bookings</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                What Can You Book on Travala?
              </h3>

              <p>
                Travala offers different travel booking categories, allowing users to plan several parts of their trip through one platform.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Booking Category</th>
                      <th className="p-4 font-bold">What You Can Explore</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Hotels</td>
                      <td className="p-4">Hotel stays across different destinations and budgets</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Resorts</td>
                      <td className="p-4">Leisure stays, luxury resorts and vacation properties</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Flights</td>
                      <td className="p-4">Domestic and international flight options</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Vacation Stays</td>
                      <td className="p-4">Accommodation for family trips, holidays and longer stays</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Travel Experiences</td>
                      <td className="p-4">Activities and experiences at selected destinations</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">City Breaks</td>
                      <td className="p-4">Hotels and travel options for short urban getaways</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">International Holidays</td>
                      <td className="p-4">Accommodation and travel options for overseas trips</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Availability, property types, flight options, and experiences depend on your selected destination and travel dates.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Travala Promo Codes &amp; Travel Deals on CouponsBit
              </h3>

              <p>
                Travel bookings can take a significant part of your vacation budget, especially when you&apos;re planning international trips, booking multiple nights, or travelling with family. Finding a valid Travala coupon code can help you reduce eligible booking expenses.
              </p>

              <p>
                On CouponsBit, you can explore Travala promo codes, hotel discounts, flight deals, and promotional offers before completing your reservation.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Offer Type</th>
                      <th className="p-4 font-bold">Potential Benefits</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Travala Promo Code</td>
                      <td className="p-4">Discounts on eligible travel bookings</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Hotel Deals</td>
                      <td className="p-4">Savings on selected accommodation</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Flight Offers</td>
                      <td className="p-4">Promotional prices on eligible flight bookings</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Seasonal Promotions</td>
                      <td className="p-4">Deals during holiday and travel seasons</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Limited-Time Discounts</td>
                      <td className="p-4">Short-duration promotional offers</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Travel Booking Deals</td>
                      <td className="p-4">Savings on selected travel reservations</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Cryptocurrency Rewards &amp; Benefits</td>
                      <td className="p-4">Eligible rewards or incentives, subject to platform terms</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Promotions may have restrictions on booking types, destinations, travel dates, payment methods, and minimum booking amounts. Check the applicable offer terms before making a reservation.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How Much Can You Save With a Travala Promo Code?
              </h3>

              <p>
                A discount on your travel booking can help you put more of your vacation budget toward activities, dining, transportation, or additional nights at your destination.
              </p>

              <p>
                Here&apos;s an example of how a promo code could reduce your eligible booking total.
              </p>

              <p>
                The following savings are illustrative and do not represent currently active Travala promotions.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Booking Amount</th>
                      <th className="p-4 font-bold">Discount</th>
                      <th className="p-4 font-bold">Savings</th>
                      <th className="p-4 font-bold">Final Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">$200</td>
                      <td className="p-4">5%</td>
                      <td className="p-4">$10</td>
                      <td className="p-4">$190</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">$500</td>
                      <td className="p-4">10%</td>
                      <td className="p-4">$50</td>
                      <td className="p-4">$450</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">$800</td>
                      <td className="p-4">10%</td>
                      <td className="p-4">$80</td>
                      <td className="p-4">$720</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">$1,200</td>
                      <td className="p-4">15%</td>
                      <td className="p-4">$180</td>
                      <td className="p-4">$1,020</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                For example, if your hotel reservation costs $800 and you apply an eligible 10% Travala promo code, you could save $80 and reduce your booking total to $720 before applicable taxes, fees, or exclusions.
              </p>

              <p>
                Actual savings depend on the coupon terms and the eligible booking amount.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Use a Travala Promo Code
              </h3>

              <p>
                Redeeming a Travala promo code is straightforward. Follow these steps to check whether your booking qualifies for a discount.
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Visit the Travala coupon page on CouponsBit.</li>
                <li>Browse the available promo codes, hotel deals, and travel offers.</li>
                <li>Select an offer that matches your booking requirements.</li>
                <li>Copy the Travala coupon code, if one is provided.</li>
                <li>Visit Travala&apos;s booking platform.</li>
                <li>Enter your destination, check-in and check-out dates, and number of guests.</li>
                <li>Browse available properties, flights, or other travel options and select your preferred booking.</li>
                <li>Proceed to checkout and enter your coupon code in the designated promo code field, if available.</li>
                <li>Confirm that the discount has been applied to your booking.</li>
                <li>Complete the reservation using your preferred eligible payment method.</li>
              </ol>

              <p>
                If a coupon doesn&apos;t work, check its expiry date, minimum booking value, eligible travel services, payment restrictions, and other terms.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Travala Promo Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                1. What is Travala?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Travala is an online travel booking platform where users can book hotels, flights, and selected travel experiences. It also supports cryptocurrency payments alongside traditional payment options.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                2. Does Travala offer promo codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Travala may offer promotional discounts, travel deals, and booking offers from time to time. You can check CouponsBit for available Travala promo codes and eligible deals.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                3. Can I use a Travala coupon code for hotel bookings?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Some promotional codes may apply to eligible hotel reservations, depending on their terms and conditions. Check the coupon details to confirm whether your selected property and booking dates qualify.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                4. Can I book flights on Travala?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes, Travala offers flight booking options for selected domestic and international routes. Flight availability, fares, baggage allowance, and booking conditions depend on the airline and itinerary.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                5. Does Travala accept cryptocurrency?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Travala supports several cryptocurrency payment options, in addition to traditional payment methods. Supported currencies and payment availability may change, so check the platform at the time of booking.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                6. Can I earn rewards through Travala?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Travala has offered reward and loyalty benefits through its ecosystem. Eligibility, reward rates, payment requirements, and redemption rules depend on the applicable program terms.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                7. Can I cancel my Travala booking?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Cancellation policies depend on the hotel, flight, travel service, and fare or reservation conditions. Some bookings may be refundable, while others may be non-refundable or subject to cancellation fees.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                8. How can I find the latest Travala discount codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Visit CouponsBit&apos;s Travala coupon page to explore available discount codes, promo offers, travel deals, and savings opportunities before completing your booking.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Book Your Next Trip With Travala &amp; Save With CouponsBit
          </h3>

          <p>
            Whether you&apos;re planning a relaxing hotel stay, a city getaway, a family vacation, or an international adventure, Travala offers travel booking options to help you organize your trip.
          </p>

          <p>
            Compare accommodation, explore flight options, review payment methods, and check booking conditions before confirming your reservation. To make your travel budget go further, browse CouponsBit for the latest Travala promo codes, coupon codes, hotel deals, flight offers, and travel discounts.
          </p>

          <p>
            Find an eligible offer, apply your discount, and save more for the experiences that make your trip memorable.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f6f8] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Travala Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Travala Coupons", "Hotel Deals", "Flight Offers", "Crypto Travel Booking", "Vacation Stays", "International Holidays", "CouponsBit Home"].map(tag => (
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
