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
  ChevronDown,
  Laptop,
  CheckCircle,
  X,
  Plane,
  Tv,
  Code, LayoutGrid,
  BookOpen,
  Zap,
  Shirt
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, OUTLN_COUPONS } from "./offers";

const AFFILIATE_URL = "https://www.awin1.com/cread.php?awinmid=36144&awinaffid=3180917";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Fytoo", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782114026/fytoo-logo_pp9aoo.webp", dealText: "Frames From $1", href: "/stores/fytoo-discount-code" },
  { name: "Nuagewear", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782373659/nuage-coupon-code_ggmnbf.jpg", dealText: "Up to 39% OFF", href: "/stores/nuage-discount-code" },
  { name: "Wiskii", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784699426/wishki-logo_qveoyb.webp", dealText: "Up To 60% OFF", href: "/stores/wiskii-discount-code" },
  { name: "Bamboocool", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787205194/bamboocool-logo_pzkzgu.webp", dealText: "Up To 25% OFF", href: "/stores/bamboocool-discount-code" },
  { name: "Aporro", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1786949027/apporro-logo_og5y93.webp", dealText: "Save Up To 45% OFF", href: "/stores/aporro-discount-code" },
  { name: "Outfitr", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782451456/outfitr-coupon-code_zbvad3.jpg", dealText: "Up to 62% OFF", href: "/stores/outfitr-discount-code" },
];

export default function OutlnCouponsContent() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [toastCode, setToastCode] = useState("");
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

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
        {/* Section 1: Breadcrumb */}
        <div className="bg-white border-b border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl py-3.5">
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link href="/" className="text-[#056bfa] hover:underline">Home</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <Link href="/stores" className="text-[#056bfa] hover:underline">Stores</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <span className="text-black font-extrabold">Outln</span>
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
                  <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#f0f0f0] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <Image src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796889554/outln-logo.webp" alt="Outln" width={112} height={112} sizes="112px" className="w-full h-full object-contain" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Outln Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(18.2k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Make Christmas gifting sweeter with an OutIn Promo Code and save up to 29% on selected coffee gift sets and 20% on portable coffee machines. Holiday favourites include the Grind & Brew Gift Set for $297.49 and the Mino Traveler Gift Set for $224.99. You can also find seasonal discounts on accessories, plus special savings for students, military members, and healthcare professionals. These verified Christmas offers are available in Dec 2026. Check the latest OutIn Discount Code deals before completing your holiday shopping.
                    </p>
                    <a
                      href={AFFILIATE_URL}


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
                    { icon: Tag, val: "8", label: "Coupons" },
                    { icon: Percent, val: "1.2k", label: "Deals" },
                    { icon: Users, val: "5M+", label: "Shoppers" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg group bg-gradient-to-br from-[#056bfa]/10 to-[#056bfa]/5 flex items-center justify-center">
                  {[0, 1, 2].map((slide) => (
                    <div key={slide} className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center" style={{ opacity: activeSlide === slide ? 1 : 0 }}>
                      <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="flex flex-col items-center justify-center w-full h-full gap-6">
                        <div className="w-40 h-40 bg-white rounded-3xl shadow-lg flex items-center justify-center overflow-hidden border-2 border-[#f0f0f0]">
                          <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796889554/outln-logo.webp" alt="Outln" className="w-full h-full object-contain" />
                        </div>
                        <span className="text-[#056bfa] font-black text-lg">
                          {slide === 0 ? "Up To 30% OFF Sitewide" : slide === 1 ? "Free Shipping on Orders" : "Seasonal Fashion Deals"}
                        </span>
                      </a>
                    </div>
                  ))}

                  <button onClick={() => setActiveSlide((prev) => (prev - 1 + 3) % 3)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/10 hover:bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-[#056bfa] rotate-180" />
                  </button>
                  <button onClick={() => setActiveSlide((prev) => (prev + 1) % 3)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/10 hover:bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-[#056bfa]" />
                  </button>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {[0, 1, 2].map(i => (
                      <button key={i} onClick={() => setActiveSlide(i)} className={cn("w-1.5 h-1.5 rounded-full transition-all", activeSlide === i ? "bg-[#056bfa] w-4" : "bg-[#056bfa]/30")} />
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
                  <h2 className="text-2xl font-black text-black leading-tight">Outln Promo Codes &amp; Offers</h2>
                </div>

                {OUTLN_COUPONS.map((coupon) => (
                  <div key={coupon.id} id={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#006d9b] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
                          <div className="absolute -right-3 top-8 sm:top-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="absolute -right-3 bottom-8 sm:bottom-10 w-6 h-6 bg-[#f8f8f8] rounded-full"></div>
                          <div className="text-center px-1">
                            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[8px] sm:text-[9px] font-semibold leading-3">{coupon.topLabel}</p>
                            <div className={`${coupon.valueFontClass} font-extrabold leading-none mt-2`}>{coupon.mainValue}</div>
                            {coupon.offText && <p className="text-[11px] sm:text-sm font-bold mt-2 uppercase">{coupon.offText}</p>}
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
                            <a
                              href={AFFILIATE_URL}
                              target="_blank"
                              rel="nofollow noopener noreferrer"
                              aria-label={`Get Outln deal: ${coupon.title}`}
                              className="w-full lg:w-auto bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block"
                            >
                              Get Deal
                            </a>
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
    Explore OutIn's Coffee Machines and Gear
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    OutIn's product range covers more than portable espresso makers. You can find coffee equipment, brewing essentials, and accessories designed to complement your setup.
  </p>

  <div className="space-y-4 text-xs font-semibold text-[#2C2C40]">
    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        1. Portable Espresso Machines
      </p>
      <p className="leading-relaxed mb-2">
        OutIn's portable espresso machines are designed for coffee lovers who want more flexibility in where they prepare their espresso. Explore models such as the OutIn Nano, Nano 2, and Mino to find an option that suits your coffee routine.
      </p>
      <p className="leading-relaxed">
        Whether you want a compact coffee companion for travel or a convenient brewing option for everyday use, the espresso machine collection is a good place to start.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        2. Coffee Grinders and Scales
      </p>
      <p className="leading-relaxed mb-2">
        For those who enjoy working with coffee beans and refining their brewing routine, OutIn also offers coffee equipment such as the Fino Portable Electric Coffee Grinder and Claro Coffee Scale.
      </p>
      <p className="leading-relaxed">
        These products can complement your espresso setup and make it easier to prepare coffee according to your preferences.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        3. Milk Frothers
      </p>
      <p className="leading-relaxed mb-2">
        Want to make more than a regular espresso? OutIn's milk frothers, including the LattoGo and LattoGo S, add another option to your home or travel coffee setup.
      </p>
      <p className="leading-relaxed">
        Explore the available models if you enjoy preparing milk-based coffee drinks and experimenting with different textures.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        4. Coffee Accessories
      </p>
      <p className="leading-relaxed mb-2">
        The right accessories can make your coffee setup more convenient. OutIn offers a range of products, including:
      </p>
      <ul className="space-y-2 text-[#4A4A6A] list-disc list-inside mb-2">
        <li className="leading-relaxed">
          <span className="text-[#2C2C40]">Coffee stands and portable stands</span>
        </li>
        <li className="leading-relaxed">
          <span className="text-[#2C2C40]">Filter baskets and brewing kits</span>
        </li>
        <li className="leading-relaxed">
          <span className="text-[#2C2C40]">Protective cases and gear pouches</span>
        </li>
        <li className="leading-relaxed">
          <span className="text-[#2C2C40]">Travel tumblers and espresso cups</span>
        </li>
        <li className="leading-relaxed">
          <span className="text-[#2C2C40]">Coffee mats, spoons, and other brewing essentials</span>
        </li>
      </ul>
      <p className="leading-relaxed">
        You can explore individual accessories or look for compatible products to complement your espresso machine.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        5. OutIn Gift Sets
      </p>
      <p className="leading-relaxed mb-2">
        Shopping for a coffee enthusiast? OutIn's gift sets bring together selected coffee machines and accessories in convenient bundles. Options include Nano and Mino gift sets, Traveler Espresso Gift Sets, and Grind & Brew Gift Sets.
      </p>
      <p className="leading-relaxed">
        These collections are worth exploring when shopping for birthdays, holidays, or gifts for someone who enjoys making coffee at home or on the go.
      </p>
    </div>
  </div>
</div>

                {/* Categories Card */}
                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                  <h3 className="text-black font-black text-lg mb-6">Top Categories</h3>
                  <div className="space-y-1">
                    {[
                      { icon: Shirt, name: "Fashion",             count: "620+", color: "text-pink-500",   href: "/categories/fashion" },
                      { icon: Laptop, name: "Electronics",        count: "850+", color: "text-blue-500",   href: "/categories/electronics" },
                      { icon: Plane,  name: "Travel",             count: "420+", color: "text-teal-500",   href: "/categories/travel" },
                      { icon: Tv,     name: "Entertainment",      count: "210+", color: "text-purple-500", href: "/categories/entertainment" },
                      { icon: Code,   name: "Software & Digital", count: "300+", color: "text-violet-500", href: "/categories/software" },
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
    How to Find and Use an OutIn Promo Code
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Getting a discount on your OutIn order is simple. Follow these steps before completing your purchase:
  </p>

  <ol className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-decimal list-inside mb-4">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Visit the OutIn store and browse its coffee machines, accessories, and gift sets.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Select the products you want to purchase.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Check CouponsBit for the latest available OutIn promo code or discount offer.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Copy an eligible promo code, if one is available.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Enter the code in the designated promo code field at checkout.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Review your order summary to confirm the discount has been applied before completing payment.
      </span>
    </li>
  </ol>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Some OutIn promotions may be applied automatically, while others may require a promo code. Always check the offer conditions, eligible products, and final order total.
  </p>
</div>

              </div>
            </div>
          </div>
        </section>

        {/* Section 5: More Stores You'll Love */}
        <section className="py-20 bg-white border-t border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-2xl font-black text-black mb-10">More Stores You&apos;ll Love</h2>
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

        {/* Section 6: SEO Text Section */}
        <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Main Content Column */}
      <div className="prose max-w-none">
        
        {/* Main Title - Top Heading in H2 */}
        <h2 className="text-3xl font-black text-black mb-10 leading-tight italic">
          OutIn Promo Code: Save on Portable Espresso Machines &amp; Coffee Gear
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Love good coffee but don&apos;t want to be tied to a coffee shop or kitchen counter? OutIn makes it easier to enjoy espresso and coffee on the go with portable espresso machines and thoughtfully designed coffee gear. Whether you&apos;re heading to work, traveling, camping, or simply enjoying your daily coffee routine, OutIn offers products designed to bring convenient brewing into different parts of your day.
          </p>

          <p>
            At CouponsBit, you can explore the latest OutIn promo codes, coupon offers, and discounts before shopping. From portable espresso machines and coffee grinders to milk frothers, brewing accessories, and gift sets, check this page for current ways to save on your next coffee upgrade.
          </p>

          <div className="overflow-x-auto my-8">
  <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
    <thead>
      <tr className="bg-[#056bfa] text-white text-sm uppercase tracking-wider">
        <th className="p-4 font-bold">OutIn Offer / Product</th>
        <th className="p-4 font-bold">Discount</th>
        <th className="p-4 font-bold">Sale Price</th>
        <th className="p-4 font-bold">Details &amp; Eligibility</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
      <tr className="hover:bg-blue-50/30 transition-colors">
        <td className="p-4 font-semibold text-gray-900">Coffee Machines</td>
        <td className="p-4">
          <span className="inline-block bg-blue-50 text-[#056bfa] font-semibold px-2.5 py-1 rounded-full text-xs">
            20% Off
          </span>
        </td>
        <td className="p-4 text-gray-500">Varies by model</td>
        <td className="p-4">Selected portable espresso makers (Christmas Sale)</td>
      </tr>
      <tr className="bg-gray-50/50 hover:bg-blue-50/30 transition-colors">
        <td className="p-4 font-semibold text-gray-900">Mino Traveler Gift Set</td>
        <td className="p-4">
          <span className="inline-block bg-green-50 text-green-700 font-semibold px-2.5 py-1 rounded-full text-xs">
            29% Off
          </span>
        </td>
        <td className="p-4 font-bold text-gray-900">$224.99</td>
        <td className="p-4">Max savings among holiday travel bundles</td>
      </tr>
      <tr className="hover:bg-blue-50/30 transition-colors">
        <td className="p-4 font-semibold text-gray-900">Grind &amp; Brew Gift Set</td>
        <td className="p-4">
          <span className="inline-block bg-green-50 text-green-700 font-semibold px-2.5 py-1 rounded-full text-xs">
            26% Off
          </span>
        </td>
        <td className="p-4 font-bold text-gray-900">$297.49</td>
        <td className="p-4">Complete holiday bundle for coffee lovers</td>
      </tr>
      <tr className="bg-gray-50/50 hover:bg-blue-50/30 transition-colors">
        <td className="p-4 font-semibold text-gray-900">Nano 2 Festive Gift Set</td>
        <td className="p-4">
          <span className="inline-block bg-blue-50 text-[#056bfa] font-semibold px-2.5 py-1 rounded-full text-xs">
            21% Off
          </span>
        </td>
        <td className="p-4 font-bold text-gray-900">$212.49</td>
        <td className="p-4">Holiday-themed edition for on-the-go brewing</td>
      </tr>
      <tr className="hover:bg-blue-50/30 transition-colors">
        <td className="p-4 font-semibold text-gray-900">Mino Festive Gift Set</td>
        <td className="p-4">
          <span className="inline-block bg-blue-50 text-[#056bfa] font-semibold px-2.5 py-1 rounded-full text-xs">
            21% Off
          </span>
        </td>
        <td className="p-4 font-bold text-gray-900">$237.99</td>
        <td className="p-4">Special Christmas gift bundle</td>
      </tr>
      <tr className="bg-gray-50/50 hover:bg-blue-50/30 transition-colors">
        <td className="p-4 font-semibold text-gray-900">Accessories</td>
        <td className="p-4">
          <span className="inline-block bg-blue-50 text-[#056bfa] font-semibold px-2.5 py-1 rounded-full text-xs">
            Up to 20% Off
          </span>
        </td>
        <td className="p-4 font-bold text-gray-900">From $35.99</td>
        <td className="p-4">Mino Basket Plus ($35.99) &amp; LattoGo S ($47.99) at 20% off; others 15% off</td>
      </tr>
      <tr className="hover:bg-blue-50/30 transition-colors">
        <td className="p-4 font-semibold text-gray-900">Military Discount</td>
        <td className="p-4">
          <span className="inline-block bg-blue-50 text-[#056bfa] font-semibold px-2.5 py-1 rounded-full text-xs">
            20% Off
          </span>
        </td>
        <td className="p-4 text-gray-500">Sitewide / Eligible</td>
        <td className="p-4">Active-duty, veterans, reservists &amp; immediate family</td>
      </tr>
      <tr className="bg-gray-50/50 hover:bg-blue-50/30 transition-colors">
        <td className="p-4 font-semibold text-gray-900">Medical Discount</td>
        <td className="p-4">
          <span className="inline-block bg-blue-50 text-[#056bfa] font-semibold px-2.5 py-1 rounded-full text-xs">
            20% Off
          </span>
        </td>
        <td className="p-4 text-gray-500">Eligible items</td>
        <td className="p-4">Verified healthcare &amp; medical professionals</td>
      </tr>
      <tr className="hover:bg-blue-50/30 transition-colors">
        <td className="p-4 font-semibold text-gray-900">Student Discount</td>
        <td className="p-4">
          <span className="inline-block bg-gray-100 text-gray-700 font-semibold px-2.5 py-1 rounded-full text-xs">
            15% Off
          </span>
        </td>
        <td className="p-4 text-gray-500">Eligible items</td>
        <td className="p-4">Requires student email &amp; country verification</td>
      </tr>
    </tbody>
  </table>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Latest OutIn Promo Codes and Offers
              </h3>

              <p>
                Looking for an OutIn discount? This section features the latest sale promotions and available savings. Offers may change throughout the year, so check back for updated discounts before placing an order.
              </p>

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Current Featured Sale: The Last Big Coffee Sale of 2026
              </h3>

              <p>
                OutIn&apos;s final major coffee sale of 2026 is a chance to save on coffee equipment, accessories, and gift sets.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">OutIn Sale Offer</th>
                      <th className="p-4 font-bold">Discount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Coffee Machines</td>
                      <td className="p-4">20% off</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Accessories</td>
                      <td className="p-4">15% off</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Exclusive Gift Sets</td>
                      <td className="p-4">Up to 15% off</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Sale availability, eligible products, and promotional terms may vary. Check the current offer details before checkout.
              </p>

              <p>
                For future updates: Replace the campaign name, discount percentages, eligible product categories, and validity dates in this section whenever OutIn launches a new promotion. The remaining store content can stay unchanged.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Why Check OutIn Deals on CouponsBit?
              </h3>

              <p>
                Finding the right coffee equipment is one part of shopping; getting it at a better price makes the purchase even more worthwhile. CouponsBit helps US shoppers discover current OutIn promo codes, coupon offers, and seasonal discounts without having to search across multiple deal pages.
              </p>

              <p>
                Before buying an espresso machine, upgrading your coffee accessories, or choosing a gift set, check CouponsBit for the latest offers. We keep the store page focused on useful savings information so you can quickly identify relevant promotions and review their conditions.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            OutIn Promo Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                1. Does OutIn offer promo codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                OutIn may offer promotional discounts, seasonal sales, and special product deals throughout the year. Check CouponsBit for currently available promo codes and offers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                2. What is the current OutIn sale?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The featured promotion on this page is OutIn&apos;s Last Big Coffee Sale of 2026, offering 20% off coffee machines, 15% off accessories, and up to 15% off exclusive gift sets. Sale details may change, so check the latest listing before ordering.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                3. Can I get a discount on OutIn espresso machines?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                OutIn periodically features discounts on its portable espresso machines. Check the current sale section on CouponsBit to see which models and offers are available.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                4. Does OutIn sell products other than espresso machines?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Its product range also includes coffee grinders, coffee scales, milk frothers, brewing accessories, drinkware, protective cases, and gift sets.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                5. Does OutIn offer gift sets?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. OutIn offers different coffee gift sets featuring selected machines and accessories. The available collections and discounts may vary by season.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                6. How do I apply an OutIn promo code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Choose your products, proceed to checkout, and enter your eligible promo code in the designated field. Confirm that the discount appears in your order summary before completing your purchase.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                7. Where can I find the latest OutIn coupon offers?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can visit CouponsBit to check the latest OutIn promo codes, seasonal sales, and available discounts. Review the offer details to confirm eligibility before checkout.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Shop OutIn and Save on Your Coffee Essentials
          </h3>

          <p>
            Whether you&apos;re looking for a portable espresso machine, a coffee grinder, useful brewing accessories, or a gift set for a coffee lover, OutIn offers plenty to explore. Before checking out, visit CouponsBit to find the latest OutIn promo codes, discount offers, and seasonal deals.
          </p>

          <p>
            Make your next coffee upgrade more rewarding by checking the available savings before you buy.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular OutIn Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["OutIn Coupons", "Portable Espresso", "Coffee Machines Sale", "Coffee Grinders", "Milk Frothers", "Coffee Gift Sets", "CouponsBit Home"].map(tag => (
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
