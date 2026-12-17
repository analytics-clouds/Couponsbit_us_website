"use client";

import React, { useState } from "react";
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
  ChevronDown,
  CheckCircle,
  LayoutGrid,
  Wrench,
  Car,
  Clock,
  MapPin,
  Award,
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { Coupon, FIRESTONE_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Travala",  logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/travala-logo.webp",   dealText: "Up to 40% OFF", href: "/stores/travala-promo-code" },
  { name: "Remitly",  logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/remitly-logo.webp",  dealText: "Fee-Free Transfer", href: "/stores/remitly-promo-code" },
  { name: "Jackery",  logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/jackery-logo.webp",  dealText: "Up to 40% OFF", href: "/stores/jackery-promo-code" },
  { name: "Outln",    logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796055823/outln-logo.webp",    dealText: "Up to 50% OFF", href: "/stores/outln-promo-code" },
  { name: "RedWeek",  logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797330318/redweek-logo.webp",  dealText: "From $1",       href: "/stores/redweek-promo-code" },
  { name: "Parallels",logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/parallels-logo.webp",dealText: "Up to 50% OFF", href: "/stores/parallels-promo-code" },
];

const STORE_URL = "https://www.firestonecompleteautocare.com";
const BRAND = "#056bfa";

export default function FirestoneCouponsContent() {
  const [showToast, setShowToast] = useState(false);
  const [toastCode, setToastCode] = useState("");
  const [isReadMore, setIsReadMore] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const handleCopy = (coupon: Coupon) => {
    if (coupon.code) {
      navigator.clipboard.writeText(coupon.code);
      setToastCode(coupon.code);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } else {
      window.open(STORE_URL, "_blank", "noopener,noreferrer");
    }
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

      <main>
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl py-3.5">
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link href="/" className="text-[#056bfa] hover:underline">Home</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <Link href="/stores" className="text-[#056bfa] hover:underline">Stores</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <span className="text-black font-extrabold">Firestone</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797415764/firestone-logo.webp" alt="Firestone" width={112} height={112} className="w-full h-full object-contain p-2" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Firestone Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(24.8k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Use the latest Firestone Tire Promo Code to enjoy up to 30% off eligible products and services, including 25% off select tires and up to $40 off qualifying auto services. You can also claim a free battery check and explore seasonal savings on tire installation, maintenance, and vehicle care. Our verified offers are regularly updated for Dec 2026, helping you find the best working Firestone Tire Discount Code deals before booking your next service.
                    </p>
                    <a
                      href={STORE_URL}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 mb-2 text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-colors"
                      style={{ backgroundColor: BRAND }}
                    >
                      Visit Store <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="hidden md:grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 md:pl-[136px]">
                  {[
                    { icon: Tag,        val: "10",   label: "Coupons" },
                    { icon: Percent,    val: "10",   label: "Deals" },
                    { icon: Users,      val: "10M+", label: "Customers" },
                    { icon: BadgeCheck, val: "100%", label: "Verified" },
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

              {/* Right: Banner */}
              <div className="hidden md:block flex-1">
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg bg-gradient-to-br from-[#c8102e] to-[#8b0000] flex items-center justify-center">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="flex flex-col items-center justify-center w-full h-full gap-4">
                    <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797415764/firestone-logo.webp" alt="Firestone Promo Code" width={180} height={90} className="object-contain max-h-[100px]" fetchPriority="high" />
                    <span className="text-white font-black text-lg tracking-widest uppercase">Book a Service</span>
                  </a>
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
                { icon: Star,        title: "Top Deals",        sub: "Best Firestone service offers" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank,   title: "Big Savings",      sub: "Save up to $70 on tires" },
                { icon: RefreshCw,   title: "Updated Daily",    sub: "New offers every single day" },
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
                  <h2 className="text-2xl font-black text-black leading-tight">Firestone Coupon Codes & Offers</h2>
                </div>
                {FIRESTONE_COUPONS.map((coupon) => (
                  <div key={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#056bfa] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
                          <div className="absolute -right-3 top-8 sm:top-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="absolute -right-3 bottom-8 sm:bottom-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="text-center px-1">
                            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[8px] sm:text-[9px] font-semibold leading-3">{coupon.topLabel}</p>
                            <div className="font-extrabold leading-none mt-2 text-[18px] sm:text-4xl">{coupon.mainValue}</div>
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
                                  <li key={pi} className="flex items-start gap-2"><span className="text-[#056bfa]">•</span>{point}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="w-full lg:w-[210px] flex items-center justify-center px-3 sm:px-5 py-3 sm:py-6">
                            <button onClick={() => handleCopy(coupon)} aria-label={`Get Firestone deal: ${coupon.title}`} className="w-full lg:w-auto text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block" style={{ backgroundColor: BRAND }}>
                              Get Deal
                            </button>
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
                  <a href="https://www.google.com/preferences/source?q=couponsbit.us" target="_blank" rel="nofollow noopener noreferrer" className="inline-block transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#056bfa] rounded-lg">
                    <Image src="https://res.cloudinary.com/couponsbit/image/upload/v1788251342/google_preferred_source_badge_light_en_j9wixw.png" alt="Add as a preferred source on Google" width={280} height={70} className="w-full max-w-[260px] h-auto object-contain" priority />
                  </a>
                </div>

                <div className="space-y-6">
                  
                  <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Explore Firestone Tires and Popular Collections</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Firestone offers tires designed for different vehicles, road conditions, and driving preferences. From everyday commuting to highway driving and off-road adventures, shoppers can explore multiple tire categories.
  </p>

  <h4 className="text-black font-black text-base mb-2">Firestone Destination LE3</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    The Firestone Destination LE3 is an all-season highway tire designed for CUVs and SUVs. It is developed to deliver dependable everyday performance, wet-weather traction, and a comfortable driving experience.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Drivers looking for a replacement tire for their SUV or crossover can explore the Destination LE3 range and check compatible sizes for their vehicles.
  </p>

  <h4 className="text-black font-black text-base mb-2">Firestone Destination Tires</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    The Firestone Destination collection includes different tire options designed for SUVs, crossovers, and light trucks. Depending on the model, these tires are developed for highway driving, all-terrain use, and other driving conditions.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Popular options include Destination LE3, Destination A/T2, and other models within the collection. Check individual product specifications to find the right match for your vehicle.
  </p>

  <h4 className="text-black font-black text-base mb-2">Firestone Transforce AT2</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    The Firestone Transforce AT2 is an all-terrain tire designed for light trucks and commercial applications. It is built for drivers who need a tire suited to a combination of highway driving and more demanding road conditions.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Before purchasing, compare the available sizes and vehicle fitment requirements to ensure compatibility.
  </p>

  <h4 className="text-black font-black text-base mb-2">Firehawk Tires</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Firehawk tires are designed for drivers interested in performance-oriented driving. The collection includes options developed for responsive handling and different performance requirements.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    For example, the Firestone Firehawk Indy 500 is an ultra-high-performance summer tire. Check the product specifications and seasonal suitability before choosing a model.
  </p>
</div>

<div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Firestone Car Care Services</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Beyond tires, Firestone Complete Auto Care offers automotive maintenance and repair services to help drivers maintain their vehicles.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Some of its commonly available services include:
  </p>

  <h4 className="text-black font-black text-base mb-2">Oil and filter changes</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Routine oil changes help maintain engine lubrication and support smooth vehicle operation.
  </p>

  <h4 className="text-black font-black text-base mb-2">Wheel alignment</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Alignment services help address uneven tire wear and handling concerns.
  </p>

  <h4 className="text-black font-black text-base mb-2">Tire rotation</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Regular rotations help promote more even tread wear.
  </p>

  <h4 className="text-black font-black text-base mb-2">Tire replacement</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Find suitable replacement tires based on your vehicle and driving requirements.
  </p>

  <h4 className="text-black font-black text-base mb-2">Brake services</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Brake inspections and repairs help identify issues with braking components.
  </p>

  <h4 className="text-black font-black text-base mb-2">Battery services</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Battery checks help assess battery condition and identify potential problems.
  </p>

  <h4 className="text-black font-black text-base mb-2">Vehicle inspections</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Comprehensive inspections help evaluate important vehicle components.
  </p>

  <h4 className="text-black font-black text-base mb-2">Air conditioning services</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Maintenance and repairs help keep your vehicle's cooling system working properly.
  </p>

  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Service availability may vary by location, so check with your nearest Firestone Complete Auto Care center before booking.
  </p>
</div>

                </div>


              </div>
            </div>
          </div>
        </section>

        {/* More Stores */}
        <section className="py-20 bg-white border-t border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-2xl font-black text-black mb-10">More Stores You&apos;ll Love</h2>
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

        <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-20">

      {/* Left Column */}
      <div className="max-w-none">
        <span className="inline-block text-[11px] font-black uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full mb-4 bg-white text-[#056bfa] border border-[#eaeaea]">
          CouponsBit Auto &amp; Tire Guide
        </span>

        <h2 className="text-3xl sm:text-4xl font-black text-black mb-8 leading-tight italic tracking-tight">
          Firestone Promo Codes, Tire Deals &amp; Auto Care Discounts
        </h2>

        <div
          className={cn(
            "text-gray-600 font-semibold leading-relaxed space-y-8 relative transition-all duration-300",
            !isReadMore && "max-h-[540px] overflow-hidden"
          )}
        >
          <p>
            Looking for reliable tires, professional vehicle maintenance, or affordable automotive services? Firestone offers a wide range of tire options and auto care solutions to help keep your vehicle ready for the road. Whether you need new Firestone tires, a routine oil change, or professional vehicle maintenance, you can explore different products and services through Firestone Complete Auto Care. Before booking a service or shopping for your next set of tires, visit CouponsBit to find available Firestone promo codes, tire deals, and discount offers that can help you save on eligible purchases.
          </p>

          <div className="my-12 overflow-x-auto rounded-[24px] border border-slate-200 bg-white shadow-md">
  <table className="w-full text-left border-collapse min-w-[900px]">
    <thead>
      <tr className="bg-[#056bfa]">
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider rounded-tl-[20px]">
          Offer
        </th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider">
          Savings
        </th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider">
          Eligibility
        </th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider">
          Key Conditions
        </th>
        <th className="p-5 text-[14px] font-black text-white uppercase tracking-wider rounded-tr-[20px]">
          Valid Till
        </th>
      </tr>
    </thead>
    <tbody className="text-[14px]">
      {FIRESTONE_COUPONS.map((item, i, arr) => {
        const isLast = i === arr.length - 1;
        const borderClass = !isLast ? "border-b border-slate-100" : "";
        const zebraClass = i % 2 === 1 ? "bg-slate-50/40" : "bg-white";
        const savingsLabel = `${item.topLabel} ${item.mainValue} ${item.offText}`.trim();
        const keyCondition = item.points?.[0] || item.description;

        return (
          <tr
            key={item.id}
            className={`${zebraClass} ${borderClass} hover:bg-blue-50/40 transition-colors`}
          >
            {/* Spanning Underwriting Left Accent Bar + Title */}
            <td className="p-5 align-middle max-w-[260px] relative">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-6 w-1 rounded-full bg-[#056bfa]/70 shrink-0"
                />
                <span className="text-slate-950 font-black tracking-tight">
                  {item.title}
                </span>
              </div>
            </td>

            {/* Highlighted Savings Pill */}
            <td className="p-5 align-middle whitespace-nowrap">
              <span className="inline-flex items-center rounded-full bg-[#056bfa]/10 px-3 py-1 text-[13px] font-black text-[#056bfa]">
                {savingsLabel}
              </span>
            </td>

            {/* Eligibility */}
            <td className="p-5 align-middle font-bold text-slate-700 whitespace-nowrap">
              {item.userType}
            </td>

            {/* Key Conditions */}
            <td className="p-5 align-middle font-semibold text-slate-600 max-w-[240px]">
              {keyCondition}
            </td>

            {/* Valid Till */}
            <td className="p-5 align-middle font-semibold text-slate-600 whitespace-nowrap">
              {item.validTill}
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
</div>



          <div className="space-y-4">
            <h3 className="text-2xl font-black text-black">
              About Firestone
            </h3>
            <p>
              Firestone is a well-established American tire and automotive brand with a history dating back to 1900. Known for its tire technology and automotive expertise, the company offers products for passenger cars, trucks, SUVs, and other vehicle types.
            </p>
            <p>
              Through Firestone Complete Auto Care, customers can also access a range of automotive services, including oil changes, tire installation, wheel alignment, brake services, battery checks, and vehicle inspections. This combination of tire products and maintenance services makes Firestone a convenient destination for drivers looking to take care of their vehicles.
            </p>
            <p>
              Whether you are replacing worn-out tires or scheduling routine maintenance, Firestone provides different options to suit your vehicle and driving requirements.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-black text-black">
              Book a Firestone Oil Change
            </h3>
            <p>
              Regular oil changes are an important part of vehicle maintenance. Firestone Complete Auto Care offers oil and filter change services to help keep your engine properly lubricated and running smoothly.
            </p>
            <p>
              The right oil and service interval depend on your vehicle&apos;s manufacturer recommendations, engine type, and driving conditions. You can check the available oil change services and choose an option suitable for your vehicle.
            </p>
            <p>
              If you are planning a maintenance visit, look for available Firestone offers on CouponsBit before scheduling your service. This can help you identify eligible discounts and promotions.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              How to Find Firestone Hours and Book an Appointment
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Planning a visit to a nearby service center? Checking Firestone hours before leaving can help you avoid unnecessary trips.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Firestone store hours vary depending on the location, day of the week, and service center. You can use the official store locator to find a nearby Firestone Complete Auto Care location and check its operating hours, address, and available services.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              To schedule a Firestone appointment:
            </p>
            <ol className="list-decimal list-inside space-y-2.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Visit the official Firestone Complete Auto Care website.</li>
              <li>Select the appointment or scheduling option.</li>
              <li>Enter your ZIP code or location to find a nearby service center.</li>
              <li>Choose the required service, such as an oil change, tire installation, or vehicle inspection.</li>
              <li>Select an available appointment time.</li>
              <li>Review your booking details and confirm the appointment.</li>
            </ol>
            <p className="text-gray-600 font-semibold text-sm pt-2 border-t border-[#f2f2f2]">
              Booking ahead can help you plan your visit and check service availability before arriving.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              How to Find Firestone Tire Sales and Deals
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Buying new tires can be a significant vehicle maintenance expense, so it is worth checking available promotions before making a purchase.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Here are a few ways to explore Firestone tire deals:
            </p>
            <ul className="list-disc list-inside space-y-2.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>
                <strong className="text-black font-black">Check seasonal tire promotions:</strong> Look for special offers on selected tire collections throughout the year.
              </li>
              <li>
                <strong className="text-black font-black">Explore tire rebates:</strong> Check whether eligible tire purchases qualify for manufacturer promotions or rebates.
              </li>
              <li>
                <strong className="text-black font-black">Compare tire collections:</strong> Review different models, sizes, and specifications before choosing a set.
              </li>
              <li>
                <strong className="text-black font-black">Look for installation offers:</strong> Check whether tire purchases qualify for discounts on installation or related services.
              </li>
              <li>
                <strong className="text-black font-black">Visit CouponsBit:</strong> Browse available Firestone tire deals, promo codes, and discounts before completing your purchase.
              </li>
            </ul>
            <p className="text-gray-600 font-semibold text-sm pt-2 border-t border-[#f2f2f2]">
              Firestone promotions can vary by location, product, and purchase requirements. Always review the offer conditions and eligibility details before checkout.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              How to Save with Firestone Promo Codes on CouponsBit
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              CouponsBit makes it easier to explore available Firestone discounts and promotional offers. Follow these steps to check for potential savings:
            </p>
            <ol className="list-decimal list-inside space-y-2.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Visit the Firestone store page on CouponsBit.</li>
              <li>Browse the available coupon codes and promotional deals.</li>
              <li>Select an offer that matches your intended purchase or service.</li>
              <li>Click the deal to visit the relevant Firestone website.</li>
              <li>Shop for eligible tires or explore available automotive services.</li>
              <li>Apply the promo code if the offer requires one.</li>
              <li>Review the final price and applicable terms before completing your purchase or booking.</li>
            </ol>
            <p className="text-gray-600 font-semibold text-sm pt-2 border-t border-[#f2f2f2]">
              Remember to check whether the selected promotion applies to tire purchases, automotive services, or specific product categories.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa]">
              Get More Value from Your Firestone Purchase with CouponsBit
            </h3>
            <p>
              From Firestone Destination LE3 and Transforce AT2 tires to Firehawk performance options and routine automotive maintenance, Firestone offers solutions for different driving and vehicle care needs. Whether you are shopping for new tires, planning an oil change, or booking a service appointment, checking available promotions can help you make a more informed purchase. Visit CouponsBit to explore the latest Firestone promo codes, tire deals, and automotive discounts before your next purchase or service visit.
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
              q: "1. Where can I find Firestone promo codes?",
              a: "You can visit CouponsBit to explore available Firestone promo codes, tire discounts, and automotive service offers. Check the listing details for applicable terms and conditions before using a promotion.",
            },
            {
              q: "2. Does Firestone offer discounts on tires?",
              a: "Firestone periodically features tire promotions, rebates, and special offers on selected products. The availability and discount amount may vary depending on the tire model, location, and promotional period.",
            },
            {
              q: "3. What is the Firestone Destination LE3?",
              a: "The Firestone Destination LE3 is an all-season highway tire designed for crossovers and SUVs. It is developed for everyday driving, with a focus on wet-weather traction and comfortable road performance.",
            },
            {
              q: "4. What is the difference between Firestone Destination and Firehawk tires?",
              a: "Firestone Destination tires are primarily designed for SUVs, crossovers, and light trucks, with different models catering to highway and all-terrain driving. Firehawk tires focus more on performance-oriented driving, with options for responsive handling and specific performance requirements.",
            },
            {
              q: "5. How can I check Firestone hours near me?",
              a: "Use the official Firestone Complete Auto Care store locator to find nearby locations and check their operating hours. Store schedules may vary depending on the location and day.",
            },
            {
              q: "6. Can I schedule a Firestone appointment online?",
              a: "Yes. You can use the Firestone Complete Auto Care website to locate a participating service center, select an available service, and schedule an appointment online.",
            },
            {
              q: "7. Does Firestone offer oil change services?",
              a: "Yes. Firestone Complete Auto Care offers oil and filter change services. The appropriate oil type and service interval depend on your vehicle's requirements.",
            },
            {
              q: "8. Where can I buy Firestone Transforce AT2 tires?",
              a: "You can explore Firestone Transforce AT2 tires through Firestone's official tire listings and check available sizes for your vehicle. Make sure to verify fitment before purchasing.",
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
                    style={isOpen ? { backgroundColor: BRAND } : undefined}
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
            Popular Firestone Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              "Firestone Destination LE3",
              "Firestone Transforce AT2",
              "Firehawk Tires",
              "Firestone Oil Change",
              "Firestone Promo Code",
              "Firestone Appointment",
              "Tire Rebates",
              "Complete Auto Care",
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
            Today&apos;s Top Firestone Deals
          </h3>
          <div className="space-y-5">
            {FIRESTONE_COUPONS.slice(0, 5).map((coupon, i) => (
              <div
                key={i}
                onClick={() => handleCopy(coupon)}
                className="flex items-center gap-4 group cursor-pointer p-2 -mx-2 rounded-2xl hover:bg-[#fafafa] transition-colors"
              >
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shrink-0">
                  F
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
                  aria-label={`Get Firestone deal: ${coupon.topLabel} ${coupon.mainValue}`}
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
