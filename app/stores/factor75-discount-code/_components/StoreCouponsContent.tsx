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

const BRAND = "#056bfa";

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
  Save more on healthy meals this January 2027 with the latest Factor coupon code offers. Use{" "}
  <strong className="font-bold text-[#056bfa]">CBY50FG2</strong> to get{" "}
  <strong className="font-bold text-[#056bfa]">
    50% off your first meal box plus a free 3-pack of Daily Greens
  </strong>{" "}
  on eligible subscriptions. You can also apply{" "}
  <strong className="font-bold text-[#056bfa]">CBY50BFAST</strong> to enjoy{" "}
  <strong className="font-bold text-[#056bfa]">
    50% off your first order and Free Breakfast for 1 Year
  </strong>{" "}
  on qualifying plans. Choose from High Protein, Keto, Calorie Smart, Vegan, and Chef&apos;s Choice meals. Our verified Factor promo code deals are regularly updated to help you save more.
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

                
                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">How Does the Free Breakfast Offer Work?</h3>
  <p className="text-gray-500 font-medium text-sm leading-relaxed mb-4">
    The free breakfast promotion is another benefit included with the Factor promo code. However, it&apos;s important to understand how it works.
  </p>
  <p className="text-gray-500 font-medium text-sm leading-relaxed mb-4">
    Customers receive one free breakfast item per eligible box, rather than a daily breakfast throughout the year.
  </p>
  <p className="text-gray-500 font-medium text-sm leading-relaxed mb-4">
    For example, if you receive one box every week and keep your subscription active, you could receive up to 52 breakfast items over 12 months. If you skip deliveries, you&apos;ll receive fewer breakfast items because the benefit is linked to eligible boxes.
  </p>
  <p className="text-gray-500 font-medium text-sm leading-relaxed mb-4">
    The promotional benefit is also subject to the subscription conditions. Cancelling your subscription ends the benefit, and reactivating your account does not automatically restore it.
  </p>
  <p className="text-gray-500 font-medium text-sm leading-relaxed">
    Therefore, consider the free breakfast an additional saving on eligible deliveries rather than a separate year-long meal plan.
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

               
              <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Is Factor Right for You?</h3>
  <p className="text-gray-500 font-medium text-sm leading-relaxed mb-4">
    Factor can be a convenient meal delivery option, particularly for people who want ready-made meals without the time commitment of traditional cooking.
  </p>
  <p className="text-gray-500 font-medium text-sm leading-relaxed mb-2">
    Factor may be a good fit if you:
  </p>
  <ul className="list-disc pl-5 text-gray-500 font-medium text-sm leading-relaxed space-y-1.5 mb-4">
    <li>Have a busy schedule and limited time to prepare meals.</li>
    <li>Frequently order takeout for lunch or dinner.</li>
    <li>Prefer individually portioned meals.</li>
    <li>Want meal options based on preferences such as high-protein, keto or vegetarian.</li>
  </ul>
  <p className="text-gray-500 font-medium text-sm leading-relaxed mb-2">
    You may want to consider other options if you:
  </p>
  <ul className="list-disc pl-5 text-gray-500 font-medium text-sm leading-relaxed space-y-1.5 mb-4">
    <li>Prepare meals for a family on a fixed grocery budget.</li>
    <li>Enjoy cooking and prefer preparing food yourself.</li>
    <li>Need larger portions and don&apos;t want to purchase additional food.</li>
    <li>Prefer one-time purchases over recurring subscriptions.</li>
  </ul>
  <p className="text-gray-500 font-medium text-sm leading-relaxed">
    If you have food allergies or specific dietary requirements, review individual meal ingredients and labels before ordering.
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
      

       {/* SEO Title: Factor Promo Code: 50% Off + Free Breakfast | CouponsBit */}
{/* Meta Description: Use Factor promo code CBY50BFAST for 50% off your first box plus free breakfast for 1 year. Check offer terms, subscription costs and savings. */}

