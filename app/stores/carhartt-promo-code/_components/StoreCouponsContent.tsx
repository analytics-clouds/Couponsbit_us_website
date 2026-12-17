"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight, Star, Tag, Percent, Users, BadgeCheck, ExternalLink,
  ShieldCheck, PiggyBank, RefreshCw, ChevronDown, CheckCircle, LayoutGrid,
  Shirt, Truck, Award, HardHat, Package,
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { Coupon, CARHARTT_COUPONS } from "./offers";

interface StoreItem { name: string; logo: string; dealText: string; href: string; }

const RELATED_STORES: StoreItem[] = [
  { name: "Vans",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/vans-logo.webp",     dealText: "Up to 50% OFF", href: "/stores/vans-promo-code" },
  { name: "Hollister", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/hollister-logo.webp",dealText: "Up to 30% OFF", href: "/stores/hollister-promo-code" },
  { name: "Puma",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/puma-logo.webp",     dealText: "Up to 40% OFF", href: "/stores/puma-promo-code" },
  { name: "Outln",     logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796055823/outln-logo.webp",    dealText: "Up to 50% OFF", href: "/stores/outln-promo-code" },
  { name: "One8",      logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/one8-logo.webp",     dealText: "Up to 40% OFF", href: "/stores/one8-promo-code" },
  { name: "Xteink",    logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796131249/xteink-logo.webp",   dealText: "Up to 30% OFF", href: "/stores/xteink-promo-code" },
];

const STORE_URL = "https://www.carhartt.com";
const BRAND = "#056bfa";

export default function CarharttCouponsContent() {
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
              <span className="text-black font-extrabold">Carhartt</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp" alt="Carhartt" width={112} height={112} className="w-full h-full object-contain p-2" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Carhartt Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1,2,3,4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(19.6k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Save more with the latest Carhartt promo code, featuring up to 15% off eligible workwear plus free shipping on orders over $125 in Dec 2026. You'll also find extra 15% off selected items and storewide savings on jackets, hoodies, boots, pants, and accessories. Looking for a Carhartt discount code? We regularly update and verify working offers, making it easy to grab dependable workwear and outdoor gear at lower prices before these limited-time deals end.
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
                    { icon: Users, val: "3M+", label: "Customers" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg bg-gradient-to-br from-[#8b4513] to-[#5c2d0e] flex items-center justify-center">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="flex flex-col items-center justify-center w-full h-full gap-4">
                    <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797415763/carhatt-logo.webp" alt="Carhartt Promo Code" width={180} height={90} className="object-contain max-h-[100px]" fetchPriority="high" />
                    <span className="text-white font-black text-lg tracking-widest uppercase">Shop Workwear</span>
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
                { icon: Star, title: "Top Deals", sub: "Best Carhartt workwear offers" },
                { icon: ShieldCheck, title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank, title: "Big Savings", sub: "Save up to 40% on workwear" },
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
                <div className="mb-10"><h2 className="text-2xl font-black text-black leading-tight">Carhartt Coupon Codes & Offers</h2></div>
                {CARHARTT_COUPONS.map((coupon) => (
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
                              View Details <ChevronDown size={16} className={`transition-transform duration-300 ${expandedCouponId === coupon.id ? "rotate-180" : ""}`} />
                            </button>
                            <div className={`overflow-hidden transition-all duration-300 ${expandedCouponId === coupon.id ? "max-h-[250px] opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
                              <ul className="space-y-2 text-gray-700 text-[13px] sm:text-sm leading-6">
                                {coupon.points.map((point, pi) => <li key={pi} className="flex items-start gap-2"><span className="text-[#056bfa]">•</span>{point}</li>)}
                              </ul>
                            </div>
                          </div>
                          <div className="w-full lg:w-[210px] flex items-center justify-center px-3 sm:px-5 py-3 sm:py-6">
                            <button onClick={() => handleCopy(coupon)} aria-label={`Get Carhartt deal: ${coupon.title}`} className="w-full lg:w-auto text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block" style={{ backgroundColor: BRAND }}>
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
                    <h3 className="text-black font-black text-lg mb-6">What Is Carhartt?</h3>
                    <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
                      Carhartt is an American workwear brand founded in 1889. Known for its rugged, purpose-built clothing designed to withstand tough working conditions, Carhartt produces jackets, work pants, bibs, shirts, and accessories built for tradespeople, farmers, and outdoor workers.
                    </p>
                    <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
                      Beyond the jobsite, Carhartt has become a popular streetwear and lifestyle brand. Its WIP (Work In Progress) line is widely recognised in fashion and music communities. The brand combines durability and functionality with a timeless, rugged aesthetic.
                    </p>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-[#056bfa] font-black text-sm flex items-center gap-1.5 hover:underline decoration-2">
                      Visit Store <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                    <h3 className="text-black font-black text-lg mb-2">Why Shop at Carhartt?</h3>
                    <p className="text-gray-500 font-medium text-xs mb-8">Why workers and outdoor enthusiasts choose Carhartt:</p>
                    <div className="space-y-8">
                      {[
                        { icon: HardHat,  title: "Built to Last",         sub: "Heavy-duty workwear designed for tough environments." },
                        { icon: Shirt,    title: "Wide Range",            sub: "Jackets, pants, bibs, shirts, and accessories." },
                        { icon: Truck,    title: "Free Shipping",         sub: "Free delivery on orders over $50." },
                        { icon: Award,    title: "Military Discount",     sub: "20% off for active military and first responders." },
                        { icon: Package,  title: "Clearance Deals",       sub: "Save up to 40% on past-season workwear." },
                      ].map((item) => (
                        <div key={item.title} className="flex gap-4 items-start text-left">
                          <div className="w-10 h-10 shrink-0 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa]"><item.icon className="w-5 h-5" /></div>
                          <div>
                            <p className="text-black font-black text-sm leading-tight mb-2">{item.title}</p>
                            <p className="text-gray-500 font-medium text-[11px] leading-relaxed">{item.sub}</p>
                          </div>
                        </div>
                      ))}
                    </div>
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
                  <p className="text-[#056bfa] font-black text-[12px] uppercase mb-4">{store.dealText}</p>
                  <span className="text-[#056bfa] font-black text-[12px] uppercase hover:underline decoration-2">Visit Store →</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/stores" className="inline-flex items-center gap-2 px-9 py-3.5 border-2 border-[#056bfa] text-[#056bfa] bg-white rounded-full font-black hover:bg-[#056bfa] hover:text-white transition-all duration-300 shadow-sm hover:shadow-xl">
              <LayoutGrid className="w-4 h-4" /> View More Stores
            </Link>
          </div>
        </section>

        <section className="py-24 bg-[#f5f5f5]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">
              <div className="prose max-w-none text-justify">
                <h2 className="text-3xl font-black text-black mb-10 leading-tight italic">Carhartt Promo Code, Workwear Deals & Apparel Discounts</h2>
                <div className="my-12 overflow-x-auto rounded-[24px] border-2 border-gray-100 bg-white shadow-sm">
                  <table className="w-full text-left border-collapse min-w-[850px]">
                    <thead>
                      <tr className="bg-[#056bfa]">
                        <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider rounded-tl-[20px]">Offer</th>
                        <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Savings</th>
                        <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Eligibility</th>
                        <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Key Conditions</th>
                        <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider rounded-tr-[20px]">Applicable On</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-600 font-bold text-[14px]">
                      {[
                        ["Sale Items", "Up to 25% OFF", "All users", "Selected items; auto-applied", "Workwear & Outerwear"],
                        ["Free Shipping", "Free", "All users", "Orders over $50; U.S. standard", "Any Order $50+"],
                        ["First Order", "$15 OFF", "New customers", "Email sign-up required", "First Purchase"],
                        ["Clearance", "Up to 40% OFF", "All users", "Final sale; no restocks", "Clearance Items"],
                        ["Military Discount", "20% OFF", "Military & First Responders", "Verify via ID.me or SheerID", "Full-Price Items"],
                        ["Work Pants", "From $29.99", "All users", "Selected styles", "Duck & Ripstop Pants"],
                        ["Outerwear", "Up to 30% OFF", "All users", "Selected jacket styles", "Jackets & Coats"],
                        ["Free Beanie", "Free Gift", "All users", "Orders over $100; while stocks last", "Any Order $100+"],
                        ["Loyalty Members", "10% Back", "Members", "Points redeemable on future orders", "All Qualifying Purchases"],
                        ["Accessories", "Up to 35% OFF", "All users", "Gloves, beanies, hats", "Selected Accessories"],
                      ].map(([offer, savings, elig, cond, on], i, arr) => (
                        <tr key={i} className={`hover:bg-gray-50/50 transition-colors ${i !== arr.length - 1 ? "border-b border-gray-200" : ""}`}>
                          <td className="p-5 text-black font-black align-middle max-w-[220px]">{offer}</td>
                          <td className="p-5 text-[#056bfa] font-black align-middle">{savings}</td>
                          <td className="p-5 text-gray-500 align-middle">{elig}</td>
                          <td className="p-5 text-gray-500 align-middle max-w-[200px]">{cond}</td>
                          <td className="p-5 text-gray-500 align-middle max-w-[240px]">{on}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className={cn("text-gray-500 font-bold leading-relaxed space-y-6 relative", !isReadMore && "max-h-[500px] overflow-hidden")}>
                  <p>
                    Carhartt has been making purpose-built workwear since 1889. Known for its duck canvas jackets, rugged work pants, and thermal-lined outerwear, Carhartt gear is built to hold up under demanding conditions. At CouponsBit, you can explore verified Carhartt Promo Codes and Discount Codes to save on your next workwear purchase.
                  </p>
                  <div className="space-y-8 bg-white p-10 rounded-[40px] border border-[#f0f0f0] shadow-sm my-12">
                    <h3 className="text-xl font-black text-[#056bfa] mb-8">How to Save at Carhartt?</h3>
                    <div className="space-y-6">
                      {[
                        "Sign up for the Carhartt newsletter to receive $15 off your first order.",
                        "Check the clearance section for up to 40% off past-season workwear.",
                        "Military members and first responders can verify via ID.me for 20% off.",
                        "Join the Carhartt loyalty programme to earn points and redeem discounts on future orders.",
                        "Visit CouponsBit to find the latest Carhartt Promo Codes before you check out.",
                      ].map((step, i) => (
                        <div key={i} className="flex gap-6 items-start">
                          <div className="w-10 h-10 shrink-0 text-white font-black rounded-2xl flex items-center justify-center shadow-lg italic" style={{ backgroundColor: BRAND }}>{i + 1}</div>
                          <p className="text-gray-700 font-bold leading-relaxed mt-2">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-xl font-black text-[#056bfa] mb-4">Work Harder, Spend Less with Carhartt</h3>
                    <p>Whether you're gearing up for a demanding job or looking for durable everyday wear, Carhartt delivers workwear that lasts. Use a Carhartt Discount Code from CouponsBit to save on your next purchase and get the rugged gear you need at a better price.</p>
                  </div>
                  {!isReadMore && <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#f5f5f5] to-transparent pointer-events-none" />}
                </div>
                <button onClick={() => setIsReadMore(!isReadMore)} className="mt-10 flex items-center gap-2 text-[#056bfa] font-black text-xs uppercase tracking-widest hover:underline">
                  {isReadMore ? "Read Less" : "Read More"} <ChevronDown className={cn("w-4 h-4 transition-transform", isReadMore && "rotate-180")} />
                </button>
                <div className="faq-section mt-20 space-y-4">
                  <h3 className="text-2xl font-black text-black mb-8">Frequently Asked Questions About Carhartt</h3>
                  {[
                    { q: "1. What is Carhartt?", a: "Carhartt is an American workwear brand founded in 1889. It is known for durable, purpose-built clothing including duck canvas jackets, work pants, bibs, and thermal outerwear designed for demanding work environments." },
                    { q: "2. Where can I find a Carhartt Promo Code?", a: "You can find verified Carhartt Promo Codes on CouponsBit. Our team regularly updates the available deals so you can save on workwear, outerwear, and accessories at carhartt.com." },
                    { q: "3. Does Carhartt offer a military discount?", a: "Yes, Carhartt offers a 20% discount to active military members, veterans, and first responders. Eligibility is verified through ID.me or SheerID on the Carhartt website." },
                    { q: "4. Does Carhartt offer free shipping?", a: "Yes, Carhartt offers free standard shipping on orders of $50 or more within the contiguous United States. No promotional code is required — the discount is applied automatically at checkout." },
                    { q: "5. What is the Carhartt loyalty programme?", a: "Carhartt offers a loyalty programme where members earn points on qualifying purchases. Points can be redeemed for discounts on future orders. Members also receive access to exclusive offers and early sale access." },
                    { q: "6. Is Carhartt good for everyday wear?", a: "Yes. While Carhartt was built for workwear, its sturdy construction and clean designs make it popular for everyday use. The Carhartt WIP (Work In Progress) line is particularly well-regarded in streetwear and fashion communities." },
                    { q: "7. What is Carhartt's return policy?", a: "Carhartt accepts returns on unworn, unwashed items within their standard return window. Check the Carhartt website for the most current return policy details, as conditions may vary for sale and clearance items." },
                    { q: "8. How often are Carhartt deals updated on CouponsBit?", a: "CouponsBit updates Carhartt deals and promo codes regularly. Check back frequently, especially before seasonal sales events, back-to-school periods, and winter workwear preparation." },
                  ].map((faq, i) => (
                    <div key={i} className="bg-white rounded-[32px] overflow-hidden border border-[#f0f0f0] shadow-sm transition-all duration-300">
                      <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-[#fcfcfc] transition-colors">
                        <span className="text-black font-black text-base">{faq.q}</span>
                        <div className={cn("bg-[#f0f0f0] p-2 rounded-xl transition-all", openFaq === i && "rotate-180")} style={openFaq === i ? { backgroundColor: BRAND } : {}}>
                          <ChevronDown className={cn("w-4 h-4 text-gray-500", openFaq === i && "text-white")} />
                        </div>
                      </button>
                      <div className={cn("overflow-hidden transition-all duration-300 px-8 bg-white", openFaq === i ? "max-h-60 pb-8 opacity-100" : "max-h-0 opacity-0 pb-0")}>
                        <p className="text-gray-500 font-bold text-sm leading-relaxed pt-2 border-t border-[#f0f0f0]">{faq.a}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-10">
                <div className="bg-red-50 rounded-[40px] p-10 border border-[#056bfa]/10">
                  <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">Popular Carhartt Searches</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {["Carhartt Jacket", "Carhartt Work Pants", "Carhartt Promo Code", "Carhartt Sale", "Carhartt Military Discount", "Carhartt Beanie", "Carhartt Clearance", "Carhartt WIP"].map(tag => (
                      <span key={tag} className="bg-white px-4 py-2.5 rounded-full text-[12px] font-black text-[#056bfa] uppercase tracking-widest shadow-sm border border-white">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-[40px] p-10 border-2 border-[#f0f0f0] shadow-sm">
                  <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">Today&apos;s Top Carhartt Deals</h3>
                  <div className="space-y-6">
                    {CARHARTT_COUPONS.slice(0, 5).map((coupon, i) => (
                      <div key={i} className="flex items-center gap-4 group cursor-pointer">
                        <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shadow-inner">C</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-black font-black text-[11px] uppercase tracking-widest leading-none group-hover:text-[#056bfa] transition-colors">{coupon.topLabel} {coupon.mainValue}</p>
                          <p className="text-gray-600 font-medium text-[12px] truncate leading-none mt-0.5 normal-case">{coupon.title}</p>
                        </div>
                        <button onClick={() => handleCopy(coupon)} aria-label={`Get Carhartt deal: ${coupon.topLabel} ${coupon.mainValue}`} className="bg-red-50 text-[#056bfa] px-3.5 py-2 rounded-xl text-[12px] font-black uppercase tracking-widest hover:bg-[#056bfa] hover:text-white transition-all active:scale-90">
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
