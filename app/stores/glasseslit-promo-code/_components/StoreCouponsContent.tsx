"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight, Star, Tag, Percent, Users, BadgeCheck, ExternalLink,
  ShieldCheck, PiggyBank, RefreshCw, ChevronDown, CheckCircle, LayoutGrid,
  Copy, Check,
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { Coupon, GLASSESLIT_COUPONS } from "./offers";

interface StoreItem { name: string; logo: string; dealText: string; href: string; }

const RELATED_STORES: StoreItem[] = [
  { name: "Fytoo",       logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782114026/fytoo-logo_pp9aoo.webp",                                  dealText: "Buy 1 Get 2nd 50% OFF", href: "/stores/fytoo-discount-code" },
  { name: "Abercrombie", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787571687/abercombie-fetch_ereq8r.webp",                                           dealText: "Up to 40% OFF",         href: "/stores/abercrombie-discount-code" },
  { name: "Adidas",      logo: "https://res.cloudinary.com/couponsbit/image/upload/v1788783181/adidas-logo_brulmo.webp",                                                dealText: "Up to 50% OFF",         href: "/stores/adidas-promo-code" },
  { name: "Birkenstock", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1792648468/birkenstork_logo_nin4ru.webp",                             dealText: "Up to 30% OFF",         href: "/stores/birkenstock-promo-code" },
  { name: "Ariat",       logo: "https://res.cloudinary.com/couponsbit/image/upload/v1793614080/Ariat-Logo_fsk8nx.webp",                                                 dealText: "Up to 25% OFF",         href: "/stores/ariat-promo-code" },
  { name: "Andie Swim",  logo: "https://res.cloudinary.com/couponsbit/image/upload/v1791543378/Andie_swim_discount_code_cnars1.webp",                                   dealText: "Up to 20% OFF",         href: "/stores/andie-swim-discount-code" },
];

const STORE_URL = "https://performance.gotrackier.com/click?campaign_id=5110&pub_id=1015";
const BRAND = "#056bfa";

export default function GlasseslitCouponsContent() {
  const [showToast, setShowToast] = useState(false);
  const [toastCode, setToastCode] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isReadMore, setIsReadMore] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const handleCopy = (coupon: Coupon) => {
    if (coupon.code) {
      navigator.clipboard.writeText(coupon.code);
      setToastCode(coupon.code);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }
    window.open(STORE_URL, "_blank", "noopener,noreferrer");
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
              <span className="text-black font-extrabold">Glasseslit</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1798530491/glasseslit.webp" alt="Glasseslit" width={112} height={112} className="w-full h-full object-contain p-2" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Glasseslit Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1,2,3,4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(12.4k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      A GlassesLit promo code helps you save up to 43% on selected spring hinge eyeglasses, with prices dropping from $29.95 to $17 on eligible styles. You can also buy one pair of frames with lenses and get the second pair at 50% off, while orders over $69 qualify for free shipping in the US and Canada. For the biggest savings in December 2026, combine frame discounts with the BOGO offer whenever eligible before completing your order.
                    </p>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 mb-2 text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-colors" style={{ backgroundColor: BRAND }}>
                      Visit Store <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="hidden md:block flex-1">
                <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="block h-[250px]">
                  <div className="relative rounded-2xl overflow-hidden h-full shadow-lg">
                    <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1798537509/glassesslit-promo-code.webp" alt="Glasseslit Promo Code" width={600} height={250} className="w-full h-full object-cover" fetchPriority="high" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="hidden md:block bg-[#f5f5f5] py-5 border-y border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
              {[
                { icon: Star,       title: "Top Deals",        sub: "Best Glasseslit eyewear offers" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank,  title: "Big Savings",      sub: "Save up to 60% on selected frames" },
                { icon: RefreshCw,  title: "Updated Daily",    sub: "New offers every single day" },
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
                <div className="mb-10"><h2 className="text-2xl font-black text-black leading-tight">Glasseslit Coupon Codes &amp; Offers</h2></div>
                {GLASSESLIT_COUPONS.map((coupon) => (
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
                          <div className="w-full lg:w-[210px] flex flex-col items-center justify-center gap-3 px-3 sm:px-5 py-3 sm:py-6">
                            <button onClick={() => handleCopy(coupon)} aria-label={`Get Glasseslit deal: ${coupon.title}`} className="w-full text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block" style={{ backgroundColor: BRAND }}>
                              Get Deal
                            </button>
                            {coupon.code && (
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(coupon.code!);
                                  setCopiedId(coupon.id);
                                  setTimeout(() => setCopiedId(null), 2000);
                                }}
                                className="w-full border-2 border-dashed border-[#056bfa] bg-white hover:bg-blue-50 text-[#056bfa] font-extrabold text-xs sm:text-sm py-2 px-3 rounded-xl flex items-center justify-between transition-colors uppercase tracking-wider"
                              >
                                <span>{coupon.code}</span>
                                <span className="flex items-center gap-1 text-[11px] uppercase">
                                  {copiedId === coupon.id ? <><Check size={14} /><span className="text-green-600">Copied</span></> : <><Copy size={14} />Copy</>}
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

              <div className="lg:w-[35%] space-y-8">
                <div className="w-full flex justify-center mb-6">
                  <a href="https://www.google.com/preferences/source?q=couponsbit.us" target="_blank" rel="nofollow noopener noreferrer" className="inline-block transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#056bfa] rounded-lg">
                    <Image src="https://res.cloudinary.com/couponsbit/image/upload/v1788251342/google_preferred_source_badge_light_en_j9wixw.png" alt="Add as a preferred source on Google" width={280} height={70} className="w-full max-w-[260px] h-auto object-contain" priority />
                  </a>
                </div>
                <div className="space-y-6">

                  <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Explore Eyewear Styles at GlassesLit
  </h3>
  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    GlassesLit features different frame styles to help you find eyewear that suits your everyday needs and personal taste.
  </p>
  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Cateye Eyeglasses:</span>{" "}
      <span className="text-[#2C2C40]">Add a stylish touch to your look with fashionable cateye frames, including selected spring hinge designs.</span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Geometric Frames:</span>{" "}
      <span className="text-[#2C2C40]">Explore distinctive geometric shapes for a contemporary eyewear style.</span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Aviator Eyeglasses:</span>{" "}
      <span className="text-[#2C2C40]">Choose classic aviator-inspired frames that work well for everyday styling.</span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Browline Eyeglasses:</span>{" "}
      <span className="text-[#2C2C40]">Find timeless browline designs suitable for work, school and daily wear.</span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Rectangle Eyeglasses:</span>{" "}
      <span className="text-[#2C2C40]">Opt for versatile rectangular frames available for prescription and blue-light lenses.</span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Square Sunglasses:</span>{" "}
      <span className="text-[#2C2C40]">Browse modern square sunglasses for outdoor use and everyday styling.</span>
    </li>
  </ul>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    How to Shop GlassesLit Deals Through CouponsBit
  </h3>
  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    You don't need a promo code to access the featured GlassesLit offers. Follow these steps to shop:
  </p>
  <ol className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-decimal list-inside">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">Visit the GlassesLit store through the shopping link available on CouponsBit.</span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">Browse the available eyeglasses, sunglasses and featured sale collections.</span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">Select your preferred frames and choose the required lens options, if applicable.</span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">Add the selected products to your shopping cart.</span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">Review the available discounts and shipping benefits at checkout.</span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">Complete your purchase after confirming the final price and applicable offer conditions.</span>
    </li>
  </ol>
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
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Left */}
      <div className="prose max-w-none text-left">
        <h2 className="text-3xl font-black text-black mb-6 leading-tight italic">
          GlassesLit Deals – Save Up to 50% on Eyeglasses &amp; Sunglasses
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
      {GLASSESLIT_COUPONS.map((item, i, arr) => {
        const isLast = i === arr.length - 1;
        const borderClass = !isLast ? "border-b border-slate-100" : "";
        const zebraClass = i % 2 === 1 ? "bg-slate-50/40" : "bg-white";
        const savingsLabel = `${item.topLabel ? `${item.topLabel} ` : ""}${item.mainValue}${item.offText ? ` ${item.offText}` : ""}`.trim();
        const conditionText = item.points?.[0] || item.description;
        const promoCode = "code" in item ? item.code : "";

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
              {promoCode ? (
                <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[12px] font-extrabold text-slate-800">
                  {promoCode}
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
          <p>
            Looking for affordable eyewear without compromising on style and comfort? Explore the latest GlassesLit deals on CouponsBit and save on a wide range of eyeglasses and sunglasses. From prescription-ready frames and flexible spring hinge designs to trendy cat eye, aviator, geometric and browline styles, GlassesLit offers eyewear options for different preferences.
          </p>

          <p>
            Shop the Happy New Year Sale to find seasonal markdowns, enjoy a Buy One, Get One 50% Off offer on qualifying frames with lenses, and get free shipping on orders over $69 across the US and Canada. You can access these offers directly through the GlassesLit shopping link on CouponsBit, with no promo code required for eligible deals.
          </p>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">About GlassesLit</h3>
            <p>
              GlassesLit offers a selection of eyeglasses and sunglasses in contemporary and classic designs. Its collection includes prescription-ready frames, fashion eyewear and styles featuring flexible spring hinges for added comfort during everyday wear.
            </p>
            <p>
              Whether you&apos;re looking for a fresh pair of prescription glasses, sunglasses for outdoor use or an additional frame for your collection, you can explore different shapes, sizes and styles at GlassesLit.
            </p>
          </div>

          <div className="space-y-6 bg-white p-10 rounded-[40px] border border-[#f0f0f0] shadow-sm my-10">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">Latest GlassesLit Deals and Offers</h3>
            <p className="text-gray-700 font-bold leading-relaxed">
              Check out the featured GlassesLit discounts and seasonal promotions available to shoppers.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#f0f0f0] text-black font-black text-sm">
                    <th className="py-3 pr-4">GlassesLit Offer</th>
                    <th className="py-3 pl-4">Discount / Price</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 font-bold text-sm divide-y divide-[#f0f0f0]">
                  <tr>
                    <td className="py-3 pr-4">Happy New Year Sale</td>
                    <td className="py-3 pl-4">Savings on selected eyeglasses and sunglasses</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Buy One, Get One Offer</td>
                    <td className="py-3 pl-4">Get 50% OFF the second qualifying pair of frames with lenses</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">100415 Cateye Spring Hinge Eyeglasses</td>
                    <td className="py-3 pl-4">43% OFF – Now $17 instead of $29.95</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">100413 Cateye Spring Hinge Eyeglasses</td>
                    <td className="py-3 pl-4">43% OFF – Now $17 instead of $29.95</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">100395 Geometric Spring Hinge Eyeglasses</td>
                    <td className="py-3 pl-4">43% OFF – Now $17 instead of $29.95</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">200976 Aviator Spring Hinge Eyeglasses</td>
                    <td className="py-3 pl-4">43% OFF – Now $17 instead of $29.95</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">100404 Browline Spring Hinge Eyeglasses</td>
                    <td className="py-3 pl-4">43% OFF – Now $17 instead of $29.95</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">200968 Rectangle Spring Hinge Eyeglasses</td>
                    <td className="py-3 pl-4">43% OFF – Now $17 instead of $29.95</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">400249 Square Sunglasses</td>
                    <td className="py-3 pl-4">43% OFF – Now $17 instead of $29.95</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Free Shipping</td>
                    <td className="py-3 pl-4">On orders over $69 across the US and Canada</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 font-bold leading-relaxed">
              Discounts and product availability may change. Check the GlassesLit website for the latest prices, eligible products and offer conditions.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">Shop GlassesLit Eyewear and Save with CouponsBit</h3>
            <p>
              Refresh your eyewear collection with stylish frames and sunglasses at attractive prices. Explore the latest GlassesLit offers on CouponsBit to find discounts on selected spring hinge frames, enjoy savings on qualifying second pairs and get free shipping on orders over $69. Visit GlassesLit through the available shopping link and check the latest deals before completing your purchase.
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
          <h3 className="text-2xl font-black text-black mb-8">Frequently Asked Questions</h3>
          {[
            {
              q: "1. Does GlassesLit have a promo code?",
              a: "The featured GlassesLit offers on CouponsBit do not require a promo code. You can access eligible discounts directly through the store's shopping link and check the applicable savings at checkout.",
            },
            {
              q: "2. What is the latest GlassesLit offer?",
              a: "The featured offers include up to 43% off selected eyeglasses and sunglasses, a Buy One, Get One 50% Off deal on qualifying frames with lenses, and free shipping on orders over $69.",
            },
            {
              q: "3. Does GlassesLit offer a Buy One, Get One deal?",
              a: "Yes. GlassesLit features a Buy One, Get One 50% Off promotion. Buy one qualifying pair of frames with lenses and get 50% off the second eligible pair. Check the product and offer terms before purchasing.",
            },
            {
              q: "4. Does GlassesLit offer free shipping in the US?",
              a: "Yes. GlassesLit offers free shipping on orders over $69 across the US and Canada, subject to the applicable shipping terms.",
            },
            {
              q: "5. Can I get prescription lenses with GlassesLit frames?",
              a: "Several featured frames are suitable for prescription lenses. Some styles may also support fashion-only or blue-light lens options. Check the specifications of your selected frame before ordering.",
            },
          ].map((faq, i) => (
            <div key={i} className="bg-white rounded-[32px] overflow-hidden border border-[#f0f0f0] shadow-sm transition-all duration-300">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-[#fcfcfc] transition-colors"
              >
                <span className="text-black font-black text-base">{faq.q}</span>
                <div className={cn("bg-[#f0f0f0] p-2 rounded-xl transition-all", openFaq === i && "rotate-180")} style={openFaq === i ? { backgroundColor: BRAND } : {}}>
                  <ChevronDown className={cn("w-4 h-4 text-gray-500", openFaq === i && "text-white")} />
                </div>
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
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">Popular GlassesLit Searches</h3>
          <div className="flex flex-wrap gap-2.5">
            {["GlassesLit Deals", "Eyeglasses Sale", "Sunglasses", "BOGO 50% Off", "Cateye Frames", "Aviator Eyeglasses", "Free Shipping $69+", "Happy New Year Sale"].map(tag => (
              <span key={tag} className="bg-white px-4 py-2.5 rounded-full text-[12px] font-black text-[#056bfa] uppercase tracking-widest shadow-sm border border-white">{tag}</span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[40px] p-10 border-2 border-[#f0f0f0] shadow-sm">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">Today's Top GlassesLit Deals</h3>
          <div className="space-y-6">
            {GLASSESLIT_COUPONS.slice(0, 5).map((coupon, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shadow-inner">G</div>
                <div className="flex-1 min-w-0">
                  <p className="text-black font-black text-[11px] uppercase tracking-widest leading-none group-hover:text-[#056bfa] transition-colors">{coupon.topLabel} {coupon.mainValue}</p>
                  <p className="text-gray-600 font-medium text-[12px] truncate leading-none mt-0.5 normal-case">{coupon.title}</p>
                </div>
                <button
                  onClick={() => handleCopy(coupon)}
                  aria-label={`Get GlassesLit deal: ${coupon.topLabel} ${coupon.mainValue}`}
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
