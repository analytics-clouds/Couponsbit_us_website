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
  Clock, 
  Copy, 
  ChevronDown, 
  Package, 
  Truck, 
  Shield, 
  Laptop, 
  Shirt, 
  Home, 
  Sparkles, 
  BookOpen, 
  CheckCircle,
  X,
  ArrowRight,
  Plane,
  Tv,
  Code,Server, Globe, Cloud, LayoutGrid, Cpu, Search, LayoutTemplate, ShoppingBag, Mail,
  Zap
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AMAZON_COUPONS, Coupon } from "./offers";

// --- Types ---
interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

// --- Data ---

const RELATED_STORES: StoreItem[] = [
  { name: "Walmart", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787037375/walamrt-logo_upfxvc.webp", dealText: "Up To 65% OFF", href: "/stores/walmart-promo-code" },
  { name: "Target", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787124413/target-logo_ycjzpz.webp", dealText: "Save Up To $100", href: "/stores/target-discount-code" },
  { name: "Wish.com", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784707355/wish-logo_n1dypa.webp", dealText: "Up To 60% OFF", href: "/stores/wish-discount-code" },
  { name: "Wayfair", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787124413/wayfair-logo_upnj98.webp", dealText: "Up To 80% OFF", href: "/stores/wayfair-discount-code" },
  { name: "Etsy", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787205138/etsy-logo_rpfkzs.webp", dealText: "Flat 75% OFF", href: "/stores/etsy-coupon-code" },
  { name: "Home Depot", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787295216/home-depot-logo_aipbiv.webp", dealText: "Up To $350 Extra", href: "/stores/home-depot-discount-code" },
];

export default function AmazonCouponsContent() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [toastCode, setToastCode] = useState("");
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);
  const [isReadMore, setIsReadMore] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);

  const STORE_URL = "https://www.amazon.com?&linkCode=ll2&tag=analytics0922-20&linkId=9a29e2639a93ee0a01cbc9eb8d14bdf1&language=en_US&ref_=as_li_ss_tl";

  // Slide auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = (coupon: Coupon) => {
    if (coupon.code) {
      navigator.clipboard.writeText(coupon.code);
      setToastCode(coupon.code);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }
    setActiveModalCoupon(coupon);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#056bfa] selection:text-white">
      {showModal && activeModalCoupon && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-[32px] shadow-2xl p-8 max-w-sm w-full relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowModal(false)} className="absolute top-5 right-5 text-gray-400 hover:text-black transition-colors">
              <X className="w-5 h-5" />
            </button>
            <div className="text-center mb-6">
              <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />
              <h3 className="text-black font-black text-xl mb-1">Your Deal is Ready!</h3>
              <p className="text-gray-500 text-sm font-bold">{activeModalCoupon.title}</p>
            </div>
            {activeModalCoupon.code ? (
              <div className="bg-[#f5f5f5] rounded-2xl p-4 flex items-center justify-between gap-3 mb-5">
                <span className="font-black text-black text-lg tracking-widest">{activeModalCoupon.code}</span>
                <button onClick={() => { navigator.clipboard.writeText(activeModalCoupon.code); setToastCode(activeModalCoupon.code); setShowToast(true); setTimeout(() => setShowToast(false), 2000); }} className="bg-[#056bfa] text-white p-2 rounded-xl hover:bg-[#005f91] transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="bg-[#f5f5f5] rounded-2xl p-4 text-center mb-5">
                <span className="text-gray-500 font-bold text-sm">No code needed – discount applied automatically</span>
              </div>
            )}
            <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="w-full bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-base px-6 py-4 rounded-2xl shadow-md transition-all duration-300 text-center flex items-center justify-center gap-2">
              Visit Store <ExternalLink className="w-4 h-4" />
            </a>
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
              <span className="text-black font-extrabold">Amazon</span>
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
                  <a href="https://www.amazon.com?&linkCode=ll2&tag=analytics0922-20&linkId=9a29e2639a93ee0a01cbc9eb8d14bdf1&language=en_US&ref_=as_li_ss_tl" target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#f0f0f0] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <Image src="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002074/amazon-logo_vt811s.webp" alt="Amazon" width={112} height={112} sizes="112px" className="w-full h-full object-contain" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Amazon Discount Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.6</span>
                      <span className="text-gray-600 font-bold text-sm">(32.5k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Unlock bigger savings with an Amazon Promo Code featuring up to 70% off eligible COOLNUT Power Banks using code OOL and 50% off selected products with verified offers. You can also save 30% on the Lenovo Yoga laptop and $10 off eligible Prime orders. Our regularly updated deals for Dec 2026 include the latest working Amazon Discount Code offers, helping you save across electronics, books, fashion, and everyday essentials.
                    </p>
                    <a
                      href="https://www.amazon.com?&linkCode=ll2&tag=analytics0922-20&linkId=9a29e2639a93ee0a01cbc9eb8d14bdf1&language=en_US&ref_=as_li_ss_tl"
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
                    { icon: Tag, val: "11", label: "Coupons" },
                    { icon: Percent, val: "11", label: "Deals" },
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
                    <a href="https://www.amazon.com?&linkCode=ll2&tag=analytics0922-20&linkId=9a29e2639a93ee0a01cbc9eb8d14bdf1&language=en_US&ref_=as_li_ss_tl" target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/v1786096677/amazon-discount-code_xsgyvw.webp" alt="Amazon Discount Code" width={800} height={350} className="w-full h-full object-contain bg-[#f5f5f5]" fetchPriority="high" />
                    </a>
                  </div>

                  {/* Slide 2 */}
                  <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: activeSlide === 1 ? 1 : 0 }}>
                    <a href="https://www.amazon.com?&linkCode=ll2&tag=analytics0922-20&linkId=9a29e2639a93ee0a01cbc9eb8d14bdf1&language=en_US&ref_=as_li_ss_tl" target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/v1786096677/amazon-promo-code_w19nov.webp" alt="Amazon Promo Code" width={800} height={350} className="w-full h-full object-contain bg-[#f5f5f5]" loading="lazy" />
                    </a>
                  </div>

                  {/* Slide 3 */}
                  <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: activeSlide === 2 ? 1 : 0 }}>
                    <a href="https://www.amazon.com?&linkCode=ll2&tag=analytics0922-20&linkId=9a29e2639a93ee0a01cbc9eb8d14bdf1&language=en_US&ref_=as_li_ss_tl" target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/v1786096676/amazon-coupon-code_cbkay6.webp" alt="Amazon Voucher Code" width={800} height={350} className="w-full h-full object-contain bg-[#f5f5f5]" loading="lazy" />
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
                  <h2 className="text-2xl font-black text-black leading-tight">Amazon Coupon Codes & Offers</h2>
                  
                </div>

                

                {AMAZON_COUPONS.map((coupon) => (
                  <div key={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#006d9b] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
                          <div className="absolute -right-3 top-8 sm:top-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="absolute -right-3 bottom-8 sm:bottom-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="text-center px-1">
                            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[8px] sm:text-[9px] font-semibold leading-3">{coupon.topLabel}</p>
                            <div className={`font-extrabold leading-none mt-2 ${coupon.valueFontClass ?? "text-[18px] sm:text-4xl"}`}>{coupon.mainValue}</div>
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
                            <button type="button" onClick={() => setExpandedCouponId(expandedCouponId === coupon.id ? null : coupon.id)} className="mt-3 sm:mt-4 text-[#061b3a] font-bold text-[13px] sm:text-sm flex items-center gap-1">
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
                          <div className="w-full lg:w-[210px] flex items-center justify-center px-3 sm:px-5 py-3 sm:py-6">
                            <button onClick={() => handleCopy(coupon)} aria-label={`Get Amazon deal: ${coupon.title}`} className="w-full lg:w-auto bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block">Get Deal</button>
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
  <h3 className="text-black font-black text-lg mb-6">Explore Amazon Shopping Categories</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Amazon shopping covers a wide range of products, making it convenient to browse different categories and compare options in one place.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Some popular categories include:
  </p>

  <h4 className="text-black font-black text-base mb-2">Electronics</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Shop for laptops, smartphones, headphones, televisions, cameras, and smart devices.
  </p>

  <h4 className="text-black font-black text-base mb-2">Home and Kitchen</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Explore furniture, cookware, appliances, storage solutions, and home décor.
  </p>

  <h4 className="text-black font-black text-base mb-2">Fashion</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Discover clothing, footwear, watches, handbags, and accessories.
  </p>

  <h4 className="text-black font-black text-base mb-2">Beauty and Personal Care</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Browse skincare, makeup, grooming products, and personal care essentials.
  </p>

  <h4 className="text-black font-black text-base mb-2">Books</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Find fiction, nonfiction, educational resources, bestsellers, and other reading material.
  </p>

  <h4 className="text-black font-black text-base mb-2">Toys and Games</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Explore toys, board games, gaming accessories, and entertainment products.
  </p>

  <h4 className="text-black font-black text-base mb-2">Sports and Outdoors</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Shop for fitness equipment, outdoor accessories, camping gear, and sports essentials.
  </p>

  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    You can compare product specifications, customer reviews, seller information, and available offers before deciding what to purchase.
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
  <h3 className="text-black font-black text-lg mb-6">Discover Amazon Prime Shopping Benefits</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Amazon Prime is a membership program that combines shopping, entertainment, and delivery benefits. It is particularly useful for frequent Amazon shoppers who want additional convenience and access to member-exclusive offers.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Some of the benefits associated with Amazon Prime include:
  </p>

  <h4 className="text-black font-black text-base mb-2">Prime Delivery</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Eligible products qualify for free delivery, including Same-Day and Next-Day Delivery in participating locations.
  </p>

  <h4 className="text-black font-black text-base mb-2">Exclusive Shopping Offers</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Prime members get access to selected member-only discounts and shopping events.
  </p>

  <h4 className="text-black font-black text-base mb-2">Prime Video</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Watch a selection of movies, television shows, and other entertainment content.
  </p>

  <h4 className="text-black font-black text-base mb-2">Amazon Music</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Enjoy music and podcast benefits included with Prime, with additional features available through Amazon Music Unlimited.
  </p>

  <h4 className="text-black font-black text-base mb-2">Prime Gaming</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Access selected gaming benefits, including free games and in-game content through participating offers.
  </p>

  <h4 className="text-black font-black text-base mb-2">Amazon Luna</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Play supported cloud games on compatible devices without requiring a traditional gaming console.
  </p>

  <h4 className="text-black font-black text-base mb-2">Prime Reading</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Access a rotating selection of eligible books, magazines, and other reading material.
  </p>

  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Membership benefits, content availability, and delivery options may vary depending on the plan and location.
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

<section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-20">

      {/* Left Column */}
      <div className="max-w-none">
        <span className="inline-block text-[11px] font-black uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full mb-4 bg-white text-[#056bfa] border border-[#eaeaea]">
          CouponsBit Shopping Guide
        </span>

        <h2 className="text-3xl sm:text-4xl font-black text-black mb-8 leading-tight italic tracking-tight">
          Amazon Promo Codes, Shopping Deals &amp; Discounts
        </h2>

        <div
          className={cn(
            "text-gray-600 font-semibold leading-relaxed space-y-8 relative transition-all duration-300",
            !isReadMore && "max-h-[540px] overflow-hidden"
          )}
        >
          <p>
            Looking for ways to save on your next online purchase? Amazon makes it easy to shop for thousands of products across electronics, fashion, home essentials, beauty, books, groceries, and more. Whether you&apos;re upgrading your tech, buying everyday necessities, or searching for holiday gifts, Amazon shopping offers plenty of choices for different needs and budgets. Before placing your next order, visit CouponsBit to explore Amazon promo codes, discount offers, and exclusive deals that can help you save on eligible purchases.
          </p>

          <div className="space-y-4">
            <h3 className="text-2xl font-black text-black">
              About Amazon
            </h3>
            <p>
              Founded in 1994 by Jeff Bezos, Amazon started as an online bookstore and gradually grew into one of the world&apos;s largest e-commerce and technology companies. Today, it operates a vast online marketplace where customers can discover products from independent sellers, established brands, and Amazon&apos;s own product collections.
            </p>
            <p>
              The Amazon US website offers products across numerous categories, including electronics, clothing, furniture, kitchen essentials, toys, personal care, sports equipment, and groceries. Beyond online retail, the company has expanded into digital entertainment, cloud computing, smart home technology, healthcare, and business services.
            </p>
            <p>
              With services such as Amazon Prime, Amazon Music, Audible, Alexa, and Amazon Web Services, the company offers an extensive digital ecosystem alongside its shopping platform.
            </p>
          </div>

          <div className="space-y-5 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-2xl font-black text-black">
              Amazon Promo Codes and Active Deals on CouponsBit
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Want to save more on your next Amazon order? CouponsBit brings together available Amazon promo codes, discount codes, and product-specific offers. Here are the promotions currently listed on this page.
            </p>

            <div className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Promo Code: Up to 20% Off Your Order
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Use code <strong className="text-black font-black">T4AQ</strong> to get up to 20% off eligible Amazon purchases. Browse thousands of qualifying products across different categories and enter the code at checkout to claim the discount.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#f2f2f2]">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Promo Code: Save Up to 55% on Your Order
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Looking for bigger discounts? Apply code <strong className="text-black font-black">N4ME</strong> to save up to 55% on selected Amazon products. Check eligible items and apply the code during checkout.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#f2f2f2]">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Discount Code: Save 20% Instantly
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Use code <strong className="text-black font-black">ES20</strong> to receive 20% off selected eligible Amazon products. Add qualifying items to your cart and enter the discount code before completing your purchase.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#f2f2f2]">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Discount Code: $10 Off With Prime
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Prime members can use code <strong className="text-black font-black">ENOW</strong> to get $10 off qualifying purchases. Eligible orders also come with free shipping, subject to the offer&apos;s terms and conditions.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#f2f2f2]">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Coupon Code: Save 50% on Your Order
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Get up to 50% off selected Amazon items with code <strong className="text-black font-black">UX9P</strong>. Add eligible products to your shopping cart and apply the code at checkout to claim the discount.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#f2f2f2]">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Offer: Up to 20% Off Eligible Orders
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Shop selected Amazon product categories and enjoy up to 20% off qualifying purchases. Check the offer details to identify eligible products and available savings.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#f2f2f2]">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Offers Code: Up to 70% Off COOLNUT Power Banks
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Shopping for portable charging accessories? Use code <strong className="text-black font-black">OOL</strong> to get up to 70% off eligible COOLNUT power bank models. Apply the coupon code at checkout to claim the offer.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#f2f2f2]">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Offers Code: Save 30% on Lenovo Yoga Laptop
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Upgrade your computing setup with a discount on the Lenovo Yoga 3 14-inch Core i7 touchscreen laptop. Use code <strong className="text-black font-black">F3K</strong> to receive 30% off the eligible model.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#f2f2f2]">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Voucher Code: Save $15 on Your Order
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Get $15 off qualifying Amazon purchases with code <strong className="text-black font-black">8L3</strong>. Add eligible products to your cart and enter the voucher code during checkout to apply the discount.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#f2f2f2]">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Voucher Code: Up to 50% Off Eligible Orders
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Looking for discounts across selected product categories? Apply code <strong className="text-black font-black">P8B</strong> to save up to 50% on eligible Amazon purchases. Review the qualifying products before placing your order.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#f2f2f2]">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Sales: Save 30% on Handbags
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Refresh your accessories collection with selected handbag deals. Use code <strong className="text-black font-black">30H</strong> to get 30% off eligible handbag styles while the promotion is available.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#f2f2f2]">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Sales: Get 30% Off Your Purchase
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Enjoy an additional opportunity to save on selected Amazon products. Enter code <strong className="text-black font-black">PCT</strong> at checkout to receive 30% off qualifying purchases.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#f2f2f2]">
                <h3 className="text-lg font-black text-[#056bfa]">
                  Amazon Sales: Save 50% on Books
                </h3>
                <p className="text-gray-600 font-semibold text-sm sm:text-base">
                  Planning to add new titles to your reading list? Get 50% off one eligible book when you buy two participating titles. Explore the available selection and check the offer conditions before purchasing.
                </p>
              </div>
            </div>

            <p className="text-gray-700 font-bold text-xs sm:text-sm pt-4 border-t border-[#f2f2f2]">
              Important: These are the supplied promotional listings. Individual codes may have product, seller, account, or order restrictions. Discounts are subject to eligibility and availability, and should be confirmed at checkout. The offers may expire or change without notice.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-black text-black">
              Amazon Prime Day and Amazon Prime Day Deals
            </h3>
            <p>
              Amazon Prime Day is one of the company&apos;s major annual shopping events, featuring exclusive discounts for Prime members across multiple product categories.
            </p>
            <p>
              During the event, shoppers can find offers on electronics, home appliances, fashion, beauty, kitchen products, smart devices, and everyday essentials. Amazon Prime Day deals may include limited-time Lightning Deals, price reductions, and special promotions from participating brands.
            </p>
            <p className="text-gray-700 font-bold">
              If you&apos;re planning a major purchase, keep these shopping tips in mind:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 font-bold text-sm sm:text-base">
              <li>Create a shopping list before the event begins.</li>
              <li>Compare product prices and specifications.</li>
              <li>Check whether an offer is exclusive to Prime members.</li>
              <li>Look for limited-time deals on products you&apos;ve been planning to purchase.</li>
              <li>Review additional CouponsBit promo codes to see whether any apply to your order.</li>
            </ul>
            <p>
              Amazon also hosts other major promotional events throughout the year, including Prime Big Deal Days and Black Friday shopping events. Keep checking CouponsBit for available discounts beyond Prime Day.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-black text-black">
              Amazon Christmas Deals and Holiday Shopping
            </h3>
            <p>
              The holiday season is a popular time to shop on Amazon, especially for gifts, home decorations, electronics, and seasonal essentials. Amazon Christmas deals can help shoppers find gifts for family members, friends, and colleagues across different budgets.
            </p>
            <p className="text-gray-700 font-bold">
              Some popular holiday shopping categories include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 font-bold text-sm sm:text-base">
              <li>
                <strong className="text-black font-black">Electronics and Gadgets:</strong> Headphones, tablets, smartwatches, speakers, and other tech gifts.
              </li>
              <li>
                <strong className="text-black font-black">Home and Kitchen:</strong> Cookware, decorative accessories, appliances, and home essentials.
              </li>
              <li>
                <strong className="text-black font-black">Fashion and Accessories:</strong> Clothing, footwear, handbags, watches, and winter accessories.
              </li>
              <li>
                <strong className="text-black font-black">Toys and Games:</strong> Gifts for children, board games, puzzles, and gaming accessories.
              </li>
              <li>
                <strong className="text-black font-black">Books and Entertainment:</strong> Novels, gift editions, audiobooks, and reading accessories.
              </li>
              <li>
                <strong className="text-black font-black">Amazon Devices:</strong> Kindle e-readers, Echo smart speakers, and Fire TV devices.
              </li>
            </ul>
            <p>
              Check Amazon&apos;s holiday shopping pages for current promotions, delivery estimates, and last-minute gift options. You can also browse CouponsBit for applicable promo codes before checking out.
            </p>
          </div>

          <div className="space-y-6 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-2xl font-black text-black">
              Explore More Amazon Services and Products
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Amazon is more than an online shopping destination. Its services cover entertainment, technology, healthcare, business solutions, and digital infrastructure.
            </p>

            <div className="space-y-2 pt-2">
              <h3 className="text-lg font-black text-[#056bfa]">
                Amazon Music
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Amazon Music is a digital music streaming service offering access to songs, playlists, podcasts, and other audio content. Prime members receive selected music benefits, while Amazon Music Unlimited provides additional on-demand listening features and access to a broader listening experience.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#f2f2f2]">
              <h3 className="text-lg font-black text-[#056bfa]">
                Alexa and Smart Home Devices
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Alexa is Amazon&apos;s voice assistant, available through compatible Echo devices, the Alexa app, and other supported products. It can help users play music, set reminders, manage smart home devices, check information, and perform everyday tasks.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Shoppers can explore Echo speakers, Echo Show smart displays, and other Alexa-enabled devices through Amazon.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#f2f2f2]">
              <h3 className="text-lg font-black text-[#056bfa]">
                Amazon Business
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Amazon Business is designed for companies, organizations, and professional buyers. It offers business-oriented purchasing features, including access to business products, quantity discounts on eligible items, purchasing tools, and account management options.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Businesses can use the platform to source office supplies, electronics, equipment, and other workplace essentials.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#f2f2f2]">
              <h3 className="text-lg font-black text-[#056bfa]">
                Prime Gaming
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Prime Gaming provides gaming-related benefits for eligible Amazon Prime members. These can include free PC games, in-game content, and other promotional gaming offers.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                The available benefits and participating games change periodically, so members should check the Prime Gaming page for current selections.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#f2f2f2]">
              <h3 className="text-lg font-black text-[#056bfa]">
                Amazon Pharmacy
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Amazon Pharmacy is an online prescription service that allows customers to order eligible prescription medications and manage their pharmacy purchases online. It provides upfront pricing information, prescription delivery options, and savings features for eligible customers.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Availability and medication eligibility depend on applicable requirements and location.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#f2f2f2]">
              <h3 className="text-lg font-black text-[#056bfa]">
                Amazon Audible
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Audible is Amazon&apos;s audiobook and spoken-word entertainment service. Its catalogue includes audiobooks, podcasts, and Audible Originals across genres such as fiction, business, personal development, history, and education.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                It&apos;s a useful option for people who enjoy listening to books while commuting, exercising, or relaxing.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#f2f2f2]">
              <h3 className="text-lg font-black text-[#056bfa]">
                Amazon Luna
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Amazon Luna is a cloud gaming service that lets users play supported games through compatible devices and an internet connection. Its game selection and membership options vary, with selected gaming benefits also available to eligible Prime members.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#f2f2f2]">
              <h3 className="text-lg font-black text-[#056bfa]">
                Amazon Fire TV Stick
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                The Amazon Fire TV Stick is a streaming device that connects to a compatible television through an HDMI port. It provides access to supported streaming apps, movies, TV shows, and other entertainment services.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Different Fire TV Stick models offer different features, so compare their specifications before choosing one.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#f2f2f2]">
              <h3 className="text-lg font-black text-[#056bfa]">
                Amazon Gift Card
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                An Amazon gift card is a convenient gifting option for people who enjoy shopping on Amazon. Recipients can redeem eligible gift card balances toward qualifying purchases on Amazon.com.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Gift cards are available in different denominations and formats, including digital gift cards that can be sent by email. Check the applicable terms before purchasing or redeeming one.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#f2f2f2]">
              <h3 className="text-lg font-black text-[#056bfa]">
                AWS Cloud Computing
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Amazon Web Services (AWS) is Amazon&apos;s cloud computing platform, offering businesses and developers access to services such as computing power, data storage, databases, networking, analytics, and artificial intelligence tools.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                AWS supports businesses of different sizes with cloud infrastructure that can be scaled according to their technical and operational requirements.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#f2f2f2]">
              <h3 className="text-lg font-black text-[#056bfa]">
                Amazon Associates
              </h3>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Amazon Associates is the company&apos;s affiliate marketing program. It allows eligible content creators, bloggers, publishers, and website owners to earn advertising fees by referring visitors to qualifying Amazon products through special affiliate links.
              </p>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">
                Participants can create product recommendations, shopping guides, and other useful content to help audiences discover products on Amazon.
              </p>
            </div>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              How to Use Amazon Promo Codes on CouponsBit
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Follow these steps to make the most of available Amazon discount codes:
            </p>
            <ol className="list-decimal list-inside space-y-2.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Visit the Amazon store page on CouponsBit.</li>
              <li>Browse the listed promo codes and available product-specific deals.</li>
              <li>Select an offer that matches your intended purchase.</li>
              <li>Click through to Amazon and check the eligible products.</li>
              <li>Add the qualifying items to your shopping cart.</li>
              <li>Enter the promo code in the applicable promotional code field during checkout.</li>
              <li>Apply the code and confirm that the discount is reflected in your order total.</li>
              <li>Complete your purchase after reviewing the final price and delivery details.</li>
            </ol>
            <p className="text-gray-600 font-semibold text-sm pt-2 border-t border-[#f2f2f2]">
              Some Amazon promotions may apply automatically, while others require a coupon code or specific eligibility conditions. Always check the offer details before completing your order.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              Tips to Save More on Amazon Shopping
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Want to get more value from your Amazon purchases? These practical tips can help:
            </p>
            <ul className="list-disc list-inside space-y-2.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>
                <strong className="text-black font-black">Compare product prices:</strong> Check different sellers and product listings before making a purchase.
              </li>
              <li>
                <strong className="text-black font-black">Look for coupons:</strong> Explore eligible product coupons and apply them before checkout.
              </li>
              <li>
                <strong className="text-black font-black">Use Prime benefits:</strong> If you shop frequently, compare the value of Prime membership benefits with your shopping needs.
              </li>
              <li>
                <strong className="text-black font-black">Watch seasonal sales:</strong> Keep an eye on Prime Day, holiday promotions, Black Friday, and other shopping events.
              </li>
              <li>
                <strong className="text-black font-black">Check product reviews:</strong> Read customer feedback and compare specifications to make informed buying decisions.
              </li>
              <li>
                <strong className="text-black font-black">Explore Amazon gift cards:</strong> Consider gift card offers and eligible promotions when planning purchases.
              </li>
              <li>
                <strong className="text-black font-black">Visit CouponsBit:</strong> Check available Amazon promo codes and discounts before placing your next order.
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa]">
              Shop on Amazon and Save More with CouponsBit
            </h3>
            <p>
              From everyday essentials and electronics to holiday gifts, fashion, and home products, Amazon offers a wide selection for almost every shopping requirement. Its wider ecosystem also includes services such as Amazon Prime, Music, Audible, Luna, Pharmacy, and AWS. Whether you&apos;re planning a regular purchase, looking for Amazon Prime Day deals, or exploring Amazon Christmas deals, check CouponsBit before placing your order. Browse the latest Amazon promo codes, product discounts, and special offers to find savings on eligible purchases.
            </p>
          </div>

          {!isReadMore && (
            <div className="absolute bottom-0 left-0 w-full h-36 bg-gradient-to-t from-[#f5f5f5] via-[#f5f5f5]/80 to-transparent pointer-events-none" />
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsReadMore(!isReadMore)}
          className="mt-8 flex items-center gap-2 text-[#056bfa] font-black text-xs uppercase tracking-widest hover:underline cursor-pointer"
        >
          {isReadMore ? "Read Less" : "Read More"}
          <ChevronDown
            className={cn(
              "w-4 h-4 transition-transform duration-200",
              isReadMore && "rotate-180"
            )}
          />
        </button>

        {/* FAQ Section */}
        <div className="faq-section mt-20 space-y-4">
          <h3 className="text-2xl font-black text-black mb-8">
            Frequently Asked Questions
          </h3>

          {[
            {
              q: "1. Where can I find Amazon promo codes?",
              a: "You can visit CouponsBit to explore available Amazon promo codes, discount codes, and product-specific offers. Check each listing for eligible products, discount conditions, and expiry details.",
            },
            {
              q: "2. Does Amazon offer discounts during Christmas?",
              a: "Yes. Amazon features holiday shopping promotions and seasonal deals across categories such as electronics, toys, fashion, home, and gifts. Discounts and availability vary throughout the holiday season.",
            },
            {
              q: "3. What is Amazon Prime Day?",
              a: "Amazon Prime Day is an annual shopping event featuring special deals and discounts for Prime members. It covers multiple product categories, including electronics, home, fashion, beauty, and everyday essentials.",
            },
            {
              q: "4. What is included with Amazon Prime shopping?",
              a: "Amazon Prime combines eligible delivery benefits, exclusive shopping offers, entertainment, music, gaming, and other membership features. The exact benefits depend on the membership and location.",
            },
            {
              q: "5. Can I use Amazon promo codes on all products?",
              a: "No. Amazon promo codes may apply only to selected products, categories, sellers, or qualifying orders. Review the promotion's terms and confirm the discount at checkout.",
            },
            {
              q: "6. What is Amazon Music?",
              a: "Amazon Music is a digital streaming service offering music, playlists, and podcasts. Some listening benefits are included with Prime, while additional features are available through Amazon Music Unlimited.",
            },
            {
              q: "7. What is the difference between Amazon Business and regular Amazon shopping?",
              a: "Regular Amazon shopping is designed primarily for individual consumers, while Amazon Business provides purchasing tools and features tailored to organizations and professional buyers.",
            },
            {
              q: "8. What is Amazon Associates?",
              a: "Amazon Associates is Amazon's affiliate marketing program. It allows eligible website owners, publishers, and content creators to earn advertising fees by referring customers to qualifying products through affiliate links.",
            },
            {
              q: "9. Does Amazon offer gift cards?",
              a: "Yes. Amazon offers physical and digital gift cards in different denominations. Eligible gift card balances can be redeemed toward qualifying purchases on Amazon.com.",
            },
            {
              q: "10. What is AWS cloud computing?",
              a: "AWS, or Amazon Web Services, is Amazon's cloud computing platform. It provides businesses and developers with services for computing, storage, databases, networking, analytics, and more.",
            },
          ].map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={i}
                className="bg-white rounded-[28px] overflow-hidden border border-[#ececec] shadow-sm transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full px-6 sm:px-8 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#fcfcfc] transition-colors cursor-pointer"
                >
                  <span className="text-black font-black text-sm sm:text-base">
                    {faq.q}
                  </span>
                  <div
                    className={cn(
                      "bg-[#f0f0f0] p-2 rounded-xl shrink-0 transition-all duration-200",
                      isOpen && "rotate-180"
                    )}
                    style={isOpen ? { backgroundColor: "#FF9900" } : undefined}
                  >
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-gray-500",
                        isOpen && "text-white"
                      )}
                    />
                  </div>
                </button>

                <div
                  className={cn(
                    "grid transition-all duration-300 px-6 sm:px-8 bg-white",
                    isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="text-gray-600 font-semibold text-sm leading-relaxed pt-3 border-t border-[#f2f2f2]">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="space-y-8">
        <div className="bg-red-50/90 rounded-[36px] p-8 sm:p-10 border border-[#056bfa]/15">
          <h3 className="text-black font-black text-base mb-6 uppercase tracking-widest">
            Popular Amazon Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              "Amazon Promo Code",
              "Amazon Prime Day",
              "Amazon Christmas Deals",
              "Amazon Gift Card",
              "Fire TV Stick",
              "Amazon Echo",
              "Amazon Audible",
              "AWS Cloud",
            ].map((tag) => (
              <span
                key={tag}
                className="bg-white px-4 py-2 rounded-full text-[11px] font-black text-[#056bfa] uppercase tracking-wider shadow-sm border border-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[36px] p-8 sm:p-10 border-2 border-[#f0f0f0] shadow-sm">
          <h3 className="text-black font-black text-base mb-6 uppercase tracking-widest">
            Today&apos;s Top Amazon Deals
          </h3>
          <div className="space-y-5">
            {AMAZON_COUPONS.slice(0, 5).map((coupon, i) => (
              <div
                key={i}
                onClick={() => handleCopy(coupon)}
                className="flex items-center gap-4 group cursor-pointer p-2 -mx-2 rounded-2xl hover:bg-[#fafafa] transition-colors"
              >
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shrink-0">
                  A
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-black font-black text-xs uppercase tracking-wider leading-tight group-hover:text-[#056bfa] transition-colors truncate">
                    {coupon.topLabel} {coupon.mainValue}
                  </p>
                  <p className="text-gray-600 font-medium text-xs truncate leading-snug mt-0.5">
                    {coupon.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy(coupon);
                  }}
                  aria-label={`Get Amazon deal: ${coupon.topLabel} ${coupon.mainValue}`}
                  className="bg-red-50 text-[#056bfa] px-3.5 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider hover:bg-[#056bfa] hover:text-white transition-all active:scale-95 shrink-0 cursor-pointer"
                >
                  Get Deal
                </button>
              </div>
            ))}
          </div>
        </div>
      </aside>

    </div>
  </div>
</section>

        
      </main>

      <Footer />
    </div>
  );
}
