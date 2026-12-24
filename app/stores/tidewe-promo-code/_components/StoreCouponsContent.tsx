"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight, Star, Tag, Percent, Users, BadgeCheck, ExternalLink,
  ShieldCheck, PiggyBank, RefreshCw, ChevronDown, CheckCircle, LayoutGrid,
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { Coupon, TIDEWE_COUPONS } from "./offers";

interface StoreItem { name: string; logo: string; dealText: string; href: string; }

const RELATED_STORES: StoreItem[] = [
  { name: "Carhartt",  logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp",   dealText: "Up to 25% OFF", href: "/stores/carhartt-promo-code" },
  { name: "Vans",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp",      dealText: "Up to 50% OFF", href: "/stores/vans-promo-code" },
  { name: "Puma",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp",      dealText: "Up to 40% OFF", href: "/stores/puma-promo-code" },
  { name: "Hollister", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp", dealText: "Up to 30% OFF", href: "/stores/hollister-promo-code" },
  { name: "Firestone", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/firestone-logo.webp", dealText: "Up to 20% OFF", href: "/stores/firestone-promo-code" },
  { name: "Jockey",    logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797507705/jockey-logo.webp",    dealText: "Up to 40% OFF", href: "/stores/jockey-promo-code" },
];

const STORE_URL = "https://performance.gotrackier.com/click?campaign_id=5098&pub_id=1015";
const BRAND = "#056bfa";

export default function TideweCouponsContent() {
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
              <span className="text-black font-extrabold">Tidewe</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797570890/tidewe-logo.webp" alt="Tidewe" width={112} height={112} className="w-full h-full object-contain p-2" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Tidewe Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1,2,3,4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(22.4k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Gear up for your next adventure with the latest Tidewe promo code, featuring up to 62% off the VisTrilogy Hunting Blind and up to 20% off hunting gear in Dec 2026. You can also save up to 50% on the Vis360 Hunting Blind and shop hunting jackets from $99.99 or heated waders from $149.99. Looking for a Tidewe discount code? We regularly verify working offers to help you save on hunting blinds, waders, apparel, and outdoor equipment.
                    </p>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 mb-2 text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-colors" style={{ backgroundColor: BRAND }}>
                      Visit Store <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="hidden md:grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 md:pl-[136px]">
                  {[
                    { icon: Tag, val: "10", label: "Coupons" },
                    { icon: Percent, val: "10", label: "Deals" },
                    { icon: Users, val: "5M+", label: "Users" },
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

              <div className="hidden md:block flex-1">
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                    <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1798108746/tidewe-discount-code.webp" alt="Tidewe Promo Code" className="w-full h-full object-cover" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="hidden md:block bg-[#f5f5f5] py-5 border-y border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
              {[
                { icon: Star, title: "Top Deals", sub: "Best Tidewe hunting gear offers" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank, title: "Big Savings", sub: "Save up to 30% on selected gear" },
                { icon: RefreshCw, title: "Updated Daily", sub: "New offers every single day" },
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
                <div className="mb-10"><h2 className="text-2xl font-black text-black leading-tight">Tidewe Coupon Codes & Offers</h2></div>
                {TIDEWE_COUPONS.map((coupon) => (
                  <div key={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] flex items-center justify-center py-6 sm:py-8 text-white shrink-0" style={{ backgroundColor: BRAND }}>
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
                              View Details <ChevronDown size={16} className={`transition-transform duration-300 ${expandedCouponId === coupon.id ? "rotate-180" : ""}`} />
                            </button>
                            <div className={`overflow-hidden transition-all duration-300 ${expandedCouponId === coupon.id ? "max-h-[250px] opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
                              <ul className="space-y-2 text-gray-700 text-[13px] sm:text-sm leading-6">
                                {coupon.points.map((point, pi) => <li key={pi} className="flex items-start gap-2"><span style={{ color: BRAND }}>•</span>{point}</li>)}
                              </ul>
                            </div>
                          </div>
                          <div className="w-full lg:w-[210px] flex items-center justify-center px-3 sm:px-5 py-3 sm:py-6">
                            <button onClick={() => handleCopy(coupon)} aria-label={`Get Tidewe deal: ${coupon.title}`} className="w-full lg:w-auto text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block" style={{ backgroundColor: BRAND }}>
                              Get Deal
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:w-[35%] space-y-8">
                <div className="w-full flex justify-center mb-6">
                  <a href="https://www.google.com/preferences/source?q=couponsbit.us" target="_blank" rel="nofollow noopener noreferrer" className="inline-block transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#056bfa] rounded-lg">
                    <Image src="https://res.cloudinary.com/couponsbit/image/upload/v1788251342/google_preferred_source_badge_light_en_j9wixw.png" alt="Add as a preferred source on Google" width={280} height={70} className="w-full max-w-[260px] h-auto object-contain" priority />
                  </a>
                </div>
                <div className="space-y-6">

                  <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">TIDEWE Sale: Save on Tactical-Style Gear and Outdoor Essentials</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Upgrading your field equipment does not always have to mean paying full price. TIDEWE regularly features promotional offers on selected outdoor equipment, protective apparel, footwear, and accessories.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Some of the promotional opportunities available on its US website include:
  </p>

  <h4 className="text-black font-black text-base mb-2">Seasonal Sale</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Explore discounts of 10%–30% on selected outdoor equipment, clothing, hunting blinds, and waders during advertised seasonal promotions.
  </p>

  <h4 className="text-black font-black text-base mb-2">New Subscriber Offer</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Sign up for the TIDEWE newsletter to access the advertised 12% new-subscriber discount, subject to its terms.
  </p>

  <h4 className="text-black font-black text-base mb-2">Military Discount</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Eligible military personnel can claim a dedicated 15% discount after verification through GovX.
  </p>

  <h4 className="text-black font-black text-base mb-2">Flash Sales</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Look out for limited-time offers on selected outdoor equipment and accessories.
  </p>

  <h4 className="text-black font-black text-base mb-2">Bundle Deals</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Explore eligible product combinations for additional savings.
  </p>

  <h4 className="text-black font-black text-base mb-2">Rewards Programme</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Earn points through qualifying purchases and other eligible activities to redeem rewards on future orders.
  </p>

  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    Promotions and discount eligibility can change. Check CouponsBit for the latest TIDEWE offers before placing your order.
  </p>
</div>

<div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Why Choose TIDEWE for Outdoor and Field Equipment?</h3>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    TIDEWE focuses on practical outdoor equipment, with products designed for hunting, fishing, and other demanding recreational environments.
  </p>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Here are some reasons to explore the brand:
  </p>

  <h4 className="text-black font-black text-base mb-2">Functional Outdoor Equipment</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Discover footwear, waterproof apparel, heated clothing, and other practical outdoor essentials.
  </p>

  <h4 className="text-black font-black text-base mb-2">Weather Protection</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Explore products designed for wet, cold, and changing outdoor conditions.
  </p>

  <h4 className="text-black font-black text-base mb-2">Field-Oriented Apparel</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Find clothing and equipment suited to extended outdoor activities.
  </p>

  <h4 className="text-black font-black text-base mb-2">Military Savings</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Eligible service members can access a dedicated 15% discount after verification.
  </p>

  <h4 className="text-black font-black text-base mb-2">Product Variety</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Shop waders, boots, rangefinders, rain suits, heated vests, and hunting equipment.
  </p>

  <h4 className="text-black font-black text-base mb-2">Seasonal Promotions</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Take advantage of selected product discounts, flash sales, and promotional bundles.
  </p>

  <h4 className="text-black font-black text-base mb-2">Rewards and Membership Benefits</h4>
  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
    Explore available rewards for qualifying purchases and other eligible activities.
  </p>

  <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
    TIDEWE also advertises a one-year warranty and a 30-day money-back guarantee, subject to the applicable product and policy conditions.
  </p>
</div>

                </div>
              </div>
            </div>
          </div>
        </section>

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
                  <p className="font-black text-[12px] uppercase mb-4" style={{ color: BRAND }}>{store.dealText}</p>
                  <span className="font-black text-[12px] uppercase hover:underline decoration-2" style={{ color: BRAND }}>Visit Store →</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/stores" className="inline-flex items-center gap-2 px-9 py-3.5 border-2 text-white rounded-full font-black hover:opacity-90 transition-all duration-300 shadow-sm hover:shadow-xl" style={{ borderColor: BRAND, backgroundColor: BRAND }}>
              <LayoutGrid className="w-4 h-4" /> View More Stores
            </Link>
          </div>
        </section>

       <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-20">

      {/* Left Column */}
      <div className="max-w-none">
        <h2 className="text-3xl sm:text-4xl font-black text-black mb-8 leading-tight italic tracking-tight">
          TIDEWE Coupon Code: Tactical Outdoor Gear, Military Discounts &amp; Field Essentials
        </h2>

        <div
          className={cn(
            "text-gray-600 font-semibold leading-relaxed space-y-6 relative transition-all duration-300",
            !isReadMore && "max-h-[540px] overflow-hidden"
          )}
        >
          <p>
            When outdoor conditions become challenging, dependable equipment matters. Whether you are preparing for extended field activities, navigating unpredictable weather, or looking for practical outdoor equipment, TIDEWE offers a range of gear designed around protection, mobility, and functionality.
          </p>
          <p>
            From waterproof waders and tactical-style boots to heated vests, rain suits, rangefinders, and camouflage ground blinds, TIDEWE brings together practical equipment for demanding outdoor environments. Its product range appeals to hunters, outdoor professionals, military personnel, veterans, and people who need reliable gear for field-based activities.
          </p>
          <p>
            Military members can also explore TIDEWE&apos;s dedicated military discount programme, which offers eligible shoppers an additional opportunity to save through verified military affiliation.
          </p>
          <p>
            Before shopping, visit CouponsBit to discover the latest TIDEWE coupon codes, military discounts, and promotional deals. Find an eligible offer and save on your next outdoor equipment purchase.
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
      {[
        {
          id: "tidewe1",
          title: "Tidewe Promo Code: Up to 20% Off Hunting Gear",
          savings: "UP TO 20% OFF",
          userType: "All Users",
          condition: "Take up to 20% off blinds, waders, boots, and outdoor gear.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe2",
          title: "Tidewe Promo Code: Save Up to 18% Storewide",
          savings: "UP TO 18% OFF",
          userType: "All Users",
          condition: "Take up to 18% off eligible hunting and outdoor equipment.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe3",
          title: "Tidewe Discount Code: Buy One, Get the Second 30% Off",
          savings: "BOGO 30% OFF",
          userType: "All Users",
          condition: "Buy one qualifying item, then take 30% off the second.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe4",
          title: "Tidewe Discount Code: Up to 50% Off Vis360 Hunting Blind",
          savings: "UP TO 50% OFF",
          userType: "All Users",
          condition: "Take up to 50% off the Vis360 See-Through Hunting Blind.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe5",
          title: "Tidewe Coupon Code: Up to 62% Off VisTrilogy Hunting Blind",
          savings: "UP TO 62% OFF",
          userType: "All Users",
          condition: "Save up to 62% on the VisTrilogy 4-6 Person Hunting Blind.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe6",
          title: "Tidewe Coupon Code: DeepWade Waterfowl Waders",
          savings: "FROM $449.99 DEAL",
          userType: "All Users",
          condition: "Buy DeepWade Breathable Front Zip Waders from $449.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe7",
          title: "Tidewe Offers Code: QuestWade Elite Comfort Waders",
          savings: "FROM $359.99 DEAL",
          userType: "All Users",
          condition: "QuestWade Elite Comfort Waders start at $359.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe8",
          title: "Tidewe Offers Code: TIZIP® Duck Hunting Waders",
          savings: "FROM $459.99 DEAL",
          userType: "All Users",
          condition: "TIZIP® Duck Hunting Waders start at $459.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe9",
          title: "Tidewe Voucher Code: FowlStorm Elite Hunting Jacket",
          savings: "FROM $99.99 DEAL",
          userType: "All Users",
          condition: "Shop the FowlStorm Elite Hunting Jacket from $99.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe10",
          title: "Tidewe Voucher Code: ThermShift Heated Vest",
          savings: "FROM $89.99 DEAL",
          userType: "All Users",
          condition: "Get the ThermShift Women's Heated Vest from $89.99 (reg. $128.99).",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe11",
          title: "Tidewe Sales: TorridSeeker Heated Waders",
          savings: "UP TO 37% OFF",
          userType: "All Users",
          condition: "Shop TorridSeeker Heated Waders from $149.99.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe12",
          title: "Tidewe Sales: Vis360 Hunting Blind Member Pricing",
          savings: "MEMBER DEAL",
          userType: "Members",
          condition: "Eligible members get reduced pricing on the Vis360 Hunting Blind.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe13",
          title: "Tidewe Sales: Hunting Waders Collection",
          savings: "WADERS SALE DEAL",
          userType: "All Users",
          condition: "Choose from DeepWade, QuestWade, and TIZIP® collections.",
          validTill: "31 Dec 2026",
        },
        {
          id: "tidewe14",
          title: "Tidewe Sales: Hunting Apparel Collection",
          savings: "APPAREL SALE DEAL",
          userType: "All Users",
          condition: "Shop hunting jackets, heated apparel, and performance clothing.",
          validTill: "31 Dec 2026",
        },
      ].map((item, i, arr) => {
        const isLast = i === arr.length - 1;
        const borderClass = !isLast ? "border-b border-slate-100" : "";
        const zebraClass = i % 2 === 1 ? "bg-slate-50/40" : "bg-white";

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
                {item.savings}
              </span>
            </td>

            {/* Eligibility */}
            <td className="p-5 align-middle font-bold text-slate-700 whitespace-nowrap">
              {item.userType}
            </td>

            {/* Key Conditions */}
            <td className="p-5 align-middle font-semibold text-slate-600 max-w-[240px]">
              {item.condition}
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

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-2xl font-black text-black">
              TIDEWE Military Discount: Exclusive Savings for Service Members
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Military personnel and veterans often need practical equipment for outdoor training, field activities, travel, and challenging environments. TIDEWE makes its products more accessible to eligible members of the military community through a dedicated military discount programme.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              The brand advertises a 15% military discount, available after successful verification through GovX.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-2">
              Who Is Eligible for the TIDEWE Military Discount?
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Eligible military-affiliated customers can verify their status through GovX. The verification process determines eligibility based on the supported military affiliation categories.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-2">
              How to Claim Your Military Discount
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Follow these steps to access the TIDEWE military offer:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 font-bold text-sm sm:text-base">
              <li>Visit the official TIDEWE military discount page.</li>
              <li>Select the military verification option.</li>
              <li>Continue to GovX to verify your military affiliation.</li>
              <li>Complete the required verification process.</li>
              <li>Once approved, follow the instructions to access your discount.</li>
              <li>Shop for eligible TIDEWE products and apply the available offer according to its terms.</li>
            </ol>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              The military discount is particularly useful for service members looking to purchase waterproof clothing, outdoor footwear, heated apparel, and other field-oriented equipment.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Visit the official TIDEWE Military Discount page for eligibility requirements and current redemption conditions.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-black text-black">
              Does TIDEWE Offer a Student Discount?
            </h3>
            <p>
              Students interested in outdoor equipment and field-ready clothing may also be looking for additional savings. However, a dedicated TIDEWE student discount could not be verified on the official US website.
            </p>
            <p>
              Students can still explore seasonal promotions, newsletter discounts, flash sales, and other available offers to find lower prices on selected products.
            </p>
            <p>
              Check CouponsBit for the latest TIDEWE coupon codes and promotional updates.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-2xl font-black text-black">
              Explore TIDEWE Military-Style Outdoor and Field Equipment
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              TIDEWE offers several product categories that can support outdoor mobility, weather protection, visibility, and equipment selection in challenging environments. While its products are primarily marketed for hunting and recreational outdoor activities, some categories may also interest military personnel and tactical outdoor enthusiasts looking for practical field gear.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-2">
              TIDEWE Boots and Hunting Footwear
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Footwear is an important part of any field setup. Whether navigating muddy trails, uneven terrain, or wet outdoor environments, the right boots can help improve comfort and stability.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              TIDEWE offers hunting and outdoor boots with features that vary by model, including:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Waterproof construction for wet environments.</li>
              <li>Insulated options for cold-weather conditions.</li>
              <li>Rubber outsoles for outdoor traction.</li>
              <li>Different boot heights and designs.</li>
              <li>Comfortable options for extended outdoor wear.</li>
            </ul>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              TIDEWE hunting boots can be worth exploring for outdoor professionals, hunters, and individuals who spend considerable time in demanding terrain.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              TIDEWE Waders for Wet-Environment Protection
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Working or moving through wet environments requires appropriate protective clothing. TIDEWE waders are designed to provide waterproof coverage for activities such as fishing, waterfowl hunting, and other outdoor applications.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Available styles include:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Neoprene waders for insulated protection.</li>
              <li>Breathable waders for moisture management.</li>
              <li>Chest waders for greater coverage.</li>
              <li>Bootfoot waders with integrated footwear.</li>
              <li>Selected heated and insulated options.</li>
            </ul>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              For field-oriented use, consider the waterproof specifications, insulation, material construction, and fit before selecting a pair.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              TIDEWE Heated Vest for Cold-Weather Conditions
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Cold weather can affect comfort and mobility during extended outdoor activities. A heated vest can provide an additional layer of warmth without requiring multiple bulky clothing layers.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              TIDEWE heated vests feature model-dependent options such as rechargeable battery-powered heating, adjustable temperature settings, and insulated or fleece construction.
            </p>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              They may be useful for:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-gray-700 font-bold text-sm sm:text-base">
              <li>Cold-weather outdoor work.</li>
              <li>Hunting and camping.</li>
              <li>Extended outdoor observation.</li>
              <li>Winter travel and recreational activities.</li>
              <li>Outdoor field assignments.</li>
            </ul>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Check the battery compatibility, heating zones, operating time, and garment specifications before purchasing.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              TIDEWE Rain Suit and Waterproof Apparel
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Unpredictable weather can make outdoor activities challenging. TIDEWE rain suits offer waterproof jacket-and-pants combinations designed to help protect against rain and wet conditions.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              These products are worth exploring for outdoor workers, hunters, campers, and people who need lightweight weather protection.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              When choosing a rain suit, compare its waterproof rating, breathability, material, fit, and packability.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              TIDEWE Rangefinder for Outdoor Distance Measurement
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Distance measurement can be useful when assessing outdoor terrain and planning recreational or hunting activities.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              TIDEWE rangefinders include models with different distance-measuring capabilities. Depending on the product, shoppers can explore options advertised with 700-yard and 1,000-yard measuring ranges.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Consider the measuring range, accuracy specifications, display, and operating features before choosing a TIDEWE range finder.
            </p>

            <h3 className="text-xl font-black text-[#056bfa] pt-3">
              TIDEWE Blind and Ground Blind
            </h3>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              TIDEWE ground blinds are designed primarily for hunting applications. They provide concealed spaces for observing wildlife while offering different viewing configurations.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Available designs include portable pop-up blinds, camouflage options, and models with expanded viewing areas.
            </p>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              For shoppers interested in outdoor observation, these products offer different configurations depending on capacity, portability, and visibility requirements.
            </p>
          </div>

          <div className="space-y-4 bg-white p-8 sm:p-10 rounded-[36px] border border-[#ececec] shadow-sm my-8">
            <h3 className="text-xl font-black text-[#056bfa]">
              How to Use TIDEWE Coupon Codes on CouponsBit
            </h3>
            <p className="text-gray-700 font-bold text-sm sm:text-base">
              Want to save more when shopping for TIDEWE outdoor equipment? Follow these steps to redeem an eligible discount:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 font-bold text-sm sm:text-base">
              <li>Visit CouponsBit and open the TIDEWE store page.</li>
              <li>Browse the available coupon codes and promotional offers.</li>
              <li>Select the deal that best matches your shopping requirements.</li>
              <li>Copy the coupon code if the offer requires one.</li>
              <li>Visit the official TIDEWE website and add your preferred products to the shopping cart.</li>
              <li>Proceed to checkout and locate the discount code field.</li>
              <li>Enter your copied code and apply it.</li>
              <li>Check the updated order total to confirm that the discount has been applied.</li>
            </ol>
            <p className="text-gray-600 font-semibold text-sm sm:text-base">
              Review the offer terms, eligible products, and expiry dates before completing your purchase.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa]">
              Shop TIDEWE and Save on Field-Ready Outdoor Equipment
            </h3>
            <p>
              From waterproof footwear and insulated waders to heated vests, rain suits, and practical outdoor accessories, TIDEWE offers equipment for people who spend time in challenging outdoor environments. Its product range can appeal to military personnel, veterans, outdoor professionals, hunters, and tactical outdoor enthusiasts looking for functional field essentials.
            </p>
            <p>
              Eligible military members can also take advantage of the brand&apos;s dedicated 15% military discount after completing GovX verification. Other shoppers can explore seasonal promotions, newsletter savings, and available coupon codes.
            </p>
            <p>
              Before placing your order, visit CouponsBit to discover the latest TIDEWE coupon codes, military discount information, and promotional deals. Find an eligible offer and save on your next outdoor equipment purchase.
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
              q: "1. Does TIDEWE offer a military discount?",
              a: "Yes. TIDEWE advertises a 15% military discount for eligible military-affiliated shoppers. Verification is completed through GovX before accessing the offer.",
            },
            {
              q: "2. How can I claim the TIDEWE military discount?",
              a: "Visit TIDEWE's official military discount page, select the verification option, and complete the process through GovX. Once your affiliation is approved, follow the instructions to access the discount.",
            },
            {
              q: "3. Does TIDEWE offer a student discount?",
              a: "A dedicated student discount could not be verified on TIDEWE's official US website. Students can explore other available promotions, newsletter offers, and seasonal sales.",
            },
            {
              q: "4. Is TIDEWE a military gear brand?",
              a: "TIDEWE primarily specialises in hunting and outdoor equipment rather than military-issued tactical equipment. Its waterproof apparel, boots, heated clothing, and other outdoor products may appeal to military personnel and outdoor professionals looking for practical field-use gear.",
            },
            {
              q: "5. What types of outdoor equipment does TIDEWE sell?",
              a: "TIDEWE offers hunting blinds, waterproof waders, boots, heated vests, rain suits, rangefinders, camouflage apparel, and other outdoor accessories.",
            },
            {
              q: "6. Does TIDEWE sell waterproof boots?",
              a: "Yes. TIDEWE offers selected waterproof hunting and outdoor boots. Product features vary by model, so check the specifications for insulation, traction, and waterproof construction.",
            },
            {
              q: "7. Are TIDEWE heated vests suitable for cold-weather activities?",
              a: "TIDEWE offers heated vests with model-dependent battery-powered heating features and adjustable temperature settings. They can be useful for cold-weather outdoor activities, provided the garment is suitable for the intended conditions.",
            },
            {
              q: "8. Does TIDEWE offer seasonal discounts?",
              a: "Yes. TIDEWE advertises seasonal promotions, flash sales, and discounts on selected outdoor equipment. The available savings and eligible products vary throughout the year.",
            },
            {
              q: "9. Does TIDEWE provide a product warranty?",
              a: "TIDEWE advertises a one-year warranty, subject to the applicable product coverage and warranty conditions. Check its official policy for details.",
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
            Popular TIDEWE Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              "TIDEWE Coupon Code",
              "TIDEWE Military Discount",
              "TIDEWE Waders",
              "TIDEWE Heated Vest",
              "TIDEWE Hunting Boots",
              "TIDEWE Rain Suit",
              "TIDEWE Rangefinder",
              "TIDEWE Ground Blind",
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
            Today&apos;s Top TIDEWE Deals
          </h3>
          <div className="space-y-5">
            {TIDEWE_COUPONS.slice(0, 5).map((coupon, i) => (
              <div
                key={i}
                onClick={() => handleCopy(coupon)}
                className="flex items-center gap-4 group cursor-pointer p-2 -mx-2 rounded-2xl hover:bg-[#fafafa] transition-colors"
              >
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shrink-0">
                  T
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
                  aria-label={`Get TIDEWE deal: ${coupon.topLabel} ${coupon.mainValue}`}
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
