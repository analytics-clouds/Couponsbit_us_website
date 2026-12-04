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
import { type Coupon, AIRPAZ_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Booking",  logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787639269/booking-logo_dtnn30.webp",               dealText: "Up To 40% OFF",    href: "/stores/booking-promo-code" },
  { name: "Klook",    logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002063/klook-logo_alzz2a.webp",   dealText: "Up To 50% OFF",    href: "/stores/klook-discount-code" },
  { name: "Agoda",    logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782892785/agoda-coupon-code_abuhau.jpg",           dealText: "Up To 60% OFF",    href: "/stores/agoda-discount-code" },
  { name: "TrainPal", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782114026/trainpal-logo_lkwb0o.webp",             dealText: "Up To 50% OFF",    href: "/stores/trainpal-discount-code" },
  { name: "Expedia",  logo: "https://res.cloudinary.com/couponsbit/image/upload/v1783502778/Expedia-coupon-code_k8dosy.jpg",        dealText: "Up To 30% OFF",    href: "/stores/expedia-discount-code" },
  { name: "Flixbus",  logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782113994/flixbus-logo_qr1civ.webp",              dealText: "Up To 20% OFF",    href: "/stores/flixbus-discount-code" },
];

const STORE_URL = "https://performance.gotrackier.com/click?campaign_id=4668&pub_id=1015";

export default function AirpazCouponsContent() {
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
              Continue to Airpaz →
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
              <span className="text-black font-extrabold">Airpaz</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/airpaz-logo.webp" alt="Airpaz" width={112} height={112} className="w-full h-full object-contain" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Airpaz Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-70" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(2.4k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-7 max-w-[400px] text-justify">
                      Find better flight savings with an Airpaz promo code in Dec 2026. Verified deals include Delhi to Moscow flights up to 92% off, Jaipur to Bangkok flights up to 77% off, and Kochi to Male flights up to 72% off on selected routes. Looking for a discount code? Airpaz helps travelers discover discounted international flights with fares starting from ₹9,927, making it easier to compare options and plan budget-friendly trips.
                    </p>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 mb-2 bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-colors">
                      Visit Store <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="hidden md:grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 md:pl-32">
                  {[
                    { icon: Tag, val: "8", label: "Coupons" },
                    { icon: Percent, val: "40%", label: "Max Off" },
                    { icon: Users, val: "100+", label: "Airlines" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg group bg-gradient-to-br from-[#003580] to-[#0057b8] flex items-center justify-center">
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 0 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Flight Bookings</p>
                      <p className="text-6xl font-black">40%</p>
                      <p className="text-2xl font-bold mt-1">OFF Selected Flights</p>
                      <p className="text-sm opacity-80 mt-3">100+ airlines worldwide</p>
                    </a>
                  </div>
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 1 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Budget Flights</p>
                      <p className="text-6xl font-black">$15</p>
                      <p className="text-2xl font-bold mt-1">Cheap Flights From</p>
                      <p className="text-sm opacity-80 mt-3">Budget & full-service airlines</p>
                    </a>
                  </div>
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 2 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Last-Minute Travel</p>
                      <p className="text-6xl font-black">SAVE</p>
                      <p className="text-2xl font-bold mt-1">On Last-Minute Deals</p>
                      <p className="text-sm opacity-80 mt-3">Flights, hotels & more</p>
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
                { icon: PiggyBank, title: "Big Savings", sub: "Save more on every flight" },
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
                  <h2 className="text-2xl font-black text-black leading-tight">Airpaz Promo Codes & Flight Booking Deals</h2>
                  <p className="text-gray-500 font-bold text-sm tracking-wide mt-1">8 Coupons & Offers Available</p>
                </div>

                {AIRPAZ_COUPONS.map((coupon) => (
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
                            <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" aria-label={`Get Airpaz deal: ${coupon.title}`} className="w-full bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block">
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
    Why Book With Airpaz?
  </h3>

  <div className="space-y-4 text-xs font-semibold text-[#2C2C40]">
    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        1. Compare Flight Options
      </p>
      <p className="leading-relaxed">
        Finding a suitable flight involves comparing prices, schedules, airlines, baggage allowances, and routes. Airpaz lets travellers explore multiple flight options to find an itinerary that matches their budget and travel preferences.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        2. Book Hotels Around the World
      </p>
      <p className="leading-relaxed">
        From budget-friendly accommodation to hotels, resorts, villas, and apartments, Airpaz provides accommodation options for different travel styles and budgets.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        3. Manage Your Travel Bookings
      </p>
      <p className="leading-relaxed">
        Travellers can access their booking details and available management services, including eligible requests for flight changes, refunds, and additional services, depending on the booking conditions.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        4. Flexible Payment Choices
      </p>
      <p className="leading-relaxed">
        Airpaz supports multiple payment methods depending on the country, currency, and booking. Travellers can check the available payment options at checkout before completing a reservation.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        5. Travel Deals and Promotional Offers
      </p>
      <p className="leading-relaxed">
        Airpaz regularly features promotional offers and discounts on eligible travel bookings. Using an Airpaz coupon code or promo code can help you save on qualifying flight reservations and other available offers.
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

                <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Tips to Save More on Airpaz Bookings
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Looking for affordable flights and accommodation? These tips can help you make smarter booking decisions.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Compare flight prices:</span>{" "}
      <span className="text-[#2C2C40]">
        Check different departure times, dates, and routes before choosing your ticket.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Book ahead when possible:</span>{" "}
      <span className="text-[#2C2C40]">
        Planning early gives you more time to compare options, particularly for popular travel periods.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Check baggage requirements:</span>{" "}
      <span className="text-[#2C2C40]">
        Compare fares carefully to understand whether checked baggage is included or costs extra.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Explore membership offers:</span>{" "}
      <span className="text-[#2C2C40]">
        Registered users may be eligible for special discounts or member-exclusive promotions.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Check app deals:</span>{" "}
      <span className="text-[#2C2C40]">
        Airpaz may offer exclusive discounts or promotional codes through its mobile app.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Review hotel options:</span>{" "}
      <span className="text-[#2C2C40]">
        Compare location, amenities, cancellation policies, and guest reviews before booking.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Use CouponsBit before checkout:</span>{" "}
      <span className="text-[#2C2C40]">
        Look for the latest Airpaz coupon codes and promotional offers to see if an additional saving is available.
      </span>
    </li>
  </ul>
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
          Airpaz Promo Code, Coupon Codes &amp; Flight Deals
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Booking your next trip doesn&apos;t always have to cost a fortune. With an Airpaz promo code, you can look for savings on flight tickets, hotel stays, and travel bookings while planning your next vacation. CouponsBit helps you find Airpaz coupon codes, discount offers, and travel deals so you can compare available savings before making a reservation.
          </p>

          <p>
            Whether you&apos;re planning an international holiday, booking a quick getaway, searching for affordable flights, or looking for accommodation, Airpaz offers a convenient platform to explore travel options in one place.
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
          <td className="p-5 text-black font-black align-middle">Delhi to Moscow Flights</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 92% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; subject to seat availability</td>
          <td className="p-5 text-gray-500 align-middle">Delhi (DEL) to Moscow flights</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Jaipur to Bangkok Flights</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 77% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time promotional fares</td>
          <td className="p-5 text-gray-500 align-middle">Jaipur (JAI) to Bangkok flights</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Kochi to Male Flights</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 72% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; select travel dates</td>
          <td className="p-5 text-gray-500 align-middle">Kochi (COK) to Male flights</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Mumbai to Kathmandu Flights</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 64% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time promotional fares</td>
          <td className="p-5 text-gray-500 align-middle">Mumbai (BOM) to Kathmandu flights</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">First App Booking Promo</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat ₹3,000 OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">New App Users</td>
          <td className="p-5 text-gray-500 align-middle">Download Airpaz app & register account</td>
          <td className="p-5 text-gray-500 align-middle">First eligible booking on app</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Domestic Flights Coupon</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 28% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply coupon code at checkout</td>
          <td className="p-5 text-gray-500 align-middle">Selected domestic flight routes</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Hotel Bookings Coupon</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 20% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; participating properties</td>
          <td className="p-5 text-gray-500 align-middle">Selected hotel bookings</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">International Flights Referral</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 18% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">Referral Users</td>
          <td className="p-5 text-gray-500 align-middle">Book via valid referral code</td>
          <td className="p-5 text-gray-500 align-middle">Selected international flights</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Bangalore Flights Referral</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 9% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">Referral Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply referral code at checkout</td>
          <td className="p-5 text-gray-500 align-middle">Selected flights to Bangalore (BLR)</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Abu Dhabi Flights Deal</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 6% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time destination offer</td>
          <td className="p-5 text-gray-500 align-middle">Selected flights to Abu Dhabi (AUH)</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">General Flight Promo</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 2% – 3% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply promo code at checkout</td>
          <td className="p-5 text-gray-500 align-middle">Qualifying flight bookings</td>
        </tr>
        <tr className="hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Regional Flight Vouchers</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">$4 / RM3 / Up to PHP 1,500 OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users (Regional)</td>
          <td className="p-5 text-gray-500 align-middle">Currency-specific voucher codes</td>
          <td className="p-5 text-gray-500 align-middle">Eligible regional bookings (USD / MYR / PHP)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                About Airpaz
              </h3>

              <p>
                Airpaz is an online travel booking platform that helps travellers plan and book flights, hotels, and other travel essentials. It offers access to domestic and international flight options, accommodations, and travel services, making it easier to organize a trip without switching between multiple booking platforms.
              </p>

              <p>
                From comparing airfares and finding hotels to arranging add-ons for your journey, Airpaz brings different travel booking needs together in one place. Travellers can explore flight options from various airlines, browse accommodations worldwide, and manage their bookings through the platform.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Airpaz at a Glance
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
                      <td className="p-4 font-semibold">Main Services</td>
                      <td className="p-4">Flight bookings, hotels, travel add-ons and more</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Airline Choices</td>
                      <td className="p-4">Budget and full-service airlines</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Accomodation</td>
                      <td className="p-4">Hotels, resorts, villas, apartments, hostels &amp; more</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Booking Options</td>
                      <td className="p-4">Website and mobile app</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Currency Support</td>
                      <td className="p-4">Multiple currencies</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Customer Support</td>
                      <td className="p-4">Multilingual assistance</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Best For</td>
                      <td className="p-4">Flights, stays and travel planning</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Airpaz caters to travellers looking for convenient booking options for domestic trips, international vacations, business travel, and leisure getaways.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                What Can You Book on Airpaz?
              </h3>

              <p>
                Airpaz offers more than flight reservations. Travellers can explore various booking options and services depending on their destination and travel requirements.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Booking Category</th>
                      <th className="p-4 font-bold">What You Can Find</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Flights</td>
                      <td className="p-4">Domestic and international</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Hotels</td>
                      <td className="p-4">Hotels, resorts, villas, apartments, B&amp;Bs and hostels</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Flight Add-ons</td>
                      <td className="p-4">Extra baggage, seat selection, meals and other selected extras</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Airport Transfers</td>
                      <td className="p-4">Transportation options for selected destinations</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Travel Protection</td>
                      <td className="p-4">Available protection options for eligible bookings</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Activities</td>
                      <td className="p-4">Experiences and activities available at selected destinations</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Whether you&apos;re planning a solo vacation, a family trip, or a business journey, Airpaz offers booking options to help you organize important parts of your travel itinerary.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Airpaz Promo Codes &amp; Travel Deals on CouponsBit
              </h3>

              <p>
                Flights and accommodation can take up a significant portion of your travel budget. Before confirming a reservation, checking for an Airpaz promo code on CouponsBit can help you find an additional opportunity to save.
              </p>

              <p>
                You can look for different types of travel promotions, depending on what Airpaz is currently offering.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Offer Type</th>
                      <th className="p-4 font-bold">What It May Include</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Airpaz Promo Code</td>
                      <td className="p-4">Discounts on eligible flight or travel bookings</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Flight Deals</td>
                      <td className="p-4">Promotional fares on selected routes</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Hotel Deals</td>
                      <td className="p-4">Special prices on selected accommodations</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">App Offers</td>
                      <td className="p-4">App-exclusive promotional codes or booking discounts</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">First-Booking Offers</td>
                      <td className="p-4">Discounts for eligible new customers</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Seasonal Deals</td>
                      <td className="p-4">Offers during holidays and travel seasons</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Member Promotions</td>
                      <td className="p-4">Exclusive deals for registered Airpaz members</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Promo codes may have minimum booking requirements, route restrictions, payment conditions, or eligibility rules. Always review the terms before using a code.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How Much Can You Save With an Airpaz Promo Code?
              </h3>

              <p>
                A discount on flight bookings can make a noticeable difference, particularly when you&apos;re booking tickets for multiple passengers or planning an expensive international trip.
              </p>

              <p>
                Here&apos;s an example of how a promo code could reduce your flight booking cost.
              </p>

              <p>
                Illustrative calculations only. These are not guaranteed Airpaz discounts.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Eligible Booking Amount</th>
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
                      <td className="p-4 font-semibold">$400</td>
                      <td className="p-4">5%</td>
                      <td className="p-4">$20</td>
                      <td className="p-4">$380</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">$600</td>
                      <td className="p-4">5%</td>
                      <td className="p-4">$30</td>
                      <td className="p-4">$570</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">$800</td>
                      <td className="p-4">5%</td>
                      <td className="p-4">$40</td>
                      <td className="p-4">$760</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                For instance, if your eligible flight booking costs $400 and you apply a valid 5% discount code, your savings would be $20, bringing the eligible fare down to $380 before any excluded taxes, fees, or add-ons.
              </p>

              <p>
                The actual discount depends on the promotion&apos;s conditions and which parts of the booking are eligible.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Use an Airpaz Promo Code
              </h3>

              <p>
                Applying an Airpaz promo code is straightforward. Follow these steps when booking your next trip:
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Visit the Airpaz coupon page on CouponsBit.</li>
                <li>Browse the available coupons, discount codes, and travel offers.</li>
                <li>Select a deal that suits your booking and copy the promo code.</li>
                <li>Open Airpaz and search for your preferred flight or accommodation.</li>
                <li>Choose your itinerary or hotel and enter the required traveller or guest information.</li>
                <li>Proceed to the payment page and locate the promo code field, if available.</li>
                <li>Paste your copied code and click Apply.</li>
                <li>Check that the discount has been reflected in your booking total.</li>
                <li>Complete your reservation after reviewing the final price and booking conditions.</li>
              </ol>

              <p>
                If the code isn&apos;t working, check its expiry date, minimum booking amount, currency requirements, new-user eligibility, and exclusions.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Airpaz Promo Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Airpaz offer promo codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes, Airpaz offers promotional codes and special deals from time to time. These may be available for flights, hotels, selected bookings, new customers, or registered members. Check CouponsBit for the latest available Airpaz promo codes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How can I get an Airpaz discount code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can browse Airpaz discount codes and offers on CouponsBit, check Airpaz&apos;s promotional campaigns, and explore app-exclusive or member-only deals.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use an Airpaz coupon code on international flights?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Some Airpaz promo codes may be valid for international flights, while others may be restricted to selected routes, countries, currencies, or booking types. Check the coupon terms before booking.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Airpaz offer hotel booking discounts?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Airpaz offers hotel deals and promotions on selected accommodations. You may find discounts on hotels, resorts, apartments, and other properties depending on the destination and promotional period.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Airpaz have an app-exclusive promo code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Airpaz may offer promotional codes and special deals through its mobile app. Some promotions are limited to app bookings, specific customers, or first-time users.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I change or cancel an Airpaz booking?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Flight changes, cancellations, and refund requests depend on the airline&apos;s fare rules, booking conditions, and Airpaz&apos;s applicable policies. Review these conditions before confirming your reservation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How can I save money on Airpaz?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Compare flights and hotel options, check baggage fees, look for member-only promotions, explore app offers, and apply an eligible Airpaz promo code before completing your booking.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Book Your Next Trip for Less With Airpaz Deals on CouponsBit
          </h3>

          <p>
            Whether you&apos;re searching for international flight tickets, a hotel for your vacation, or a convenient way to manage your travel plans, Airpaz offers multiple booking options to explore. Comparing fares, reviewing booking conditions, and using available promotional offers can help you plan your trip without stretching your budget unnecessarily.
          </p>

          <p>
            Before confirming your flight or hotel, visit CouponsBit to explore the latest Airpaz promo codes, coupon codes, discount codes, flight deals, and hotel offers. Find an eligible deal, apply your discount, and save more on your next travel booking.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f6f8] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Airpaz Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Airpaz Coupons", "Flight Deals", "Hotel Stays", "Airport Transfers", "International Flights", "Travel Offers", "CouponsBit Home"].map(tag => (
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
