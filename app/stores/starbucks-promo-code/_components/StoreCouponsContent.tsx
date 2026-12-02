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
  BookOpen,
  CheckCircle,
  X,
  Tv,
  Plane,
  Code,
  Zap,
  LayoutGrid,
  ShoppingBag,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, STARBUCKS_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Subway",    logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787295215/subway-logo_eosuh6.webp",              dealText: "Up To 20% OFF",         href: "/stores/subway-discount-code" },
  { name: "DoorDash",  logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002074/doordash-logo_pjyf0k.webp", dealText: "Free Delivery Deal",   href: "/stores/doordash-promo-code" },
  { name: "Grubhub",   logo: "https://res.cloudinary.com/couponsbit/image/upload/v1788868873/grubhub-logo_zzagn2.webp",             dealText: "Save $10+ Orders",      href: "/stores/grubhub-promo-code" },
  { name: "Instacart", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1788868873/instacart-logo_yhmlhq.webp",           dealText: "Save $20 + Free Delivery", href: "/stores/instacart-promo-code" },
  { name: "Papa Johns",logo: "https://res.cloudinary.com/couponsbit/image/upload/v1788868873/papa-johns_zqsir3.webp",               dealText: "25% OFF Your Order",    href: "/stores/papajohns-promo-code" },
  { name: "Postmates", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1790238446/postmates-logo_lfkxjl.webp",           dealText: "Free Delivery + Deals", href: "/stores/postmates-promo-code" },
];

const STORE_URL = "https://www.starbucks.com";

export default function StarbucksCouponsContent() {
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
              Continue to Starbucks →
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
              <span className="text-black font-extrabold">Starbucks</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796107716/starbucks-logo.webp" alt="Starbucks" width={112} height={112} className="w-full h-full object-contain" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Starbucks Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-80" />
                      </div>
                      <span className="text-black font-black text-sm">4.8</span>
                      <span className="text-gray-600 font-bold text-sm">(12k+ Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-7 max-w-[400px] text-justify">
                      Starbucks Promo Code shoppers can find fresh savings with up to 50% off selected items and 20% off holiday merchandise. Explore bestselling drinks from ₹325, coffee beverages from ₹194, and seasonal Starbucks products while enjoying verified deals in Dec 2026. I recommend checking these hand-picked offers before ordering to find the best value across drinks, food, and merchandise. Starbucks Deals also include Rewards benefits like bonus Stars and free birthday drinks, helping regular customers unlock more perks with every purchase.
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
                    { icon: Percent, val: "20%", label: "Max Off" },
                    { icon: Users, val: "30M+", label: "Members" },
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
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Birthday Reward</p>
                      <p className="text-6xl font-black">FREE</p>
                      <p className="text-2xl font-bold mt-1">Drink on Birthday</p>
                      <p className="text-sm opacity-80 mt-3">For all Starbucks Rewards members</p>
                    </a>
                  </div>

                  {/* Slide 2 */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8"
                    style={{ opacity: activeSlide === 1 ? 1 : 0 }}
                  >
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Double Star Days</p>
                      <p className="text-6xl font-black">EARN</p>
                      <p className="text-2xl font-bold mt-1">2X Stars</p>
                      <p className="text-sm opacity-80 mt-3">On eligible purchases during promotions</p>
                    </a>
                  </div>

                  {/* Slide 3 */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8"
                    style={{ opacity: activeSlide === 2 ? 1 : 0 }}
                  >
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Starbucks Rewards</p>
                      <p className="text-6xl font-black">SAVE</p>
                      <p className="text-2xl font-bold mt-1">20% With Rewards</p>
                      <p className="text-sm opacity-80 mt-3">Earn and redeem Stars for savings</p>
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
                  <h2 className="text-2xl font-black text-black leading-tight">Starbucks Promo Codes & Offers</h2>
                  <p className="text-gray-500 font-bold text-sm tracking-wide mt-1">8 Coupons & Offers Available</p>
                </div>

                {STARBUCKS_COUPONS.map((coupon) => (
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
                              aria-label={`Get Starbucks deal: ${coupon.title}`}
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

                <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Why Choose Starbucks?
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Starbucks has built its reputation around coffee, customised beverages, and convenient café experiences. Here are five reasons customers continue to visit the brand.
  </p>

  <div className="space-y-4 text-xs font-semibold text-[#2C2C40]">
    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        1. Wide Variety of Coffee Choices
      </p>
      <p className="leading-relaxed">
        Whether you prefer strong espresso, smooth brewed coffee, or creamy milk-based beverages, Starbucks offers different options to match your taste.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        2. Customisable Beverages
      </p>
      <p className="leading-relaxed">
        You can personalise selected drinks by choosing milk alternatives, espresso shots, syrups, toppings, and other available modifications.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        3. Seasonal Drinks and Limited-Time Menus
      </p>
      <p className="leading-relaxed">
        Starbucks regularly introduces seasonal beverages and food options, giving customers something new to explore throughout the year.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        4. Food Alongside Your Coffee
      </p>
      <p className="leading-relaxed">
        From breakfast sandwiches to bakery favourites, Starbucks offers food options that complement its beverage menu.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        5. Starbucks Rewards
      </p>
      <p className="leading-relaxed">
        Eligible customers can join Starbucks Rewards in the US to earn Stars on qualifying purchases and redeem rewards according to the programme's current terms.
      </p>
    </div>
  </div>
</div>

                {/* Categories Card */}
                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                  <h3 className="text-black font-black text-lg mb-6">Top Categories</h3>
                  <div className="space-y-1">
                    {[
                      { icon: Laptop, name: "Electronics", count: "850+", color: "text-blue-500", href: "/categories/electronics" },
                      { icon: Tv, name: "Entertainment", count: "210+", color: "text-purple-500", href: "/categories/entertainment" },
                      { icon: Plane, name: "Travel", count: "180+", color: "text-sky-500", href: "/categories/travel" },
                      { icon: Code, name: "Software & Digital", count: "300+", color: "text-violet-500", href: "/categories/software" },
                      { icon: Zap, name: "Mobile & Telecom", count: "320+", color: "text-green-500", href: "/categories/mobile" }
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
    Tips to Save More at Starbucks
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    If Starbucks is part of your regular coffee routine, a few simple habits can help you get more value from your purchases.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Join Starbucks Rewards:</span>{" "}
      <span className="text-[#2C2C40]">
        Eligible US customers can earn Stars on qualifying purchases and redeem them for available rewards.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Check app-exclusive offers:</span>{" "}
      <span className="text-[#2C2C40]">
        Look for personalised promotions and deals displayed in the Starbucks app.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Explore seasonal promotions:</span>{" "}
      <span className="text-[#2C2C40]">
        Keep an eye out for limited-time beverage and food offers.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Compare drink sizes:</span>{" "}
      <span className="text-[#2C2C40]">
        Choose a size that suits your consumption rather than paying for more than you need.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Look for eligible combo deals:</span>{" "}
      <span className="text-[#2C2C40]">
        Check whether selected food and beverage combinations offer better value.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Check packaged coffee offers:</span>{" "}
      <span className="text-[#2C2C40]">
        If you enjoy brewing coffee at home, compare available deals on Starbucks packaged products.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Visit CouponsBit before ordering:</span>{" "}
      <span className="text-[#2C2C40]">
        Browse available Starbucks coupon codes and promotional offers before checkout.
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
          Starbucks Promo Code, Coupon Codes &amp; Coffee Deals
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Looking for a Starbucks promo code to save on your favourite coffee, refreshing beverages, or snacks? Whether you enjoy a classic Caffè Latte, a refreshing Frappuccino, or a quick breakfast with your morning coffee, Starbucks offers a wide range of drinks and food options for different tastes.
          </p>

          <p>
            From handcrafted espresso beverages to seasonal favourites and ready-to-eat snacks, there&apos;s something for every coffee lover. With CouponsBit, you can explore available Starbucks coupon codes, promotional offers, and deals before placing your order or visiting a participating store.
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
          <td className="p-5 text-black font-black align-middle">Menu & Merchandise Sale</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 50% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; select items only</td>
          <td className="p-5 text-gray-500 align-middle">Selected Starbucks menu items & merchandise</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Holiday Merchandise Deal</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 20% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; eligible seasonal items</td>
          <td className="p-5 text-gray-500 align-middle">Eligible Starbucks holiday merchandise</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Bestselling Drinks</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From ₹325</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; selected beverages</td>
          <td className="p-5 text-gray-500 align-middle">Selected bestselling Starbucks drinks</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Coffee & Non-Veg Menu</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From ₹194</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; selected menu items</td>
          <td className="p-5 text-gray-500 align-middle">Selected coffee beverages & non-veg items</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Starbucks Rewards & Reloads</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Stars / Up to 25 Bonus</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">Rewards Members</td>
          <td className="p-5 text-gray-500 align-middle">Earn Stars on café spend; up to 25 bonus on card reloads</td>
          <td className="p-5 text-gray-500 align-middle">Participating cafés & digital card reloads</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Monthly Mod Monday & Birthday</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Free Mod / Free Drink</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">Rewards Members</td>
          <td className="p-5 text-gray-500 align-middle">1 free customization/month; 1 free drink on birthday</td>
          <td className="p-5 text-gray-500 align-middle">Eligible drink customizations & birthday drinks</td>
        </tr>
        <tr className="hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Bearista & Cake Pop Merch</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">$9.95 / $49.95 / $69.95</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users (US)</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; while stocks last</td>
          <td className="p-5 text-gray-500 align-middle">Bearista™ Hoodie ($69.95), Crewneck ($49.95), Sticker Set ($9.95)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                About Starbucks
              </h3>

              <p>
                Starbucks is an American coffeehouse chain known for its specialty coffee, handcrafted beverages, and café experience. Founded in 1971 in Seattle, Washington, the company has grown into one of the world&apos;s most recognised coffee brands.
              </p>

              <p>
                Starbucks serves a variety of coffee-based drinks, teas, cold beverages, bakery items, sandwiches, and snacks. Its menu includes familiar favourites such as Caffè Americano, Cappuccino, Caffè Latte, Cold Brew, and Frappuccino blended beverages.
              </p>

              <p>
                The brand is also known for seasonal drinks, customised beverages, and its Starbucks Rewards loyalty programme, which allows eligible members to earn rewards through qualifying purchases.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Starbucks at a Glance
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
                      <td className="p-4">Starbucks</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Founded</td>
                      <td className="p-4">1971</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Headquarters</td>
                      <td className="p-4">Seattle, Washington, USA</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Industry</td>
                      <td className="p-4">Coffeehouses &amp; Food and Beverage</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Main Products</td>
                      <td className="p-4">Coffee, tea, cold drinks, food and snacks</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Popular Drinks</td>
                      <td className="p-4">Latte, Cappuccino, Americano, Cold Brew and Frappuccino</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Store Experience</td>
                      <td className="p-4">Café dining, takeaway and mobile ordering</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Loyalty Programme</td>
                      <td className="p-4">Starbucks Rewards</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Target Market</td>
                      <td className="p-4">Coffee lovers and café customers</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                What Can You Order at Starbucks?
              </h3>

              <p>
                Starbucks offers more than just regular coffee. Its menu includes hot beverages, iced drinks, blended refreshments, food, and packaged coffee products.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Menu Category</th>
                      <th className="p-4 font-bold">Popular Options</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Espresso Drinks</td>
                      <td className="p-4">Caffè Latte, Cappuccino, Americano and Flat White</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Brewed Coffee</td>
                      <td className="p-4">Pike Place Roast and other brewed coffee selections</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Cold Coffee</td>
                      <td className="p-4">Cold Brew, Iced Coffee and Iced Espresso</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Frappuccino</td>
                      <td className="p-4">Coffee-based and crème-based blended beverages</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Tea &amp; Refreshers</td>
                      <td className="p-4">Iced teas, tea lattes and Starbucks Refreshers</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Bakery</td>
                      <td className="p-4">Croissants, muffins, cookies and pastries</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Breakfast</td>
                      <td className="p-4">Breakfast sandwiches, wraps and selected bakery items</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Lunch &amp; Snacks</td>
                      <td className="p-4">Sandwiches, protein boxes and other available food options</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">At-Home Coffee</td>
                      <td className="p-4">Starbucks packaged coffee, K-Cup pods and selected coffee products</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Menu items and availability can vary by Starbucks location and season.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Starbucks Promo Codes &amp; Deals on CouponsBit
              </h3>

              <p>
                Your regular coffee routine can become more affordable when you find the right promotional offer. Before placing an order or purchasing eligible Starbucks products, check CouponsBit for available Starbucks promo codes, coupon offers, and deals.
              </p>

              <p>
                Depending on the current campaign, you may find promotions on beverages, food items, packaged coffee, or selected orders.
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
                      <td className="p-4 font-semibold">Starbucks Promo Code</td>
                      <td className="p-4">Discounts on eligible purchases</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Starbucks Coupon Code</td>
                      <td className="p-4">Savings on selected drinks or food items</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Buy One Get One Offers</td>
                      <td className="p-4">Promotional deals on selected beverages</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Seasonal Promotions</td>
                      <td className="p-4">Special offers during holidays and seasonal campaigns</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Food &amp; Beverage Combos</td>
                      <td className="p-4">Deals on selected drinks and food combinations</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Starbucks Rewards</td>
                      <td className="p-4">Points and eligible redemption benefits</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Packaged Coffee Deals</td>
                      <td className="p-4">Discounts on selected coffee products</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Limited-Time Offers</td>
                      <td className="p-4">Short-duration promotional savings</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Offer availability and redemption conditions may differ by location, ordering channel, product, and customer eligibility. Check the terms before making a purchase.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How Much Can You Save With a Starbucks Promo Code?
              </h3>

              <p>
                Even a small discount can make a difference when you regularly purchase coffee or order multiple beverages. Here&apos;s an example of how a percentage-based coupon could reduce your bill.
              </p>

              <p>
                The following figures are illustrative calculations, not confirmed active Starbucks offers.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Order Amount</th>
                      <th className="p-4 font-bold">Discount</th>
                      <th className="p-4 font-bold">Savings</th>
                      <th className="p-4 font-bold">Final Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">$10</td>
                      <td className="p-4">10%</td>
                      <td className="p-4">$1</td>
                      <td className="p-4">$9</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">$20</td>
                      <td className="p-4">15%</td>
                      <td className="p-4">$3</td>
                      <td className="p-4">$17</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">$30</td>
                      <td className="p-4">10%</td>
                      <td className="p-4">$3</td>
                      <td className="p-4">$27</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">$50</td>
                      <td className="p-4">20%</td>
                      <td className="p-4">$10</td>
                      <td className="p-4">$40</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                For example, if your eligible Starbucks order totals $30 and you apply a valid 10% promo code, you could save $3 and pay $27 before applicable taxes.
              </p>

              <p>
                Actual savings depend on the offer&apos;s conditions and eligible products.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Use a Starbucks Promo Code
              </h3>

              <p>
                Follow these steps to apply an available Starbucks coupon code:
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Visit the Starbucks coupon page on CouponsBit.</li>
                <li>Browse the available promo codes, discounts, and deals.</li>
                <li>Choose an offer that matches your intended purchase.</li>
                <li>Copy the coupon code, if one is provided.</li>
                <li>Visit the official Starbucks website, app, or eligible participating retailer.</li>
                <li>Select your preferred beverages, food items, or products.</li>
                <li>Add the items to your order or shopping cart.</li>
                <li>Proceed to checkout and look for the promotional code field, if available.</li>
                <li>Enter your copied code and apply it.</li>
                <li>Check that the discount has been reflected in your total before completing payment.</li>
              </ol>

              <p>
                Some Starbucks promotions are redeemed through the app or Rewards account rather than a traditional coupon code. Follow the specific redemption instructions displayed with the offer.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Starbucks Promo Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                1. Does Starbucks offer promo codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Starbucks runs promotional campaigns and may offer discounts on selected drinks, food items, and products. Some promotions are available through the Starbucks app or Rewards programme, while others may be offered through participating retailers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                2. How can I find Starbucks coupon codes in the USA?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can visit CouponsBit&apos;s Starbucks coupon page to check available promo codes, discounts, and promotional offers for US shoppers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                3. Does Starbucks have a loyalty programme?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Starbucks Rewards is the brand&apos;s loyalty programme in the US. Eligible members can earn Stars on qualifying purchases and redeem them for available rewards under the programme&apos;s terms.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                4. Can I use a Starbucks promo code in the mobile app?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Some promotions can be redeemed through the Starbucks app, while others may require a specific ordering channel or payment method. Check the offer&apos;s instructions before placing your order.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                5. Does Starbucks offer Buy One Get One deals?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Starbucks occasionally runs Buy One Get One promotions or similar beverage offers. These are generally limited-time deals and may have restrictions on participating stores, drinks, and redemption periods.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                6. What are the most popular Starbucks drinks?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Popular choices include Caffè Latte, Cappuccino, Caffè Americano, Cold Brew, Iced Coffee, and Frappuccino beverages. Availability and customer favourites may vary by location.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                7. Can I use multiple Starbucks coupon codes on one order?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The ability to combine promotions depends on the offer terms and Starbucks&apos; redemption rules. Some discounts cannot be combined with other promotions or rewards.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                8. Why is my Starbucks promo code not working?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Your code may have expired, may not apply to the selected items, or may require a particular store, ordering method, payment option, or Rewards membership. Review the promotion&apos;s conditions before trying again.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Enjoy Your Starbucks Favourites &amp; Save With CouponsBit
          </h3>

          <p>
            Whether you&apos;re grabbing your morning Caffè Latte, enjoying an afternoon Cold Brew, or trying a seasonal Frappuccino, Starbucks offers plenty of choices for coffee and café lovers.
          </p>

          <p>
            Before placing your next order, explore CouponsBit for the latest Starbucks promo codes, coupon codes, coffee deals, and promotional offers. Compare available discounts, check redemption conditions, and make the most of eligible savings on your favourite Starbucks purchases.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f6f8] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Starbucks Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Starbucks Coupons", "Coffee Deals", "Frappuccino Offers", "Starbucks Rewards", "BOGO Drinks", "Breakfast Combos", "CouponsBit Home"].map(tag => (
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
