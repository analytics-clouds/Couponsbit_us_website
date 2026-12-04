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
  Tv,
  Plane,
  Code,
  Zap,
  LayoutGrid,
  Smartphone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, FERRARI_WORLD_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Klook",    logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002063/klook-logo_alzz2a.webp",   dealText: "Up To 50% OFF",    href: "/stores/klook-discount-code" },
  { name: "Booking",  logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787639269/booking-logo_dtnn30.webp",               dealText: "Up To 40% OFF",    href: "/stores/booking-promo-code" },
  { name: "Agoda",    logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782892785/agoda-coupon-code_abuhau.jpg",           dealText: "Up To 60% OFF",    href: "/stores/agoda-discount-code" },
  { name: "Expedia",  logo: "https://res.cloudinary.com/couponsbit/image/upload/v1783502778/Expedia-coupon-code_k8dosy.jpg",        dealText: "Up To 30% OFF",    href: "/stores/expedia-discount-code" },
  { name: "TrainPal", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782114026/trainpal-logo_lkwb0o.webp",             dealText: "Up To 50% OFF",    href: "/stores/trainpal-discount-code" },
  { name: "Airalo",   logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784895740/airalo-logo_fc6u6p.webp",               dealText: "USA eSIM From $4.50", href: "/stores/airalo-discount-code" },
];

const STORE_URL = "https://performance.gotrackier.com/click?campaign_id=3499&pub_id=1015";

export default function FerrariWorldCouponsContent() {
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

      {showModal && activeModalCoupon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center" onClick={(e) => e.stopPropagation()}>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-black font-black text-xl mb-2">Coupon Code Copied!</h3>
            <div className="bg-[#f0f7ff] border border-[#056bfa]/20 rounded-2xl px-6 py-3 mb-6">
              <span className="text-[#056bfa] font-black text-2xl font-mono">{activeModalCoupon.code}</span>
            </div>
            <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" onClick={() => setShowModal(false)} className="block w-full bg-[#056bfa] text-white font-black py-4 rounded-2xl mb-3 hover:bg-[#005f91] transition-colors">
              Continue to Ferrari World →
            </a>
            <button onClick={() => setShowModal(false)} className="text-gray-500 font-bold text-sm hover:text-black transition-colors">Close Window</button>
          </div>
        </div>
      )}

      <div className={cn("fixed top-20 right-6 z-[60] bg-white rounded-2xl shadow-2xl border border-[#f0f0f0] p-4 flex items-center gap-3 transition-all duration-300 transform", showToast ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0 pointer-events-none")}>
        <div className="bg-[#f0fdf4] p-2 rounded-full"><CheckCircle className="w-5 h-5 text-[#22c55e]" /></div>
        <div>
          <p className="font-black text-black text-sm">Code Copied!</p>
          <p className="text-gray-500 text-xs font-bold font-mono">{toastCode}</p>
        </div>
      </div>

      <main>
        <div className="bg-white border-b border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl py-3.5">
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link href="/" className="text-[#056bfa] hover:underline">Home</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <Link href="/stores" className="text-[#056bfa] hover:underline">Stores</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <span className="text-black font-extrabold">Ferrari World</span>
            </nav>
          </div>
        </div>

        <section className="bg-white py-4 md:py-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              <div className="lg:w-[45%]">
                <div className="flex flex-col sm:flex-row items-start gap-6 mb-0 md:mb-8">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#f0f0f0] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/ferrari-logo.webp" alt="Ferrari World" width={112} height={112} className="w-full h-full object-contain" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Ferrari World Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-70" />
                      </div>
                      <span className="text-black font-black text-sm">4.8</span>
                      <span className="text-gray-600 font-bold text-sm">(2.1k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-7 max-w-[400px] text-justify">
                      Enjoy more value during your Yas Island visit with a Ferrari World promo code in Dec 2026. Verified offers include up to 25% off dining and shopping for eligible members, up to 20% off W Abu Dhabi Yas Island stays, and up to 20% off Yas Plaza Hotels offers. Looking for a discount code? These regularly updated benefits help visitors save on restaurants, hotels, and experiences while exploring Ferrari World and nearby Yas Island attractions.
                    </p>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 mb-2 bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-colors">
                      Visit Store <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="hidden md:grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 md:pl-32">
                  {[
                    { icon: Tag, val: "8", label: "Coupons" },
                    { icon: Percent, val: "20%", label: "Max Off" },
                    { icon: Users, val: "40+", label: "Rides" },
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

              <div className="hidden md:block flex-1">
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg group bg-gradient-to-br from-[#dc143c] to-[#9b1026] flex items-center justify-center">
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 0 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Theme Park Tickets</p>
                      <p className="text-6xl font-black">20%</p>
                      <p className="text-2xl font-bold mt-1">OFF Park Tickets</p>
                      <p className="text-sm opacity-80 mt-3">World's largest indoor theme park</p>
                    </a>
                  </div>
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 1 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Annual Passes</p>
                      <p className="text-6xl font-black">SAVE</p>
                      <p className="text-2xl font-bold mt-1">On Annual Passes</p>
                      <p className="text-sm opacity-80 mt-3">Unlimited access all year</p>
                    </a>
                  </div>
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 2 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Online Booking</p>
                      <p className="text-6xl font-black">FREE</p>
                      <p className="text-2xl font-bold mt-1">Upgrade With Online Booking</p>
                      <p className="text-sm opacity-80 mt-3">Skip the queue with e-tickets</p>
                    </a>
                  </div>
                  <button onClick={() => setActiveSlide((prev) => (prev - 1 + 3) % 3)} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-white rotate-180" />
                  </button>
                  <button onClick={() => setActiveSlide((prev) => (prev + 1) % 3)} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                    {[0, 1, 2].map((i) => (
                      <button key={i} onClick={() => setActiveSlide(i)} className={cn("w-2 h-2 rounded-full transition-all", activeSlide === i ? "bg-white w-5" : "bg-white/50")} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="hidden md:block bg-[#f5f5f5] py-5 border-y border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
              {[
                { icon: Star, title: "Top Deals", sub: "Best offers handpicked for you" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank, title: "Big Savings", sub: "Save more on every visit" },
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

        <section className="py-6 md:py-16 bg-white overflow-hidden">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="top-offers lg:w-[65%]">
                <div className="mb-8">
                  <h2 className="text-2xl font-black text-black leading-tight">Ferrari World Promo Codes & Theme Park Ticket Deals</h2>
                  <p className="text-gray-500 font-bold text-sm tracking-wide mt-1">8 Coupons & Offers Available</p>
                </div>

                {FERRARI_WORLD_COUPONS.map((coupon) => (
                  <div key={coupon.id} id={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#006d9b] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
                          <div className="absolute -right-3 top-8 sm:top-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="absolute -right-3 bottom-8 sm:bottom-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="text-center px-1">
                            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[8px] sm:text-[9px] font-semibold leading-3">{coupon.topLabel}</p>
                            <div className="text-[24px] sm:text-5xl font-extrabold leading-none mt-2">{coupon.mainValue}</div>
                            <p className="text-[11px] sm:text-sm font-bold mt-2 uppercase">{coupon.offText}</p>
                          </div>
                        </div>
                        <div className="flex-1 flex flex-col lg:flex-row min-w-0">
                          <div className="flex-1 px-3 sm:px-6 py-3 sm:py-5 border-b lg:border-b-0 lg:border-r border-dashed border-gray-300 min-w-0">
                            <div className="flex flex-wrap gap-2 mb-3">
                              <span className="bg-red-100 text-red-700 text-[7px] sm:text-[9px] font-bold px-2 sm:px-3 py-1 rounded-full uppercase whitespace-nowrap">Limited Time</span>
                              <span className="bg-green-100 text-green-700 text-[7px] sm:text-[9px] font-bold px-2 sm:px-3 py-1 rounded-full uppercase whitespace-nowrap">Verified Deal</span>
                            </div>
                            <h3 className="text-[15px] sm:text-[22px] font-extrabold text-[#061b3a] leading-[22px] sm:leading-snug">{coupon.title}</h3>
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
                          <div className="w-full lg:w-[210px] flex flex-col items-center justify-center px-3 sm:px-5 py-3 sm:py-6 gap-3">
                            {coupon.code && (
                              <button onClick={() => handleCopy(coupon)} className="w-full bg-white border-2 border-dashed border-[#056bfa] text-[#056bfa] font-black text-sm px-4 py-2.5 rounded-xl flex items-center justify-between gap-2 hover:bg-[#f0f7ff] transition-colors">
                                <span className="font-mono">{coupon.code}</span>
                                <Copy className="w-4 h-4 shrink-0" />
                              </button>
                            )}
                            <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" aria-label={`Get Ferrari World deal: ${coupon.title}`} className="w-full bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block">
                              Get Deal
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:w-[35%] space-y-8">
                <div className="w-full flex justify-center mb-6">
                  <a href="https://www.google.com/preferences/source?q=couponsbit.us" target="_blank" rel="nofollow noopener noreferrer" className="inline-block transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg">
                    <img src="https://res.cloudinary.com/couponsbit/image/upload/v1788251342/google_preferred_source_badge_light_en_j9wixw.png" alt="Add as a preferred source on Google" width={280} height={70} className="w-full max-w-[260px] h-auto object-contain" />
                  </a>
                </div>

                <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Why Visit Ferrari World Abu Dhabi?
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Here are five reasons why Ferrari World deserves a place on your Abu Dhabi itinerary.
  </p>

  <div className="space-y-4 text-xs font-semibold text-[#2C2C40]">
    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        1. Experience High-Speed Roller Coasters
      </p>
      <p className="leading-relaxed">
        If you enjoy adrenaline-filled attractions, Ferrari World offers exciting rides inspired by Ferrari's motorsport legacy. Formula Rossa is particularly famous for reaching speeds of up to 240 km/h.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        2. Explore Ferrari's Racing Heritage
      </p>
      <p className="leading-relaxed">
        The park celebrates Ferrari's history through racing-themed attractions, interactive displays, simulators, and experiences inspired by the world of motorsports.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        3. Enjoy Family-Friendly Attractions
      </p>
      <p className="leading-relaxed">
        Ferrari World isn't only for thrill seekers. Younger visitors can enjoy attractions such as Junior Grand Prix, Bell' Italia, and Nello's Adventureland.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        4. Experience Ferrari-Inspired Driving Activities
      </p>
      <p className="leading-relaxed">
        Visitors can explore special driving and passenger experiences around Yas Island, subject to availability, age, and eligibility requirements.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        5. Enjoy an Indoor Theme Park
      </p>
      <p className="leading-relaxed">
        Ferrari World is fully air-conditioned, allowing visitors to enjoy its attractions throughout the year without worrying about Abu Dhabi's outdoor temperatures.
      </p>
    </div>
  </div>
</div>

                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                  <h3 className="text-black font-black text-lg mb-6">Top Categories</h3>
                  <div className="space-y-1">
                    {[
                      { icon: Plane, name: "Travel", count: "420+", color: "text-teal-500", href: "/categories/travel" },
                      { icon: Tv, name: "Entertainment", count: "210+", color: "text-purple-500", href: "/categories/entertainment" },
                      { icon: Laptop, name: "Electronics", count: "850+", color: "text-blue-500", href: "/categories/electronics" },
                      { icon: Zap, name: "Mobile & Telecom", count: "320+", color: "text-green-500", href: "/categories/mobile" },
                      { icon: Code, name: "Software & Digital", count: "300+", color: "text-violet-500", href: "/categories/software" }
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

                <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 sm:p-8 shadow-xs text-left max-w-3xl mx-auto my-6">
  {/* Header */}
  <div className="border-b border-[#E8E8F0] pb-4 mb-5">
    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#056BFA] bg-[#056BFA]/10 px-3 py-1 rounded-full mb-2">
      Smart Savings Guide
    </span>
    <h3 className="font-extrabold text-[#1A1A2E] text-xl tracking-tight">
      Tips to Save More on Ferrari World Tickets
    </h3>
    <p className="text-sm text-[#4A4A68] mt-1 leading-relaxed">
      Want to enjoy more attractions without overspending? These tips can help you plan your visit economically.
    </p>
  </div>

  {/* Simple Clean List */}
  <div className="space-y-4">
    <div className="flex items-start gap-3">
      <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 flex-shrink-0"></span>
      <div>
        <h4 className="font-bold text-[#1A1A2E] text-sm">Book tickets online</h4>
        <p className="text-xs sm:text-sm text-[#4A4A68] leading-relaxed mt-0.5">
          Check online ticket prices against counter prices to find better deals.
        </p>
      </div>
    </div>

    <div className="flex items-start gap-3">
      <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 flex-shrink-0"></span>
      <div>
        <h4 className="font-bold text-[#1A1A2E] text-sm">Compare multi-park passes</h4>
        <p className="text-xs sm:text-sm text-[#4A4A68] leading-relaxed mt-0.5">
          If you plan to visit more than one Yas Island attraction, compare available multi-park ticket options.
        </p>
      </div>
    </div>

    <div className="flex items-start gap-3">
      <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 flex-shrink-0"></span>
      <div>
        <h4 className="font-bold text-[#1A1A2E] text-sm">Look for seasonal promotions</h4>
        <p className="text-xs sm:text-sm text-[#4A4A68] leading-relaxed mt-0.5">
          Check for special offers during holidays, school breaks, and major travel seasons.
        </p>
      </div>
    </div>

    <div className="flex items-start gap-3">
      <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 flex-shrink-0"></span>
      <div>
        <h4 className="font-bold text-[#1A1A2E] text-sm">Check ticket inclusions</h4>
        <p className="text-xs sm:text-sm text-[#4A4A68] leading-relaxed mt-0.5">
          Compare general admission, VIP experiences, and add-ons before choosing a ticket.
        </p>
      </div>
    </div>

    <div className="flex items-start gap-3">
      <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 flex-shrink-0"></span>
      <div>
        <h4 className="font-bold text-[#1A1A2E] text-sm">Plan your visit in advance</h4>
        <p className="text-xs sm:text-sm text-[#4A4A68] leading-relaxed mt-0.5">
          Check ride availability, height restrictions, and opening hours before travelling.
        </p>
      </div>
    </div>

    <div className="flex items-start gap-3 pt-2 border-t border-[#E8E8F0]">
      <span className="w-2 h-2 rounded-full bg-[#056BFA] mt-2 flex-shrink-0"></span>
      <div>
        <h4 className="font-bold text-[#056BFA] text-sm">Check CouponsBit</h4>
        <p className="text-xs sm:text-sm text-[#4A4A68] leading-relaxed mt-0.5">
          Look for available Ferrari World coupon codes and discount offers before completing your booking.
        </p>
      </div>
    </div>
  </div>
</div>

              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white border-t border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-2xl font-black text-black mb-10">More Stores You'll Love</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
              {RELATED_STORES.map((store, i) => (
                <Link key={i} href={store.href} className="bg-white border border-[#f0f0f0] rounded-3xl p-6 text-center shadow-sm hover:border-[#056bfa] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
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

        <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Main Content Column */}
      <div className="prose max-w-none">
        
        {/* Main Title - Top Heading in H2 */}
        <h2 className="text-3xl font-black text-black mb-10 leading-tight italic">
          Ferrari World Coupon Code, Discount Tickets &amp; Theme Park Deals
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Planning an exciting trip to Abu Dhabi? A Ferrari World coupon code can help you save on theme park tickets, multi-park passes, and selected experiences. Whether you&apos;re a Formula 1 fan, a roller coaster enthusiast, or looking for a fun family outing, Ferrari World Abu Dhabi offers plenty of attractions worth exploring.
          </p>

          <p>
            With CouponsBit, you can discover available Ferrari World promo codes, discount offers, and ticket deals before booking your visit. Compare available promotions, find suitable ticket options, and make your next theme park adventure more budget-friendly.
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
          <td className="p-5 text-black font-black align-middle">Year-Round Theme Park Pass</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Unlimited Access</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">Members</td>
          <td className="p-5 text-gray-500 align-middle">Valid with selected membership plans</td>
          <td className="p-5 text-gray-500 align-middle">Yas Theme Parks (incl. Ferrari World)</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Member Park Perks</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 25% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">Members</td>
          <td className="p-5 text-gray-500 align-middle">Active membership required; select exclusions apply</td>
          <td className="p-5 text-gray-500 align-middle">Dining, shopping, paid experiences & guest tickets</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Yas Island Hotel Benefits</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 20% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Subject to availability & seasonal terms</td>
          <td className="p-5 text-gray-500 align-middle">Hilton, W Abu Dhabi, The WB & Yas Plaza Hotels</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Yas Island Dining Offer</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 20% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; participating venues only</td>
          <td className="p-5 text-gray-500 align-middle">Selected Yas Island restaurants</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">100 Gift Voucher</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">100 Voucher</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; redeemable per voucher terms</td>
          <td className="p-5 text-gray-500 align-middle">Yas Theme Parks</td>
        </tr>
        <tr className="hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">500 Gift Voucher</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">500 Voucher</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; redeemable per voucher terms</td>
          <td className="p-5 text-gray-500 align-middle">Yas Theme Parks</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                About Ferrari World Abu Dhabi
              </h3>

              <p>
                Ferrari World Abu Dhabi is a Ferrari-themed indoor amusement park located on Yas Island in Abu Dhabi, United Arab Emirates. It brings the excitement of Ferrari&apos;s racing heritage to life through high-speed roller coasters, racing simulators, interactive attractions, and family-friendly entertainment.
              </p>

              <p>
                Opened in 2010, the park is particularly famous for Formula Rossa, a high-speed roller coaster inspired by Formula 1 racing. Visitors can also explore Ferrari-themed experiences, junior driving attractions, and interactive rides designed for different age groups.
              </p>

              <p>
                The park combines motorsport, technology, and entertainment under one roof, making it a popular destination for families, tourists, and adventure seekers visiting Abu Dhabi.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Ferrari World at a Glance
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
                      <td className="p-4 font-semibold">Location</td>
                      <td className="p-4">Yas Island, Abu Dhabi, UAE</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Opened</td>
                      <td className="p-4">2010</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Theme</td>
                      <td className="p-4">Ferrari, motorsports &amp; adventure</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Park Type</td>
                      <td className="p-4">Indoor theme park</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Attractions</td>
                      <td className="p-4">40+ attractions</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Famous Ride</td>
                      <td className="p-4">Formula Rossa</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Suitable For</td>
                      <td className="p-4">Families, adults and children</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Main Experiences</td>
                      <td className="p-4">Roller coasters, racing simulators and family rides</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Ticket Options</td>
                      <td className="p-4">Single-day, multi-park and VIP experiences</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                What Can You Experience at Ferrari World?
              </h3>

              <p>
                Ferrari World offers a combination of thrilling rides, racing-inspired activities, and entertainment for visitors with different interests.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Ride or Attraction</th>
                      <th className="p-4 font-bold">What Makes It Special</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Formula Rossa</td>
                      <td className="p-4">Famous for reaching speeds of up to 240 km/h</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Flying Aces</td>
                      <td className="p-4">Features a 63-metre climb and a 51-degree incline</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Mission Ferrari</td>
                      <td className="p-4">An immersive mega-coaster experience</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Karting Academy</td>
                      <td className="p-4">Indoor karting experience on a dedicated track</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Bell&apos; Italia</td>
                      <td className="p-4">A miniature journey through famous Italian landmarks</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Junior Grand Prix</td>
                      <td className="p-4">Miniature racing experiences for younger visitors</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Speed of Magic</td>
                      <td className="p-4">An immersive 4D adventure</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Ferrari Esports Arena</td>
                      <td className="p-4">Racing simulators and esports experiences</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Formula Rossa is one of the park&apos;s biggest attractions, thanks to its remarkable speed and Formula 1-inspired launch experience. However, ride availability can change due to maintenance, so check the official website before visiting.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Ferrari World Tickets &amp; Deals on CouponsBit
              </h3>

              <p>
                Planning a visit to Ferrari World involves choosing the right ticket according to your schedule, budget, and preferred attractions. You can select a single-day admission ticket or explore multi-park passes if you want to visit other Yas Island attractions.
              </p>

              <p>
                CouponsBit helps you discover available Ferrari World coupon codes, promo codes, and ticket discounts before booking.
              </p>

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Ferrari World Ticket Options
              </h3>

              <p>
                Here is an indicative overview of ticket options and listed prices. Prices may change depending on availability, booking dates, and promotional conditions.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Ticket Type</th>
                      <th className="p-4 font-bold">Listed Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Single-Day Ticket</td>
                      <td className="p-4">AED 345</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">1 Day Any 2 Parks</td>
                      <td className="p-4">AED 435</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">2 Park Ticket</td>
                      <td className="p-4">AED 475</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">3 Park Ticket</td>
                      <td className="p-4">AED 575</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">4 Park Ticket</td>
                      <td className="p-4">AED 675</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Prices are indicative and should be verified on the official booking website before purchase.
              </p>

              <p>
                Multi-park tickets can be useful if you want to explore other Yas Island attractions, including Yas Waterworld, Warner Bros. World Abu Dhabi, and SeaWorld Abu Dhabi.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How Much Can You Save With a Ferrari World Promo Code?
              </h3>

              <p>
                A discount on theme park tickets can make a noticeable difference, particularly when booking for a family or group. Here&apos;s an example of how a hypothetical coupon code could reduce your ticket expenses.
              </p>

              <p>
                The following calculations are illustrative and do not represent an active Ferrari World promotion.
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
                      <td className="p-4 font-semibold">AED 345</td>
                      <td className="p-4">5%</td>
                      <td className="p-4">AED 17.25</td>
                      <td className="p-4">AED 327.75</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">AED 435</td>
                      <td className="p-4">10%</td>
                      <td className="p-4">AED 43.50</td>
                      <td className="p-4">AED 391.50</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">AED 675</td>
                      <td className="p-4">10%</td>
                      <td className="p-4">AED 67.50</td>
                      <td className="p-4">AED 607.50</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">AED 1,000</td>
                      <td className="p-4">15%</td>
                      <td className="p-4">AED 150</td>
                      <td className="p-4">AED 850</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                For example, if your eligible ticket purchase totals AED 675 and you apply a valid 10% discount code, you could save AED 67.50 and pay AED 607.50.
              </p>

              <p>
                Actual savings depend on the coupon&apos;s terms, eligible ticket types, and applicable exclusions.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Ferrari World Promo Codes &amp; Offers on CouponsBit
              </h3>

              <p>
                Before purchasing your tickets, check CouponsBit for available Ferrari World discount codes and promotional offers.
              </p>

              <p>
                Here are some types of deals you can look for:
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
                      <td className="p-4 font-semibold">Ferrari World Coupon Code</td>
                      <td className="p-4">Additional discounts on eligible tickets</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Online Ticket Deals</td>
                      <td className="p-4">Special prices on advance bookings</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Multi-Park Offers</td>
                      <td className="p-4">Access to multiple Yas Island theme parks</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Family Offers</td>
                      <td className="p-4">Special pricing on selected family packages</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Seasonal Promotions</td>
                      <td className="p-4">Limited-time discounts during holidays</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">VIP Experiences</td>
                      <td className="p-4">Special packages and premium park experiences</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Promotional availability and eligibility may vary. Always check whether an offer applies to your selected ticket, visit date, and number of guests.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Use a Ferrari World Coupon Code
              </h3>

              <p>
                Applying a Ferrari World promo code is simple. Follow these steps to check and redeem an eligible offer:
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Visit the Ferrari World coupon page on CouponsBit.</li>
                <li>Browse the available discount codes and ticket deals.</li>
                <li>Select an offer that matches your preferred ticket type.</li>
                <li>Copy the coupon code, if one is provided.</li>
                <li>Visit the official Ferrari World website or an eligible booking partner.</li>
                <li>Select your ticket, visit date, and number of guests.</li>
                <li>Proceed to checkout and locate the promo code field, if available.</li>
                <li>Enter your copied code and apply it.</li>
                <li>Check that the discount appears in your booking total before completing payment.</li>
              </ol>

              <p>
                If your code doesn&apos;t work, review its validity, ticket eligibility, minimum booking requirements, and other promotional conditions.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Ferrari World Coupon Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                1. Where is Ferrari World located?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ferrari World is located on Yas Island in Abu Dhabi, United Arab Emirates. It is approximately 15 minutes from Zayed International Airport and around 50 minutes by car from Dubai, depending on traffic.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                2. Does Ferrari World offer coupon codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ferrari World and its authorized booking partners may offer promotional codes, seasonal discounts, and special ticket deals. You can check CouponsBit for available Ferrari World coupon codes before booking.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                3. How much does a Ferrari World ticket cost?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Indicative listed prices include AED 345 for a single-day ticket and AED 435 for a one-day, two-park ticket. Prices and availability may change, so check the official website before purchasing.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                4. Is Ferrari World suitable for children?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Ferrari World offers family-friendly attractions and experiences for younger visitors, including Junior Grand Prix, Bell&apos; Italia, and Nello&apos;s Adventureland. Some rides have height and safety restrictions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                5. What is the fastest ride at Ferrari World?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Formula Rossa is famous for reaching speeds of up to 240 km/h, making it one of the world&apos;s fastest roller coasters. Check its current operating status before planning your visit.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                6. Can I visit multiple theme parks with one ticket?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Ferrari World offers multi-park ticket options that provide access to selected Yas Island theme parks. Depending on the ticket, you may be able to visit two, three, or four parks.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                7. Can I change or cancel my Ferrari World ticket?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ticket cancellation and date-change policies depend on the ticket type and booking conditions. Review the applicable terms before confirming your purchase.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                8. Is Ferrari World an indoor theme park?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Ferrari World is a fully air-conditioned indoor theme park, making it a convenient attraction to visit throughout the year.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Plan Your Ferrari World Adventure With CouponsBit
          </h3>

          <p>
            From record-breaking roller coasters and racing simulators to family-friendly attractions and exclusive driving experiences, Ferrari World Abu Dhabi offers plenty of reasons to add it to your travel itinerary.
          </p>

          <p>
            Whether you&apos;re visiting with friends, planning a family holiday, or exploring Yas Island for the first time, choosing the right ticket and checking available promotions can help you get more value from your visit.
          </p>

          <p>
            Before booking, explore CouponsBit for the latest Ferrari World coupon codes, discount tickets, promo codes, and theme park deals. Find an eligible offer, compare ticket options, and get ready for an exciting day at Ferrari World.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f6f8] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Ferrari World Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Ferrari World Coupons", "Theme Park Tickets", "Formula Rossa", "Yas Island Passes", "Abu Dhabi Attractions", "Multi-Park Deals", "CouponsBit Home"].map(tag => (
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
