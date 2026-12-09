"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Star,
  Tag,
  Percent,
  Users,
  BadgeCheck,
  ExternalLink, HeartHandshake, ShieldAlert, Calendar, Receipt,
  ShieldCheck,
  PiggyBank,Copy,
  RefreshCw,
  ChevronDown,
  CheckCircle,
  LayoutGrid,
  Search,
  BarChart3,
  Chrome,
  Gift,
  GraduationCap,
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, HELIUM10_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Openart.AI", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782288848/emergent-coupon-code_oeaxoh_aeoxm7.webp", dealText: "Up to 27% OFF", href: "/stores/openart-discount-code" },
  { name: "Talkpal.AI", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782288847/talkpal-coupon-code_gozaoz.webp", dealText: "Save Up to 69%", href: "/stores/talkpal-discount-code" },
  { name: "Krisp.AI", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782730730/krisp-logo_ajv3iv.webp", dealText: "Save 50% OFF", href: "/stores/krisp-discount-code" },
  { name: "Sintra", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1781776169/sintra-coupon-code_piyu2d.webp", dealText: "Up to 70% OFF", href: "/stores/sintra-discount-code" },
  { name: "Upwork", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1785130860/upwork-logo_ki4h2l.webp", dealText: "Plans From $15", href: "/stores/upwork-discount-code" },
  { name: "Hostinger", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1785130842/hostinger-logo_m9ubvs.webp", dealText: "Up To 80% OFF", href: "/stores/hostinger-discount-code" },
];

const STORE_URL = "https://i.helium10.com/c/4303217/3054775/37271?subId1=1016b";

export default function Helium10CouponsContent() {
  const [showToast, setShowToast] = useState(false);
  const [toastCode, setToastCode] = useState("");
  const [isReadMore, setIsReadMore] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);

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
      {showModal && activeModalCoupon && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-16 h-16 bg-[#e8f6f8] rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-[#056bfa] font-black text-3xl italic">H</span>
            </div>
            <h3 className="text-black font-black text-xl mb-2">Coupon Code Copied!</h3>
            <div className="bg-[#e8f6f8] border border-[#056bfa]/20 rounded-2xl px-6 py-3 mb-6">
              <span className="text-[#056bfa] font-black text-2xl font-mono">{activeModalCoupon.code}</span>
            </div>
            <a
              href={STORE_URL}
              target="_blank"
              rel="nofollow noopener noreferrer"
              onClick={() => setShowModal(false)}
              className="block w-full bg-[#056bfa] text-white font-black py-4 rounded-2xl mb-3 hover:bg-[#005f91] transition-colors"
            >
              Continue to Store →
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

      <main>
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl py-3.5">
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link href="/" className="text-[#056bfa] hover:underline">Home</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <Link href="/stores" className="text-[#056bfa] hover:underline">Stores</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <span className="text-black font-extrabold">Helium 10</span>
            </nav>
          </div>
        </div>

        {/* Store Header */}
        <section className="bg-white py-4 md:py-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              <div className="lg:w-[45%]">
                <div className="flex flex-col sm:flex-row items-start gap-6 mb-0 md:mb-8">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#f0f0f0] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <Image src="https://res.cloudinary.com/couponsbit/image/upload/v1789640583/helium_10_logo_gt6opp.webp" alt="Helium 10" width={112} height={112} sizes="112px" className="w-full h-full object-contain" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Helium 10 Discount Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-40" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(11.3k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Grow your Amazon business for less with Helium 10 Promo Code ACLOUDS20, which gives 20% off your first 6 months on eligible plans. Prefer long-term savings? Use ACLOUDS10 to receive 10% off every month for life. Helium 10 includes powerful tools for product research, keyword tracking, listing optimization, analytics, and inventory management. These verified offers are available in Dec 2026. If you're searching for a Helium 10 Discount Code, these hand-picked deals help reduce your subscription costs while scaling your business.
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

                <div className="hidden md:grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 md:pl-[136px]">
                  {[
                    { icon: Tag, val: "7", label: "Offers" },
                    { icon: Percent, val: "150+", label: "Deals" },
                    { icon: Users, val: "2M+", label: "Shoppers" },
                    { icon: BadgeCheck, val: "100%", label: "Verified" }
                  ].map((stat, i) => (
                    <div key={i} className="flex items-center gap-2">
                       <stat.icon className="w-4.5 h-4.5 text-[#056bfa]" />
                       <div>
                         <div className="text-black font-black text-xs leading-none">{stat.val}</div>
                         <p className="text-gray-500 font-bold text-[12px] uppercase mt-0.5">{stat.label}</p>
                       </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hidden md:block flex-1">
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg group">
                  <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: 1 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                      <img src="https://res.cloudinary.com/couponsbit/image/upload/v1789732193/48_cjp5ai.webp" alt="Helium 10 Discount Code" width={800} height={350} className="w-full h-full object-contain bg-[#f8f8f8]" fetchPriority="high" />
                    </a>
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
                  <h2 className="text-2xl font-black text-black leading-tight">Helium 10 Discount Codes & Offers</h2>
                </div>

                {HELIUM10_COUPONS.map((coupon) => (
                  <div key={coupon.id} id={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#006d9b] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
                          <div className="absolute -right-3 top-8 sm:top-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="absolute -right-3 bottom-8 sm:bottom-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="text-center px-1">
                            <p className="uppercase tracking-[10px] sm:tracking-[5px] text-[8px] sm:text-[15px] font-semibold leading-3">{coupon.topLabel}</p>
                            <div className={`${coupon.valueFontClass} font-extrabold leading-none mt-2`}>{coupon.mainValue}</div>
                            <p className="uppercase text-[8px] sm:text-[13px] font-semibold leading-3 mt-1">{coupon.offText}</p>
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
                          <div className="w-full lg:w-[210px] flex flex-col items-center justify-center px-3 sm:px-5 py-3 sm:py-6">
                            <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" aria-label={`Shop Helium 10: ${coupon.title}`} className="w-full lg:w-auto bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block">Get Deal</a>
                            {coupon.code && (
                              <button type="button" onClick={() => handleCopy(coupon)} className="w-full lg:w-auto flex items-center justify-between gap-3 border-2 border-dashed border-[#056bfa] rounded-2xl px-4 py-2.5 bg-white hover:bg-[#e8f6f8] transition-colors mt-4">
                                <span className="font-mono font-black text-[#056bfa] text-sm tracking-widest">{coupon.code}</span>
                                <span className="flex items-center gap-1 text-[#056bfa] font-bold text-[11px] uppercase shrink-0">
                                  <Copy className="w-3.5 h-3.5" />
                                  Copy
                                </span>
                              </button>
                            )}
                            {coupon.code2 && (
                              <button type="button" onClick={() => { navigator.clipboard.writeText(coupon.code2!); setToastCode(coupon.code2!); setShowToast(true); setTimeout(() => setShowToast(false), 2000); }} className="w-full lg:w-auto flex items-center justify-between gap-3 border-2 border-dashed border-[#056bfa] rounded-2xl px-4 py-2.5 bg-white hover:bg-[#e8f6f8] transition-colors mt-2">
                                <span className="font-mono font-black text-[#056bfa] text-sm tracking-widest">{coupon.code2}</span>
                                <span className="flex items-center gap-1 text-[#056bfa] font-bold text-[11px] uppercase shrink-0">
                                  <Copy className="w-3.5 h-3.5" />
                                  Copy
                                </span>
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
    What Can You Do with Helium 10?
  </h3>

  <div className="space-y-2 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    <p>
      Helium 10 is an all-in-one e-commerce software platform built primarily for Amazon sellers. It offers tools to help manage different aspects of an online selling business, from product discovery to listing optimization and performance tracking.
    </p>
    <p className="font-extrabold text-[#1A1A2E] pt-1">
      Here are some of its key capabilities:
    </p>
  </div>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Product Research:</span>{" "}
      <span className="text-[#2C2C40]">
        Discover potential products, evaluate market demand and analyse competition before deciding what to sell on Amazon.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Keyword Research:</span>{" "}
      <span className="text-[#2C2C40]">
        Find relevant search terms that shoppers use to discover products and identify opportunities to improve your listings.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Listing Optimization:</span>{" "}
      <span className="text-[#2C2C40]">
        Improve product titles, descriptions, bullet points and keyword placement to make your listings more relevant to customer searches.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Competitor Analysis:</span>{" "}
      <span className="text-[#2C2C40]">
        Monitor competing products, understand market trends and evaluate the competitive landscape.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Inventory Management:</span>{" "}
      <span className="text-[#2C2C40]">
        Track stock levels and manage inventory-related activities to support your selling operations.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Sales Analytics:</span>{" "}
      <span className="text-[#2C2C40]">
        Review business performance and access useful insights to make more informed decisions.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Amazon Advertising:</span>{" "}
      <span className="text-[#2C2C40]">
        Explore tools designed to help sellers manage and optimize their advertising campaigns.
      </span>
    </li>
  </ul>
</div>

                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                   <h3 className="text-black font-black text-lg mb-6">Top Categories</h3>
                   <div className="space-y-1">
                      {[
                        { icon: Search, name: "Product Research", count: "20+", color: "text-blue-500", href: "/categories/software" },
                        { icon: BarChart3, name: "Keyword Research", count: "15+", color: "text-purple-500", href: "/categories/software" },
                        { icon: Chrome, name: "Free Tools", count: "10+", color: "text-orange-500", href: "/categories/software" },
                        { icon: Gift, name: "Plan Deals", count: "10+", color: "text-pink-500", href: "/categories/software" },
                        { icon: GraduationCap, name: "Student Offers", count: "5+", color: "text-teal-500", href: "/categories/software" },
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
    Why Choose Helium 10 for Your Amazon Business?
  </h3>

  <div className="space-y-2 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    <p>
      Running an Amazon business involves multiple activities, including researching products, finding profitable keywords, managing inventory and optimizing product listings. Handling these tasks through separate platforms can increase operational complexity.
    </p>
    <p>
      Helium 10 brings several e-commerce tools together, helping sellers streamline their workflows and access useful business insights from one platform.
    </p>
    <p className="font-extrabold text-[#1A1A2E] pt-1">
      Here are some reasons Amazon sellers consider Helium 10:
    </p>
  </div>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Simplified Product Discovery:</span>{" "}
      <span className="text-[#2C2C40]">
        Research potential products and evaluate opportunities before investing in inventory.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Better Keyword Insights:</span>{" "}
      <span className="text-[#2C2C40]">
        Identify relevant keywords to improve product listing strategies.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Listing Improvements:</span>{" "}
      <span className="text-[#2C2C40]">
        Find opportunities to make product listings more relevant to customer searches.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Competitor Research:</span>{" "}
      <span className="text-[#2C2C40]">
        Understand competing products and changing market trends.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Business Performance Tracking:</span>{" "}
      <span className="text-[#2C2C40]">
        Review sales and other important business metrics.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Multiple Seller Tools:</span>{" "}
      <span className="text-[#2C2C40]">
        Access different features for managing and growing an Amazon business.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Whether you're a new seller exploring Amazon FBA or an experienced entrepreneur managing multiple products, Helium 10 offers tools that can support your e-commerce operations.
  </p>
</div>


              </div>
            </div>
          </div>
        </section>

        {/* More Stores */}
        <section className="py-20 bg-white border-t border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-2xl font-black text-black mb-10">More Stores You'll Love</h2>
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

        {/* SEO Text Section */}
        <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Main Content Column */}
      <div className="prose max-w-none">
        
        {/* Main Title - Top Heading in H2 */}
        <h2 className="text-3xl font-black text-black mb-10 leading-tight italic">
          Helium 10 Promo Code: Get 20% Off for 6 Months &amp; 10% Off for Life
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Starting and growing an Amazon business takes more than finding products to sell. Sellers need to research profitable opportunities, understand customer search trends, optimize product listings and keep track of competitors. Managing all these activities separately can be time-consuming, which is why having the right e-commerce tools matters. Helium 10 brings several of these essential capabilities together in one platform, helping Amazon sellers manage and grow their businesses more efficiently.
          </p>

          <p>
            Whether you&apos;re launching your first Amazon FBA business or managing an established online store, Helium 10 offers tools to support different stages of selling. You can also reduce your subscription expenses with exclusive Helium 10 promo codes on CouponsBit. Use ACLOUDS10 to get 10% off for life or apply ACLOUDS20 to receive 20% off for the first 6 months. Compare both offers and choose the one that best suits your business needs.
          </p>

            <div className="my-12 overflow-x-auto rounded-[24px] border-2 border-gray-100 bg-white shadow-sm">
  <table className="w-full min-w-[1040px] border-collapse text-left">
    <thead>
      <tr className="bg-[#056BFA] rounded-tl-[24px] rounded-tr-[24px] rounded-bl-none rounded-br-none">
        <th className="p-5 text-[15px] font-black uppercase tracking-wider text-white rounded-l-xl">
          Offer
        </th>
        <th className="p-5 text-[15px] font-black uppercase tracking-wider text-white">
          Discount / Price
        </th>
        <th className="p-5 text-[15px] font-black uppercase tracking-wider text-white">
          ACLOUDS10
        </th>
        <th className="p-5 text-[15px] font-black uppercase tracking-wider text-white">
          ACLOUDS20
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
          Helium 10 Discount Code – 25% Off Today
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          Up to 25% Off
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS10
          </span>
          <div className="mt-1 text-[12px] text-gray-500">10% off/mo for life</div>
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS20
          </span>
          <div className="mt-1 text-[12px] text-gray-500">20% off first 6 mos</div>
        </td>
        <td className="p-5 align-middle text-gray-500">
          Eligible Helium 10 plans
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Headline 25% may not match listed codes; verify discount per plan
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Product research, keyword tracking &amp; listing optimization plans
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Helium 10 Discount Code – Platinum Plan from $96.75/Month
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          From $96.75/mo
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS10
          </span>
          <div className="mt-1 text-[12px] text-gray-500">10% off/mo for life</div>
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS20
          </span>
          <div className="mt-1 text-[12px] text-gray-500">20% off first 6 mos</div>
        </td>
        <td className="p-5 align-middle text-gray-500">
          Platinum Plan subscribers
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Confirm whether $96.75 is base price or already discounted
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Platinum Plan (keyword research, listing optimization &amp; analytics)
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Helium 10 Promo Code – 20% Off for 6 Months
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          20% Off First 6 Mos
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS10
          </span>
          <div className="mt-1 text-[12px] text-gray-500">10% off/mo for life</div>
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS20
          </span>
          <div className="mt-1 text-[12px] text-gray-500">20% off first 6 mos</div>
        </td>
        <td className="p-5 align-middle text-gray-500">
          New Amazon sellers
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Applies to eligible subscriptions only
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Eligible Helium 10 plans for new sellers
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Helium 10 Promo Code – 20% Off on Popular Plans
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          20% Off Popular Plans
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS10
          </span>
          <div className="mt-1 text-[12px] text-gray-500">10% off/mo for life</div>
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS20
          </span>
          <div className="mt-1 text-[12px] text-gray-500">20% off first 6 mos</div>
        </td>
        <td className="p-5 align-middle text-gray-500">
          Amazon sellers growing their store
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Applies to eligible popular plans
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Popular plans (product research &amp; keyword tools)
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Helium 10 Voucher Code – 10% Off Every Month
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          10% Off Every Month
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS10
          </span>
          <div className="mt-1 text-[12px] text-gray-500">10% off/mo for life</div>
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS20
          </span>
          <div className="mt-1 text-[12px] text-gray-500">20% off first 6 mos</div>
        </td>
        <td className="p-5 align-middle text-gray-500">
          Qualifying plan subscribers (new users may pick ACLOUDS20)
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Qualifying plans only; compare total savings over your subscription length
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Qualifying Helium 10 subscriptions
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Helium 10 Voucher Code – 25% Off for the First 6 Months
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          Up to 25% First 6 Mos
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS10
          </span>
          <div className="mt-1 text-[12px] text-gray-500">10% off/mo for life</div>
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS20
          </span>
          <div className="mt-1 text-[12px] text-gray-500">20% off first 6 mos</div>
        </td>
        <td className="p-5 align-middle text-gray-500">
          New users building an Amazon business
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Listed codes give 20% off first 6 mos or 10% off/mo for life where applicable
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Eligible Helium 10 subscriptions
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Helium 10 Coupon Code – 10% Off Every Month for Life
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          10% Off/Mo for Life
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS10
          </span>
          <div className="mt-1 text-[12px] text-gray-500">10% off/mo for life</div>
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS20
          </span>
          <div className="mt-1 text-[12px] text-gray-500">20% off first 6 mos</div>
        </td>
        <td className="p-5 align-middle text-gray-500">
          Eligible &amp; new subscribers
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Eligible seller tools only; verify lifetime discount terms before relying on them
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Eligible Helium 10 seller tools
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Helium 10 Coupon Code – 50% Off Diamond Annual Plan
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          Up to 50% Off Annual
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS10
          </span>
          <div className="mt-1 text-[12px] text-gray-500">10% off/mo for life</div>
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS20
          </span>
          <div className="mt-1 text-[12px] text-gray-500">20% off first 6 mos</div>
        </td>
        <td className="p-5 align-middle text-gray-500">
          Diamond Annual &amp; eligible plan buyers
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Check whether the 50% annual offer and promo codes can be combined
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Diamond Annual Plan &amp; eligible plans
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Helium 10 Referral Code – 50% Off Sitewide
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          Up to 50% Off Sitewide
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS10
          </span>
          <div className="mt-1 text-[12px] text-gray-500">10% off/mo for life</div>
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS20
          </span>
          <div className="mt-1 text-[12px] text-gray-500">20% off first 6 mos</div>
        </td>
        <td className="p-5 align-middle text-gray-500">
          Sellers on eligible plans
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Up to 50% may not apply to every plan; check eligibility at checkout
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Eligible Helium 10 subscriptions and plans
        </td>
      </tr>

      <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Helium 10 Referral Code – 25% Off for New Users
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          25% Off Offer
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS10
          </span>
          <div className="mt-1 text-[12px] text-gray-500">10% off/mo for life</div>
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS20
          </span>
          <div className="mt-1 text-[12px] text-gray-500">20% off first 6 mos</div>
        </td>
        <td className="p-5 align-middle text-gray-500">
          New customers on a first subscription
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Compare ACLOUDS20 vs. ACLOUDS10 based on how long you plan to subscribe
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Product research, keyword tools &amp; listing optimization plans
        </td>
      </tr>

      <tr className="transition-colors hover:bg-gray-50/50">
        <td className="max-w-[220px] p-5 align-middle font-black text-black">
          Helium 10 Deals – 20% Off Sitewide
        </td>
        <td className="p-5 align-middle font-black text-[#056BFA]">
          20% Off Sitewide
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS10
          </span>
          <div className="mt-1 text-[12px] text-gray-500">10% off/mo for life</div>
        </td>
        <td className="p-5 align-middle">
          <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 font-mono text-[13px] font-black text-[#056BFA]">
            ACLOUDS20
          </span>
          <div className="mt-1 text-[12px] text-gray-500">20% off first 6 mos</div>
        </td>
        <td className="p-5 align-middle text-gray-500">
          Amazon sellers on eligible sitewide plans
        </td>
        <td className="max-w-[240px] p-5 align-middle text-gray-500">
          Covers eligible plans across the site only
        </td>
        <td className="max-w-[220px] p-5 align-middle text-gray-500">
          Research, analytics, inventory &amp; listing management tools
        </td>
      </tr>
    </tbody>
  </table>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Latest Helium 10 Promo Codes and Offers
              </h3>

              <p>
                Looking for a better deal on your Helium 10 subscription? CouponsBit brings you two exclusive promotional codes that can help you save on your subscription.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Helium 10 Coupon Code</th>
                      <th className="p-4 font-bold">Discount Benefit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">ACLOUDS10</td>
                      <td className="p-4">Get 10% off for life</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">ACLOUDS20</td>
                      <td className="p-4">Get 20% off for the first 6 months</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Both Helium 10 promo codes offer different savings opportunities. If you&apos;re planning to use the platform for the long term, ACLOUDS10 provides a continuing 10% discount. On the other hand, ACLOUDS20 offers a higher introductory discount during your first six months.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Get 10% Off for Life with Helium 10 Promo Code ACLOUDS10
              </h3>

              <p>
                Planning to use Helium 10 as a long-term business tool? The exclusive CouponsBit coupon code ACLOUDS10 helps you save 10% on your eligible subscription for life.
              </p>

              <p>
                This offer is particularly useful for Amazon sellers who regularly rely on product research, keyword tracking, listing optimization and business analytics. Instead of paying the full subscription price, you can continue enjoying a 10% discount throughout the eligible subscription period, subject to the applicable promotional terms.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Get 20% Off for the First 6 Months with Helium 10 Promo Code ACLOUDS20
              </h3>

              <p>
                If you&apos;re new to Helium 10 or looking to explore its features with a higher introductory discount, ACLOUDS20 is another offer worth considering.
              </p>

              <p>
                Apply this exclusive CouponsBit promo code to receive 20% off your eligible subscription for the first six months. The introductory savings can help reduce your initial software expenses while you explore Helium 10&apos;s tools and determine how they fit into your Amazon selling strategy.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Apply a Helium 10 Promo Code on CouponsBit
              </h3>

              <p>
                Using a Helium 10 discount code is simple. Follow these steps to redeem your preferred offer:
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Visit the Helium 10 store page on CouponsBit.</li>
                <li>Choose your preferred discount code: ACLOUDS10 for 10% off for life or ACLOUDS20 for 20% off the first six months.</li>
                <li>Visit the official Helium 10 website through the available offer link.</li>
                <li>Explore the subscription plans and select one that suits your business requirements.</li>
                <li>Proceed to checkout and enter your selected coupon code in the promotional code field, if applicable.</li>
                <li>Apply the code and verify that the discount is reflected in your subscription price.</li>
                <li>Complete your subscription and start exploring Helium 10&apos;s e-commerce tools.</li>
              </ol>

              <p>
                Review the promotional conditions and subscription eligibility before completing your purchase.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Frequently Asked Questions About Helium 10 Coupon Codes
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                1. What is the CouponsBit coupon code for Helium 10?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                CouponsBit offers two exclusive Helium 10 discount codes: ACLOUDS10 for 10% off for life and ACLOUDS20 for 20% off for the first six months.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                2. How can I get 10% off Helium 10 for life?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Use the Helium 10 discount code ACLOUDS10 from CouponsBit when subscribing to an eligible plan. It provides a 10% lifetime discount, subject to applicable promotional terms.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                3. How can I get 20% off Helium 10 for the first six months?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Visit CouponsBit, copy the promotional code ACLOUDS20 and apply it to your eligible Helium 10 subscription at checkout to receive 20% off for the first six months.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                4. Which Helium 10 coupon code should I use?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                If you want a higher introductory discount, ACLOUDS20 offers 20% off for the first six months. If you prefer ongoing subscription savings, ACLOUDS10 offers 10% off for life. Compare the benefits and choose according to your subscription requirements.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                5. What is Helium 10 used for?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Helium 10 is an e-commerce software platform primarily used by Amazon sellers for product research, keyword discovery, listing optimization, competitor analysis, inventory management and business analytics.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                6. Is Helium 10 suitable for beginners?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Helium 10 offers tools that can help beginners research products, identify relevant keywords and optimize Amazon listings while learning how to manage an online selling business.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                7. Does Helium 10 offer different subscription plans?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Helium 10 offers different subscription options with varying features and usage limits. You can compare the available plans on its official website and choose one that fits your business requirements.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                8. Can I combine both Helium 10 coupon codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The two CouponsBit offers are separate promotional options. You should choose the code that provides the most suitable discount for your subscription. Combining both codes is subject to Helium 10&apos;s promotional terms.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                9. Where can I find the latest Helium 10 promo codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can visit the Helium 10 store page on CouponsBit to explore available coupon codes, subscription discounts and promotional offers before signing up.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Start Growing Your Amazon Business with Helium 10 and Save with CouponsBit
          </h3>

          <p>
            Building a successful Amazon business requires the right research, planning and tools to manage everyday operations. Helium 10 brings essential e-commerce capabilities together, helping sellers discover product opportunities, improve listings, research keywords and monitor business performance.
          </p>

          <p>
            Before subscribing, visit CouponsBit to take advantage of exclusive Helium 10 discounts. Use ACLOUDS10 for 10% off for life or ACLOUDS20 for 20% off for the first six months. Compare both offers, select the one that suits your business goals and get more value from your Helium 10 subscription.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f6f8] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Helium 10 Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Helium 10 Coupons", "ACLOUDS10 Code", "ACLOUDS20 Code", "Amazon FBA Tools", "Keyword Research", "Listing Optimization", "CouponsBit Home"].map(tag => (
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