<section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Left */}
      <div className="prose max-w-none text-left">
        <h2 className="text-3xl font-black text-black mb-6 leading-tight italic">
          Factor Promo Code CBY50BFAST: 50% Off Your First Box
        </h2>

        <div className="my-12 overflow-x-auto rounded-[24px] border border-slate-200 bg-white shadow-md">
  <table className="w-full text-left border-collapse min-w-[960px]">
    <thead>
      <tr className="bg-[#056bfa]">
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider rounded-tl-[20px]">Offer</th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider">Savings</th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider">Code</th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider">Eligibility</th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider">Key Conditions</th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider rounded-tr-[20px]">Valid Till</th>
      </tr>
    </thead>
    <tbody className="text-[14px]">
      {FACTOR75_COUPONS.map((item, i, arr) => {
        const isLast = i === arr.length - 1;
        const borderClass = !isLast ? "border-b border-slate-100" : "";
        const zebraClass = i % 2 === 1 ? "bg-slate-50/40" : "bg-white";
        const savingsLabel = `${item.topLabel ? `${item.topLabel} ` : ""}${item.mainValue}${item.offText ? ` ${item.offText}` : ""}`.trim();
        const conditionText = item.points?.[0] || item.description;

        return (
          <tr key={item.id} className={`${zebraClass} ${borderClass} hover:bg-blue-50/40 transition-colors`}>
            <td className="p-5 align-middle max-w-[260px] relative">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-6 w-1 rounded-full bg-[#056bfa]/70 shrink-0" />
                <span className="text-slate-950 font-black tracking-tight">{item.title}</span>
              </div>
            </td>
            <td className="p-5 align-middle whitespace-nowrap">
              <span className="inline-flex items-center rounded-full bg-[#056bfa]/10 px-3 py-1 text-[13px] font-black text-[#056bfa]">
                {savingsLabel}
              </span>
            </td>
            <td className="p-5 align-middle whitespace-nowrap">
              {item.code ? (
                <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[12px] font-extrabold text-slate-800">
                  {item.code}
                </span>
              ) : (
                <span className="text-slate-400 font-semibold">Auto</span>
              )}
            </td>
            <td className="p-5 align-middle font-bold text-slate-700 whitespace-nowrap">{item.userType}</td>
            <td className="p-5 align-middle font-semibold text-slate-600 max-w-[260px]">{conditionText}</td>
            <td className="p-5 align-middle font-semibold text-slate-600 whitespace-nowrap">{item.validTill}</td>
          </tr>
        );
      })}
    </tbody>
  </table>
</div>

        <div className={cn("text-gray-500 font-bold leading-relaxed space-y-6 relative", !isReadMore && "max-h-[500px] overflow-hidden")}>
          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">Factor Offer at a Glance</h3>
            <p>
              Factor, also known as Factor 75, offers freshly prepared meals that can be heated and enjoyed without spending time shopping, cooking or cleaning up. New customers can use Factor promo code CBY50BFAST to get 50% off their first box plus free breakfast for 1 year.
            </p>
            <p>
              While the introductory discount makes the first order more affordable, subsequent deliveries come at different prices, and shipping is charged separately. Here&apos;s a closer look at the offer, its conditions and what you can expect to pay before subscribing.
            </p>
            <p className="text-[#056bfa] font-black">
              [Get 50% Off Factor With Code CBY50BFAST]
            </p>
          </div>

          <div className="space-y-6 bg-white p-10 rounded-[40px] border border-[#f0f0f0] shadow-sm my-10">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">Factor Promo Code and Offer Details</h3>
            <h4 className="text-base font-black text-black">Offer Details</h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#f0f0f0] text-black font-black text-sm">
                    <th className="py-3 pr-4">Offer Details</th>
                    <th className="py-3 pl-4">Information</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 font-bold text-sm divide-y divide-[#f0f0f0]">
                  <tr>
                    <td className="py-3 pr-4">Promo Code</td>
                    <td className="py-3 pl-4">CBY50BFAST</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">First Box Discount</td>
                    <td className="py-3 pl-4">50% OFF</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Boxes 2 to 5</td>
                    <td className="py-3 pl-4">20% OFF</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Free Breakfast</td>
                    <td className="py-3 pl-4">1 breakfast item per box for 1 year</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Eligibility</td>
                    <td className="py-3 pl-4">New Factor customers</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Subscription</td>
                    <td className="py-3 pl-4">Auto-renewing subscription</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Exclusions</td>
                    <td className="py-3 pl-4">Premium meals, upgrades, add-ons, taxes and shipping</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Availability</td>
                    <td className="py-3 pl-4">United States</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 font-bold leading-relaxed">
              The discount may vary depending on your selected meal plan and box size. Factor can modify or discontinue promotional offers, so check the final discount and order total at checkout.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">How to Use the Factor Promo Code</h3>
            <p>Follow these steps to redeem your Factor discount:</p>
            <ol className="list-decimal pl-6 space-y-2 text-gray-600 font-bold">
              <li>Click Get Deal on CouponsBit to visit the Factor website.</li>
              <li>Enter your ZIP code to check delivery availability.</li>
              <li>Select your meal preferences and the number of meals you want per week.</li>
              <li>Create your account and enter your delivery details.</li>
              <li>Find the promo code field and enter CBY50BFAST.</li>
              <li>Check whether the 50% first-box discount and free breakfast benefit have been applied.</li>
              <li>Add your eligible breakfast item and review the shipping charges and renewal price before completing your purchase.</li>
            </ol>
            <p>
              If either promotional benefit is missing, review the offer conditions before placing your order.
            </p>
          </div>

          <div className="space-y-6 bg-white p-10 rounded-[40px] border border-[#f0f0f0] shadow-sm my-10">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">What Does Factor Cost After the First Box?</h3>
            <p className="text-gray-700 font-bold leading-relaxed">
              Factor has advertised meal prices starting at $13.50 per serving. With the introductory 50% discount, that comes down to $6.75 per serving for the first box.
            </p>
            <p className="text-gray-700 font-bold leading-relaxed">
              To understand how the discount affects your spending, here&apos;s an example based on a 10-meal weekly box at that starting rate.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#f0f0f0] text-black font-black text-sm">
                    <th className="py-3 pr-4">Box</th>
                    <th className="py-3 px-4">Applicable Discount</th>
                    <th className="py-3 pl-4">Estimated Meal Cost</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 font-bold text-sm divide-y divide-[#f0f0f0]">
                  <tr>
                    <td className="py-3 pr-4">Box 1</td>
                    <td className="py-3 px-4">50% OFF</td>
                    <td className="py-3 pl-4">$67.50</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Box 2</td>
                    <td className="py-3 px-4">20% OFF</td>
                    <td className="py-3 pl-4">$108.00</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Box 3</td>
                    <td className="py-3 px-4">20% OFF</td>
                    <td className="py-3 pl-4">$108.00</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Box 4</td>
                    <td className="py-3 px-4">20% OFF</td>
                    <td className="py-3 pl-4">$108.00</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Box 5</td>
                    <td className="py-3 px-4">20% OFF</td>
                    <td className="py-3 pl-4">$108.00</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Box 6 onward</td>
                    <td className="py-3 px-4">No discount from this offer</td>
                    <td className="py-3 pl-4">$135.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 font-bold leading-relaxed">
              Illustrative estimates before shipping and taxes, based on the stated $13.50 starting price per serving.
            </p>
            <p className="text-gray-700 font-bold leading-relaxed">
              Under this example, your first five boxes would cost $499.50 before shipping and taxes.
            </p>
            <p className="text-gray-700 font-bold leading-relaxed">
              The price difference is worth considering. Your second box costs $40.50 more than your first, while the sixth box costs twice as much as the introductory box.
            </p>
            <p className="text-gray-700 font-bold leading-relaxed">
              If you&apos;re subscribing primarily to take advantage of the introductory offer, consider the regular renewal price before committing to weekly deliveries. Your actual cost will depend on your selected plan, meal choices and delivery location.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">CouponsBit Tips to Get the Most Out of Your Factor Discount</h3>
            <p>
              A promotional discount is most useful when you understand the costs beyond your first purchase. Here are a few ways to manage your Factor subscription:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600 font-bold">
              <li>Compare meal plans: Check different box sizes and their per-meal costs before choosing a subscription.</li>
              <li>Watch premium meal charges: Some premium selections may carry additional costs that aren&apos;t covered by the promotional discount.</li>
              <li>Review add-ons: Check your weekly box for additional items before the order cutoff.</li>
              <li>Skip unnecessary deliveries: If you don&apos;t need a particular week&apos;s delivery, review the skipping deadline in your account.</li>
              <li>Monitor renewal prices: Check the regular subscription cost before your introductory discounts expire.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">Claim Your Factor Promo Code on CouponsBit</h3>
            <p>
              Factor can be a convenient option if you want ready-to-eat meals and less time spent preparing food. With 50% off your first box and free breakfast for one year, code CBY50BFAST offers an opportunity to try the service at a lower introductory cost.
            </p>
            <p>
              Before subscribing, compare the first-box price with subsequent delivery charges and check the promotional conditions.
            </p>
            <p className="text-[#056bfa] font-black">
              [Claim 50% Off Factor on CouponsBit – Use Code CBY50BFAST]
            </p>
          </div>

          {!isReadMore && (
            <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#f5f5f5] to-transparent pointer-events-none" />
          )}
        </div>

        <button
          onClick={() => setIsReadMore(!isReadMore)}
          className="mt-10 flex items-center gap-2 text-[#056bfa] font-black text-xs uppercase tracking-widest hover:underline"
        >
          {isReadMore ? "Read Less" : "Read More"}{" "}
          <ChevronDown className={cn("w-4 h-4 transition-transform", isReadMore && "rotate-180")} />
        </button>

        {/* FAQ */}
        <div className="faq-section mt-20 space-y-4">
          <h3 className="text-2xl font-black text-black mb-8">Frequently Asked Questions About Factor Promo Code</h3>
          {[
            {
              q: "1. What is the Factor 75 promo code?",
              a: "The Factor promo code CBY50BFAST offers new customers 50% off their first box along with one free breakfast item per box for one year, subject to the promotional terms.",
            },
            {
              q: "2. Is the entire first Factor box 50% off?",
              a: "The 50% discount applies to eligible meal costs. Shipping, taxes, premium meals, upgrades and additional purchases may be charged separately.",
            },
            {
              q: "3. Can existing Factor customers use this promo code?",
              a: "No. The CBY50BFAST offer is intended for new Factor customers. Existing subscribers can check their accounts for other available promotions.",
            },
            {
              q: "4. Can I cancel my Factor subscription after the first box?",
              a: "Yes. You can skip deliveries or cancel your subscription, provided you follow the applicable order cutoff. Make sure to cancel before the next delivery is processed to avoid additional charges. Cancelling also ends the free breakfast benefit.",
            },
            {
              q: "5. Why is my Factor promo code not working?",
              a: "Check that you've entered CBY50BFAST correctly and that you're eligible as a new customer. Also, verify that you've selected an eligible subscription plan. If the discount still doesn't appear, the promotion may have changed or expired.",
            },
          ].map((faq, i) => (
            <div key={i} className="bg-white rounded-[32px] overflow-hidden border border-[#f0f0f0] shadow-sm transition-all duration-300">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-[#fcfcfc] transition-colors"
              >
                <span className="text-black font-black text-base">{faq.q}</span>
                <span className={cn("inline-flex items-center justify-center bg-[#f0f0f0] p-2 rounded-xl transition-all", openFaq === i && "rotate-180")} style={openFaq === i ? { backgroundColor: BRAND } : {}}>
                  <ChevronDown className={cn("w-4 h-4 text-gray-500", openFaq === i && "text-white")} />
                </span>
              </button>
              <div className={cn("grid transition-all duration-300 px-8 bg-white", openFaq === i ? "grid-rows-[1fr] pb-8 opacity-100" : "grid-rows-[0fr] opacity-0 pb-0")}>
                <div className="overflow-hidden">
                  <p className="text-gray-500 font-bold text-sm leading-relaxed pt-2 border-t border-[#f0f0f0]">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="space-y-10">
        <div className="bg-red-50 rounded-[40px] p-10 border border-[#056bfa]/10">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">Popular Factor Searches</h3>
          <div className="flex flex-wrap gap-2.5">
            {["Factor Promo Code CBY50BFAST", "Factor 75 Meals", "50% Off First Box", "Free Breakfast", "Meal Delivery", "Keto Meals", "High Protein Meals", "Skip Delivery"].map(tag => (
              <span key={tag} className="bg-white px-4 py-2.5 rounded-full text-[12px] font-black text-[#056bfa] uppercase tracking-widest shadow-sm border border-white">{tag}</span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[40px] p-10 border-2 border-[#f0f0f0] shadow-sm">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">Today's Top Factor Deals</h3>
          <div className="space-y-6">
            {FACTOR75_COUPONS.slice(0, 5).map((coupon, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shadow-inner">F</div>
                <div className="flex-1 min-w-0">
                  <p className="text-black font-black text-[11px] uppercase tracking-widest leading-none group-hover:text-[#056bfa] transition-colors">{coupon.topLabel} {coupon.mainValue}</p>
                  <p className="text-gray-600 font-medium text-[12px] truncate leading-none mt-0.5 normal-case">{coupon.title}</p>
                </div>
                <button
                  onClick={() => handleCopy(coupon)}
                  aria-label={`Get Factor deal: ${coupon.topLabel} ${coupon.mainValue}`}
                  className="bg-red-50 text-[#056bfa] px-3.5 py-2 rounded-xl text-[12px] font-black uppercase tracking-widest hover:bg-[#056bfa] hover:text-white transition-all active:scale-90"
                >
                  Get Deal
                </button>
              </div>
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
