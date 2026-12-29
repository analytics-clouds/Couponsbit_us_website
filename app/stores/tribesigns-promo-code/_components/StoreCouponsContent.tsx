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
import { Coupon, TRIBESIGNS_COUPONS } from "./offers";

interface StoreItem { name: string; logo: string; dealText: string; href: string; }

const RELATED_STORES: StoreItem[] = [
  { name: "Carhartt",  logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp",   dealText: "Up to 25% OFF", href: "/stores/carhartt-promo-code" },
  { name: "Vans",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp",      dealText: "Up to 50% OFF", href: "/stores/vans-promo-code" },
  { name: "Puma",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp",      dealText: "Up to 40% OFF", href: "/stores/puma-promo-code" },
  { name: "Hollister", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp", dealText: "Up to 30% OFF", href: "/stores/hollister-promo-code" },
  { name: "Jockey",    logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797507705/jockey-logo.webp",    dealText: "Up to 40% OFF", href: "/stores/jockey-promo-code" },
  { name: "Tidewe",    logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797570890/tidewe-logo.webp",    dealText: "Up to 30% OFF", href: "/stores/tidewe-promo-code" },
];

const STORE_URL = "https://performance.gotrackier.com/click?campaign_id=5101&pub_id=1015";
const BRAND = "#056bfa";

export default function TribesignsCouponsContent() {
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
              <span className="text-black font-extrabold">Tribesigns</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797592140/triibesigns.webp" alt="Tribesigns" width={112} height={112} className="w-full h-full object-contain p-2" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Tribesigns Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1,2,3,4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(18.6k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Save more on stylish home furniture with the latest Tribesigns promo code CB12, which gives you an extra 12% OFF on eligible orders in Jan 2027. You can combine your savings with up to 80% OFF clearance items, up to 60% OFF the Christmas Sale, and discounts on executive desks, console tables, rugs, lighting, dining tables, and more. Looking for a Tribesigns discount code? We regularly verify working offers so you can confidently shop premium furniture and home décor while maximizing your savings with code CB12.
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
                    <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1798108673/tribesigmn-promo-code.webp" alt="Tribesigns Promo Code" width={600} height={250} className="w-full h-full object-cover" fetchPriority="high" />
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
                { icon: Star, title: "Top Deals", sub: "Best Tribesigns furniture offers" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank, title: "Big Savings", sub: "Save up to 30% on selected items" },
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
                <div className="mb-10"><h2 className="text-2xl font-black text-black leading-tight">Tribesigns Coupon Codes & Offers</h2></div>
                {TRIBESIGNS_COUPONS.map((coupon) => (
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
                            <button onClick={() => handleCopy(coupon)} aria-label={`Get Tribesigns deal: ${coupon.title}`} className="w-full text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block" style={{ backgroundColor: BRAND }}>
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

                 <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">Explore Furniture at Tribesigns</h3>
  <p className="text-gray-500 font-medium text-sm leading-relaxed mb-4">
    Tribesigns offers furniture for different rooms and everyday requirements. Here are some of the categories worth exploring:
  </p>
  <ul className="list-disc pl-5 text-gray-500 font-medium text-sm leading-relaxed space-y-1.5">
    <li>Office Desks: Choose from executive desks and functional workstations designed for home offices and professional spaces.</li>
    <li>Dining Tables: Find dining furniture that combines everyday practicality with contemporary styling.</li>
    <li>Bookcases and Storage: Organise books, accessories and household essentials with versatile shelving and storage furniture.</li>
    <li>Console Tables: Add functional surface space to entryways, living rooms and other areas.</li>
    <li>Coffee and End Tables: Complete your living room with furniture designed for everyday convenience.</li>
    <li>Shoe Cabinets: Keep entryways organised with practical shoe storage options.</li>
    <li>Bedroom Furniture: Explore furniture solutions to make your bedroom more functional and comfortable.</li>
  </ul>
</div>

<div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">How to Use Tribesigns Promo Code CB12</h3>
  <p className="text-gray-500 font-medium text-sm leading-relaxed mb-4">
    Follow these steps to apply the Tribesigns promo code at checkout:
  </p>
  <ol className="list-decimal pl-5 text-gray-500 font-medium text-sm leading-relaxed space-y-1.5 mb-4">
    <li>Visit the Tribesigns website and browse the available furniture collection.</li>
    <li>Select the products you want to purchase and add them to your shopping cart.</li>
    <li>Proceed to checkout when you&apos;re ready.</li>
    <li>Find the promo code or discount code field.</li>
    <li>Enter CB12 and apply it.</li>
    <li>Check whether the discount has been applied to your eligible order before completing the payment.</li>
  </ol>
  <p className="text-gray-500 font-medium text-sm leading-relaxed">
    If the code doesn&apos;t work, review the offer terms, product eligibility and any applicable restrictions.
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
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Left */}
      <div className="prose max-w-none text-left">
        <h2 className="text-3xl font-black text-black mb-6 leading-tight italic">
          Tribesigns Promo Code CB12 – Save on Home &amp; Office Furniture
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
      {TRIBESIGNS_COUPONS.map((item, i, arr) => {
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
          <p>
            Looking for a Tribesigns promo code to save on furniture for your home or office? Explore the latest Tribesigns deals and furniture discounts on CouponsBit. Apply promo code CB12 at checkout to unlock additional savings on eligible purchases.
          </p>

          <p>
            From functional office desks and spacious dining tables to stylish bookcases and storage solutions, Tribesigns offers furniture designed to complement modern living and working spaces. Check out the latest offers below and find the right pieces for your space at a better value.
          </p>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">About Tribesigns</h3>
            <p>
              Founded in 2011, Tribesigns is a furniture brand offering practical and contemporary designs for homes and offices. Its collection includes executive desks, dining tables, bookcases, console tables, shoe cabinets, coffee tables, end tables, bedroom furniture and other storage solutions.
            </p>
            <p>
              Whether you&apos;re setting up a home office, refreshing your dining area or looking for additional storage, Tribesigns offers a variety of furniture options to suit different spaces and needs.
            </p>
          </div>

          <div className="space-y-6 bg-white p-10 rounded-[40px] border border-[#f0f0f0] shadow-sm my-10">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">Latest Tribesigns Deals and Discounts</h3>
            <p className="text-gray-700 font-bold leading-relaxed">
              Explore the available Tribesigns offers and use the promo code where applicable to get more value from your purchase.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#f0f0f0] text-black font-black text-sm">
                    <th className="py-3 pr-4">Offer</th>
                    <th className="py-3 pl-4">Discount or Benefit</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 font-bold text-sm divide-y divide-[#f0f0f0]">
                  <tr>
                    <td className="py-3 pr-4">Tribesigns Promo Code CB12</td>
                    <td className="py-3 pl-4">Additional savings on eligible purchases</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Christmas Sale</td>
                    <td className="py-3 pl-4">Up to 60% OFF</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Email Newsletter Offer</td>
                    <td className="py-3 pl-4">Get 15% OFF when you subscribe</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Free Standard Shipping</td>
                    <td className="py-3 pl-4">Available across most US locations</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Tribesigns Rewards Program</td>
                    <td className="py-3 pl-4">Earn 1 point for every eligible $1 spent</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 font-bold leading-relaxed">
              Offer availability, eligibility and exclusions may vary. Check the terms at checkout before placing your order.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">Get More Value with the Tribesigns Rewards Program</h3>
            <p>
              Tribesigns also offers a rewards program through which eligible purchases and selected activities can earn points.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600 font-bold">
              <li>Earn 1 point for every eligible $1 spent.</li>
              <li>Redeem 100 points for $1.</li>
              <li>Earn additional points through eligible birthday, referral, social media and review activities.</li>
              <li>Progress through the Bronze, Silver, Gold, Platinum and Diamond VIP tiers.</li>
            </ul>
            <p>
              Points are generally valid for two years, subject to the program&apos;s terms and conditions. Check your rewards account for the latest details on earning and redeeming points.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">Furnish Your Space for Less with Tribesigns</h3>
            <p>
              Whether you&apos;re upgrading your home office, refreshing your dining area or adding practical storage, Tribesigns offers furniture for a range of spaces and needs. Explore the latest deals on CouponsBit and apply promo code CB12 at checkout to save on eligible purchases. Check the offer terms before ordering to make the most of your shopping experience.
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
              q: "1. What is the latest Tribesigns promo code?",
              a: "You can use CB12 as the Tribesigns promo code for additional savings on eligible purchases. Check the terms at checkout to confirm its availability and applicable discount.",
            },
            {
              q: "2. Where can I find the latest Tribesigns deals?",
              a: "You can explore the latest Tribesigns discounts, sale offers and promo code updates on CouponsBit. Review the available deals before shopping to find an offer that suits your purchase.",
            },
            {
              q: "3. Does Tribesigns offer a discount to new subscribers?",
              a: "Yes. Tribesigns offers a 15% discount when you subscribe to its email newsletter. Check the subscription terms and your welcome offer for eligibility details.",
            },
            {
              q: "4. Does Tribesigns offer free shipping in the United States?",
              a: "Tribesigns provides free standard shipping across most US locations. However, certain destinations, including Alaska, Hawaii, Guam, Puerto Rico and APO/FPO/DPO addresses, are excluded.",
            },
            {
              q: "5. Can I combine the Tribesigns promo code with other discounts?",
              a: "Whether promo code CB12 can be combined with another offer depends on the applicable terms. Review the conditions of each promotion and check the final order total before completing your purchase.",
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
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">Popular Tribesigns Searches</h3>
          <div className="flex flex-wrap gap-2.5">
            {["Tribesigns Promo Code CB12", "Office Desks", "Dining Tables", "Bookcases", "Shoe Cabinets", "Console Tables", "Home Office Furniture", "Christmas Sale"].map(tag => (
              <span key={tag} className="bg-white px-4 py-2.5 rounded-full text-[12px] font-black text-[#056bfa] uppercase tracking-widest shadow-sm border border-white">{tag}</span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[40px] p-10 border-2 border-[#f0f0f0] shadow-sm">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">Today's Top Tribesigns Deals</h3>
          <div className="space-y-6">
            {TRIBESIGNS_COUPONS.slice(0, 5).map((coupon, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shadow-inner">T</div>
                <div className="flex-1 min-w-0">
                  <p className="text-black font-black text-[11px] uppercase tracking-widest leading-none group-hover:text-[#056bfa] transition-colors">{coupon.topLabel} {coupon.mainValue}</p>
                  <p className="text-gray-600 font-medium text-[12px] truncate leading-none mt-0.5 normal-case">{coupon.title}</p>
                </div>
                <button
                  onClick={() => handleCopy(coupon)}
                  aria-label={`Get Tribesigns deal: ${coupon.topLabel} ${coupon.mainValue}`}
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
