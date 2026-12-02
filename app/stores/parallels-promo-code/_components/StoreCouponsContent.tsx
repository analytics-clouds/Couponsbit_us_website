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
  Gamepad2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, PARALLELS_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "GamsGo",         logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787739252/gamesgo-logo_xo1xw9.webp",          dealText: "Save Up to 85%",  href: "/stores/gamsgo-discount-code" },
  { name: "Envato Elements", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1781775923/envato-coupon-code_rhfnbt.webp",   dealText: "Up to 50% OFF",   href: "/stores/envato-elements-discount-code" },
  { name: "Hostinger",      logo: "https://res.cloudinary.com/couponsbit/image/upload/v1785130842/hostinger-logo_m9ubvs.webp",         dealText: "Up To 80% OFF",   href: "/stores/hostinger-discount-code" },
  { name: "Bluehost",       logo: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/bluehost-coupon-code_j8pvdt.webp",   dealText: "Up to 69% OFF",   href: "/stores/bluehost-discount-code" },
  { name: "Krisp.AI",       logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782730730/krisp-logo_ajv3iv.webp",             dealText: "Save 50% OFF",    href: "/stores/krisp-discount-code" },
  { name: "Openart.AI",     logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782288848/emergent-coupon-code_oeaxoh_aeoxm7.webp", dealText: "Up to 27% OFF", href: "/stores/openart-discount-code" },
];

const STORE_URL = "https://www.parallels.com";

export default function ParallelsCouponsContent() {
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
              Continue to Parallels →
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
              <span className="text-black font-extrabold">Parallels</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/Parallels-logo.webp" alt="Parallels" width={112} height={112} className="w-full h-full object-contain" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Parallels Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-60" />
                      </div>
                      <span className="text-black font-black text-sm">4.7</span>
                      <span className="text-gray-600 font-bold text-sm">(3.2k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-7 max-w-[400px] text-justify">
                      Parallels Promo Code helps users cut software costs with offers like 50% off Desktop Software and 59% off eligible upgrades. Shop Parallels Desktop plans, Standard, Pro, Business Editions, and Toolbox options for running Windows apps on Mac devices. These verified codes and hand-picked deals are working in Dec 2026, with options starting at INR 4,499.50 per year. The Parallels Discount Code collection gives professionals, students, and Mac users more ways to save while choosing the right virtualization solution. Check eligibility before completing your purchase for accurate savings.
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
                    { icon: Users, val: "1M+", label: "Users" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg group bg-gradient-to-br from-[#cc0000] to-[#990000] flex items-center justify-center">

                  {/* Slide 1 */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8"
                    style={{ opacity: activeSlide === 0 ? 1 : 0 }}
                  >
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Limited Time Offer</p>
                      <p className="text-6xl font-black">40%</p>
                      <p className="text-2xl font-bold mt-1">OFF Parallels Desktop</p>
                      <p className="text-sm opacity-80 mt-3">Annual subscription deal</p>
                    </a>
                  </div>

                  {/* Slide 2 */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8"
                    style={{ opacity: activeSlide === 1 ? 1 : 0 }}
                  >
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Student Deal</p>
                      <p className="text-6xl font-black">50%</p>
                      <p className="text-2xl font-bold mt-1">OFF for Students</p>
                      <p className="text-sm opacity-80 mt-3">Verified academic discount</p>
                    </a>
                  </div>

                  {/* Slide 3 */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8"
                    style={{ opacity: activeSlide === 2 ? 1 : 0 }}
                  >
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Free Trial</p>
                      <p className="text-6xl font-black">14</p>
                      <p className="text-2xl font-bold mt-1">Days Free Trial</p>
                      <p className="text-sm opacity-80 mt-3">New users — no commitment</p>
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
                { icon: PiggyBank, title: "Big Savings", sub: "Save more on every purchase" },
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
                  <h2 className="text-2xl font-black text-black leading-tight">Parallels Promo Codes & Offers</h2>
                  <p className="text-gray-500 font-bold text-sm tracking-wide mt-1">8 Coupons & Offers Available</p>
                </div>

                {PARALLELS_COUPONS.map((coupon) => (
                  <div key={coupon.id} id={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">

                        {/* LEFT OFFER BOX */}
                        <div className="relative w-[90px] sm:w-[160px] bg-[#056bfa] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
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
                              aria-label={`Get Parallels deal: ${coupon.title}`}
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
    Why Choose Parallels?
  </h3>

  <div className="space-y-2 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    <p>
      If you regularly switch between operating systems or need software that isn't available natively on your device, Parallels can offer a practical solution.
    </p>
    <p>
      Here are five reasons to explore its products.
    </p>
  </div>

  <div className="space-y-4 text-xs font-semibold text-[#2C2C40]">
    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        1. Run Windows on a Mac
      </p>
      <p className="leading-relaxed">
        Parallels Desktop allows users with compatible Macs to run Windows applications without having to switch between separate computers.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        2. Work Across Different Operating Systems
      </p>
      <p className="leading-relaxed">
        You can access supported operating systems within a virtual environment, making it easier to use applications designed for different platforms.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        3. Useful for Developers and Professionals
      </p>
      <p className="leading-relaxed">
        Developers can use virtual machines to test applications, work with different environments, and manage software compatibility.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        4. Productivity and Workflow Tools
      </p>
      <p className="leading-relaxed">
        Depending on the product and edition, Parallels offers features that help users organise applications, access remote desktops, and manage computing tasks.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        5. Solutions for Individuals and Businesses
      </p>
      <p className="leading-relaxed">
        From personal Mac users to larger organisations, Parallels provides different products and editions for varied computing requirements.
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
                      { icon: Gamepad2, name: "Gaming", count: "150+", color: "text-green-500", href: "/categories/gaming" },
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
    Tips to Save More on Parallels Software
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Want to get better value from your software purchase? Keep these suggestions in mind before choosing a Parallels plan.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Choose the right edition:</span>{" "}
      <span className="text-[#2C2C40]">
        Compare Standard, Pro, and Business features to avoid paying for tools you don't need.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Compare subscription durations:</span>{" "}
      <span className="text-[#2C2C40]">
        Review monthly and annual billing options where available.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Check upgrade eligibility:</span>{" "}
      <span className="text-[#2C2C40]">
        Existing customers should review whether they qualify for upgrade pricing.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Look for seasonal deals:</span>{" "}
      <span className="text-[#2C2C40]">
        Check for special promotions during Black Friday, Cyber Monday, and other major shopping events.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Review renewal terms:</span>{" "}
      <span className="text-[#2C2C40]">
        Understand automatic renewal settings and subscription conditions before purchasing.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Check compatibility:</span>{" "}
      <span className="text-[#2C2C40]">
        Make sure the software supports your Mac model, processor, and operating system.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Visit CouponsBit before checkout:</span>{" "}
      <span className="text-[#2C2C40]">
        Explore available Parallels coupon codes and promo offers to find an eligible discount.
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
            <h2 className="text-2xl font-black text-black mb-10">More Stores You&apos;ll Love</h2>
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
          Parallels Coupon Code, Promo Codes &amp; Software Deals
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Looking for a Parallels coupon code to save on virtualization software for your computer? Whether you want to run Windows applications on a Mac, access multiple operating systems, or use business software across different platforms, Parallels offers tools designed to make cross-platform computing easier.
          </p>

          <p>
            With CouponsBit, you can explore available Parallels promo codes, software discounts, and subscription offers before purchasing. Compare eligible deals and find ways to save on the software that fits your personal or professional requirements.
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
          <td className="p-5 text-black font-black align-middle">Edition Upgrades Deal</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 59% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">Existing Users</td>
          <td className="p-5 text-gray-500 align-middle">59% off Standard upgrade; 53% off Pro upgrade</td>
          <td className="p-5 text-gray-500 align-middle">Parallels Desktop Standard & Pro upgrades</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Parallels Desktop Annual Deal</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 50% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">₹4,499.50/yr (down from ₹8,999); limited time</td>
          <td className="p-5 text-gray-500 align-middle">Parallels Desktop & eligible products</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Student 1-Year License</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 50% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">Students</td>
          <td className="p-5 text-gray-500 align-middle">Valid student status; 1-year subscription</td>
          <td className="p-5 text-gray-500 align-middle">Parallels Desktop 1-year license</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Purchase Discount Code</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 45% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply discount code at checkout</td>
          <td className="p-5 text-gray-500 align-middle">Eligible Parallels products</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Orders, Software & Editions</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 35% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply code on eligible plans & editions</td>
          <td className="p-5 text-gray-500 align-middle">Standard, Pro & Business editions; software</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Checkout Coupon</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 30% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply coupon code at checkout</td>
          <td className="p-5 text-gray-500 align-middle">Eligible Parallels purchases</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Order Voucher Code</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 23% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply voucher code at checkout</td>
          <td className="p-5 text-gray-500 align-middle">Eligible Parallels orders</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Extra Order Discount</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Extra 10% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; eligible orders only</td>
          <td className="p-5 text-gray-500 align-middle">Eligible Parallels orders</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Cashback Offer</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 11% Cashback</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; eligible purchases</td>
          <td className="p-5 text-gray-500 align-middle">Eligible Parallels purchases</td>
        </tr>
        <tr className="hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Parallels Toolbox</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Only $24.99/yr</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Annual subscription pricing</td>
          <td className="p-5 text-gray-500 align-middle">Parallels Toolbox for Mac & Windows</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                About Parallels
              </h3>

              <p>
                Parallels is a software company known for developing virtualization and cross-platform computing solutions. Its best-known product, Parallels Desktop, allows Mac users to run Windows and other operating systems alongside macOS without needing to restart their computers.
              </p>

              <p>
                The software is particularly useful for people who rely on Windows-only applications but prefer using a Mac. It is popular among developers, designers, students, business professionals, and everyday users who need access to applications across different operating systems.
              </p>

              <p>
                Beyond Parallels Desktop, the company offers remote access and virtualisation solutions for businesses and individuals, helping users work across devices and operating environments.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Parallels at a Glance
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
                      <td className="p-4">Parallels</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Industry</td>
                      <td className="p-4">Software &amp; Virtualization</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Best-Known Product</td>
                      <td className="p-4">Parallels Desktop</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Main Purpose</td>
                      <td className="p-4">Run multiple operating systems on supported devices</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Popular Use</td>
                      <td className="p-4">Running Windows on Mac</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Other Solutions</td>
                      <td className="p-4">Remote access and business virtualization tools</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Target Audience</td>
                      <td className="p-4">Individuals, students, developers and businesses</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Subscription Options</td>
                      <td className="p-4">Plans vary by product and edition</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                What Can You Get With Parallels?
              </h3>

              <p>
                Parallels offers software solutions for different computing requirements. Its products are designed to help individuals and businesses access applications, operating systems, and remote desktops more conveniently.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Product or Solution</th>
                      <th className="p-4 font-bold">What It Does</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Parallels Desktop for Mac</td>
                      <td className="p-4">Runs Windows and other supported operating systems on a Mac</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Parallels Desktop Business Edition</td>
                      <td className="p-4">Provides additional management and deployment features for organisations</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Parallels Desktop Pro Edition</td>
                      <td className="p-4">Offers advanced tools for developers and power users</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Parallels Access</td>
                      <td className="p-4">Provides remote access to computers and applications from supported devices</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Parallels RAS</td>
                      <td className="p-4">Helps businesses deliver virtual applications and desktops</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Parallels Toolbox</td>
                      <td className="p-4">Offers a collection of utilities for everyday computer tasks</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Product availability, features, and compatibility depend on the selected edition and operating system.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Parallels Coupon Codes &amp; Software Deals on CouponsBit
              </h3>

              <p>
                Software subscriptions can become an ongoing expense, particularly if you need advanced features or multiple licences. A valid Parallels coupon code can help reduce the cost of eligible purchases.
              </p>

              <p>
                Before purchasing a subscription or renewing your plan, check CouponsBit for available Parallels promo codes, software discounts, and special offers.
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
                      <td className="p-4 font-semibold">Parallels Coupon Code</td>
                      <td className="p-4">Discounts on eligible software purchases</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Parallels Promo Code</td>
                      <td className="p-4">Promotional savings on selected plans</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Subscription Offers</td>
                      <td className="p-4">Deals on eligible subscription packages</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Annual Plan Discounts</td>
                      <td className="p-4">Potential savings on qualifying annual subscriptions</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Student Offers</td>
                      <td className="p-4">Special pricing for eligible students, where available</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Business Offers</td>
                      <td className="p-4">Promotional pricing on selected business licences</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Renewal Deals</td>
                      <td className="p-4">Offers for eligible subscription renewals</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Seasonal Promotions</td>
                      <td className="p-4">Discounts during selected shopping events</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Promotional availability can vary by product, subscription duration, customer eligibility, and region. Always review the offer conditions before completing your purchase.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How Much Can You Save With a Parallels Promo Code?
              </h3>

              <p>
                A software discount can make a difference when purchasing a new subscription or choosing an eligible plan for a longer period.
              </p>

              <p>
                Here is an example of how different discount percentages could affect your purchase.
              </p>

              <p>
                The following calculations are illustrative and do not represent confirmed active Parallels offers or actual product prices.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Purchase Amount</th>
                      <th className="p-4 font-bold">Discount</th>
                      <th className="p-4 font-bold">Savings</th>
                      <th className="p-4 font-bold">Final Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">$50</td>
                      <td className="p-4">10%</td>
                      <td className="p-4">$5</td>
                      <td className="p-4">$45</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">$100</td>
                      <td className="p-4">15%</td>
                      <td className="p-4">$15</td>
                      <td className="p-4">$85</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">$150</td>
                      <td className="p-4">20%</td>
                      <td className="p-4">$30</td>
                      <td className="p-4">$120</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">$200</td>
                      <td className="p-4">25%</td>
                      <td className="p-4">$50</td>
                      <td className="p-4">$150</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                For example, if your eligible Parallels purchase totals $150 and you apply a valid 20% discount code, you could save $30 and pay $120 before applicable taxes.
              </p>

              <p>
                Your actual savings will depend on the coupon&apos;s terms, product eligibility, and subscription type.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Use a Parallels Coupon Code
              </h3>

              <p>
                Follow these steps to apply an available Parallels promo code:
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Visit the Parallels coupon page on CouponsBit.</li>
                <li>Browse the available software discounts and promotional codes.</li>
                <li>Select an offer that matches the product or subscription you want.</li>
                <li>Copy the coupon code, if one is provided.</li>
                <li>Visit the official Parallels website.</li>
                <li>Choose your preferred product, edition, or subscription plan.</li>
                <li>Add the selected product to your cart or proceed to checkout.</li>
                <li>Look for the promo code or discount code field.</li>
                <li>Paste your copied code and apply it.</li>
                <li>Check that the discount has been reflected in your order total before completing payment.</li>
              </ol>

              <p>
                If your code doesn&apos;t work, check its expiry date, eligible products, subscription conditions, and regional restrictions.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Parallels Coupon Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                1. What is Parallels used for?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Parallels develops software that helps users run different operating systems and access applications across devices. Its best-known product, Parallels Desktop, allows compatible Mac users to run Windows and Windows applications alongside macOS.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                2. Does Parallels offer coupon codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Parallels may offer promotional discounts, subscription deals, and special pricing on selected products. Check CouponsBit for available Parallels coupon codes before purchasing.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                3. Can I run Windows on my Mac using Parallels?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Parallels Desktop allows compatible Mac computers to run Windows in a virtual machine. Compatibility and installation requirements depend on your Mac model and the Windows version.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                4. Is Parallels Desktop available for Mac?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Parallels Desktop is designed for Mac users who want to run Windows and other supported operating systems without restarting their computers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                5. What is the difference between Parallels Standard, Pro, and Business editions?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                These editions are designed for different requirements. Standard is aimed at general users, Pro provides additional capabilities for developers and power users, and Business includes features intended for organisational use. Check the current product comparison for exact feature differences.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                6. Does Parallels offer student discounts?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Student pricing or education-related promotions may be available depending on eligibility and region. Check the official Parallels website for current education offers and verification requirements.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                7. Can I use a Parallels promo code on a subscription renewal?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Some promotions may apply to renewals, while others are restricted to new purchases or selected plans. Review the coupon conditions before applying a code.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                8. Where can I find the latest Parallels discount codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can visit CouponsBit&apos;s Parallels coupon page to explore available promo codes, software discounts, and subscription offers.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Get More Value From Parallels With CouponsBit
          </h3>

          <p>
            Whether you&apos;re a Mac user who needs Windows applications, a developer working across different operating systems, or a business looking for virtual desktop solutions, Parallels offers software designed to make cross-platform computing more convenient.
          </p>

          <p>
            Before purchasing a new plan or renewing your subscription, explore CouponsBit for the latest Parallels coupon codes, promo codes, software discounts, and subscription deals. Compare available offers, check their eligibility, and apply a valid discount to make your software purchase more affordable.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f6f8] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Parallels Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Parallels Coupons", "Parallels Desktop", "Windows on Mac", "Software Deals", "Student Discounts", "Annual Plan Offers", "CouponsBit Home"].map(tag => (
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
