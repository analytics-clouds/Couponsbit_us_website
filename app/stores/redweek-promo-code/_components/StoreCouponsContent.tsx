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
  MapPin,
  Home,
  Search,
  Shield,
  Globe,
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { Coupon, REDWEEK_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Expedia",  logo: "https://res.cloudinary.com/couponsbit/image/upload/v1783502778/Expedia-coupon-code_k8dosy.jpg",   dealText: "Up To 40% OFF", href: "/stores/expedia-discount-code" },
  { name: "Viator",   logo: "https://res.cloudinary.com/couponsbit/image/upload/v1788951742/viator-logo_tvu8qa.webp",          dealText: "Up To 15% OFF", href: "/stores/viator-discount-code" },
  { name: "Klook",    logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002063/klook-logo_alzz2a.webp", dealText: "Up To 50% OFF", href: "/stores/klook-discount-code" },
  { name: "Travala",  logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796035134/travala-logo.webp",                  dealText: "Up To 40% OFF", href: "/stores/travala-promo-code" },
  { name: "Airalo",   logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784895740/airalo-logo_fc6u6p.webp",          dealText: "USA eSIM From $4.50", href: "/stores/airalo-discount-code" },
  { name: "Booking",  logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787639269/booking-logo_dtnn30.webp",         dealText: "Up To 40% OFF", href: "/stores/booking-promo-code" },
];

const STORE_URL = "https://redweekcom.sjv.io/c/4303217/3323608/43738?subId1=1015";
const BRAND = "#c0392b";

export default function RedWeekCouponsContent() {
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
    <div className="min-h-screen bg-white font-sans selection:bg-[#c0392b] selection:text-white">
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
              <Link href="/" className="text-[#c0392b] hover:underline">Home</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <Link href="/stores" className="text-[#c0392b] hover:underline">Stores</Link>
              <ChevronRight className="w-4 h-4 text-gray-600" />
              <span className="text-black font-extrabold">RedWeek</span>
            </nav>
          </div>
        </div>

        {/* Store Header */}
        <section className="bg-white py-4 md:py-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              {/* Left: Store Info */}
              <div className="lg:w-[45%]">
                <div className="flex flex-col sm:flex-row items-start gap-6 mb-0 md:mb-8">
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer">
                    <div className="w-28 h-28 shrink-0 border-2 border-[#f0f0f0] rounded-2xl shadow-md flex items-center justify-center bg-white overflow-hidden">
                      <Image src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797330318/redweek-logo.webp" alt="RedWeek" width={112} height={112} sizes="112px" className="w-full h-full object-contain p-2" fetchPriority="high" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">RedWeek Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(18.2k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-relaxed max-w-[400px] text-justify">
                      Looking for the latest RedWeek promo code? Save up to 50% on timeshare rentals with verified RedWeek discount codes and deals for Dec 2026. RedWeek is the world's largest timeshare marketplace, connecting vacation renters with verified owners at thousands of resorts worldwide. Whether you're browsing owner listings or booking through RedWeek's Full-Service option, CouponsBit helps you find the best available RedWeek offers before you book.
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
                    { icon: Tag,       val: "8",     label: "Coupons" },
                    { icon: Percent,   val: "8",     label: "Deals" },
                    { icon: Users,     val: "2M+",   label: "Users" },
                    { icon: BadgeCheck,val: "100%",  label: "Verified" },
                  ].map((stat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <stat.icon className="w-4.5 h-4.5 text-[#c0392b]" />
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg">
                  <div className="w-full h-full bg-gradient-to-br from-[#c0392b] to-[#922b21] flex items-center justify-center">
                    <Image
                      src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797330318/redweek-logo.webp"
                      alt="RedWeek Promo Code"
                      width={280}
                      height={120}
                      className="object-contain max-h-[120px] brightness-0 invert"
                      fetchPriority="high"
                    />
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
                { icon: Star,       title: "Top Deals",        sub: "Best timeshare rental offers" },
                { icon: ShieldCheck,title: "Verified Coupons", sub: "100% working & tested codes" },
                { icon: PiggyBank,  title: "Big Savings",      sub: "Save vs. standard hotel rates" },
                { icon: RefreshCw,  title: "Updated Daily",    sub: "New offers every single day" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 justify-center md:border-r last:border-0 border-[#e0e0e0] px-4">
                  <item.icon className="w-6 h-6 text-[#c0392b] shrink-0" />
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

              {/* Coupons */}
              <div className="top-offers lg:w-[65%]">
                <div className="mb-10">
                  <h2 className="text-2xl font-black text-black leading-tight">RedWeek Coupon Codes & Offers</h2>
                </div>

                {REDWEEK_COUPONS.map((coupon) => (
                  <div key={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#c0392b] to-[#922b21] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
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
                                  <li key={pi} className="flex items-start gap-2"><span className="text-[#c0392b]">•</span>{point}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="w-full lg:w-[210px] flex items-center justify-center px-3 sm:px-5 py-3 sm:py-6">
                            <button
                              onClick={() => handleCopy(coupon)}
                              aria-label={`Get RedWeek deal: ${coupon.title}`}
                              className="w-full lg:w-auto text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block"
                              style={{ backgroundColor: BRAND }}
                            >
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
                  <a href="https://www.google.com/preferences/source?q=couponsbit.us" target="_blank" rel="nofollow noopener noreferrer" className="inline-block transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#c0392b] rounded-lg">
                    <Image src="https://res.cloudinary.com/couponsbit/image/upload/v1788251342/google_preferred_source_badge_light_en_j9wixw.png" alt="Add as a preferred source on Google" width={280} height={70} className="w-full max-w-[260px] h-auto object-contain" priority />
                  </a>
                </div>

                {/* About */}
                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                  <h3 className="text-black font-black text-lg mb-6">About RedWeek</h3>
                  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
                    Founded in 2002, RedWeek.com is the world's largest online timeshare rental and resale marketplace. The platform connects millions of travelers with verified timeshare owners, offering access to resort accommodations at prices that are often significantly lower than standard hotel rates.
                  </p>
                  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
                    RedWeek features listings from over 2,000 resorts across the United States and international destinations including Mexico, the Caribbean, Europe, and beyond. Travelers can browse by resort, destination, check-in date, and unit size to find the right rental for their trip.
                  </p>
                  <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
                    In addition to peer-to-peer rentals, RedWeek offers a Full-Service rental option where the company manages the booking, payment, and rental agreement on your behalf, providing an added layer of security and convenience.
                  </p>
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-[#c0392b] font-black text-sm flex items-center gap-1.5 hover:underline decoration-2">
                    Visit Store <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* What You Can Do */}
                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                  <h3 className="text-black font-black text-lg mb-2">What Can You Do on RedWeek?</h3>
                  <p className="text-gray-500 font-medium text-xs mb-8">RedWeek is your complete timeshare marketplace for renting, buying, and selling.</p>
                  <div className="space-y-8">
                    {[
                      { icon: Search,  title: "Search Timeshare Rentals",  sub: "Browse thousands of verified timeshare rental listings across 2,000+ resorts worldwide." },
                      { icon: Home,    title: "Rent from Verified Owners", sub: "Connect directly with timeshare owners or book through RedWeek's Full-Service rental option." },
                      { icon: MapPin,  title: "Explore Global Destinations",sub: "Find resorts in Orlando, Hawaii, Mexico, the Caribbean, Europe, and many more destinations." },
                      { icon: Globe,   title: "List Your Timeshare",       sub: "Owners can post rental or resale listings to reach millions of travelers on the platform." },
                      { icon: Shield,  title: "Buyer Protection Available",sub: "Full-Service rentals include transaction management and dispute support from RedWeek." },
                    ].map((item) => (
                      <div key={item.title} className="flex gap-4 items-start text-left">
                        <div className="w-10 h-10 shrink-0 bg-red-50 rounded-2xl flex items-center justify-center text-[#c0392b]">
                          <item.icon className="w-5 h-5" />
                        </div>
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
        </section>

        {/* More Stores */}
        <section className="py-20 bg-white border-t border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-2xl font-black text-black mb-10">More Stores You'll Love</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
              {RELATED_STORES.map((store, i) => (
                <Link
                  key={i}
                  href={store.href}
                  className="bg-white border border-[#f0f0f0] rounded-3xl p-6 text-center shadow-sm hover:border-[#c0392b] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="h-14 flex items-center justify-center mx-auto">
                    <img src={store.logo} alt={store.name} width={120} height={48} className="max-h-12 max-w-[120px] w-auto object-contain group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                  </div>
                  <h3 className="text-black font-black text-sm mt-5 mb-1">{store.name}</h3>
                  <p className="text-[#c0392b] font-black text-[12px] uppercase mb-4">{store.dealText}</p>
                  <span className="text-[#c0392b] font-black text-[12px] uppercase hover:underline decoration-2">Visit Store →</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/stores" className="inline-flex items-center gap-2 px-9 py-3.5 border-2 border-[#c0392b] text-[#c0392b] bg-white rounded-full font-black hover:bg-[#c0392b] hover:text-white transition-all duration-300 shadow-sm hover:shadow-xl">
              <LayoutGrid className="w-4 h-4" />
              View More Stores
            </Link>
          </div>
        </section>

        {/* SEO Text + FAQ */}
        <section className="py-24 bg-[#f5f5f5]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

              {/* Left */}
              <div className="prose max-w-none text-justify">
                <h2 className="text-3xl font-black text-black mb-10 leading-tight italic">
                  RedWeek Discount Code, Voucher & Promo Code Offers
                </h2>

                <div className="my-12 overflow-x-auto rounded-[24px] border-2 border-gray-100 bg-white shadow-sm">
                  <table className="w-full text-left border-collapse min-w-[850px]">
                    <thead>
                      <tr className="bg-[#c0392b]">
                        <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider rounded-l-xl">Offer</th>
                        <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Savings</th>
                        <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Eligibility</th>
                        <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Key Conditions</th>
                        <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider rounded-r-xl">Applicable On</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-600 font-bold text-[14px]">
                      {[
                        ["Save vs. Hotel Rates", "Up to 50% OFF", "All users", "Varies by resort & dates", "Timeshare Rentals"],
                        ["Full-Service Rental", "Managed Booking", "All users", "Service fee applies", "Select Listings"],
                        ["2,000+ Resort Access", "No code needed", "Members", "Annual membership required", "All Resorts"],
                        ["Member Exclusive Rates", "Member Pricing", "Members only", "Sign up required", "All Listings"],
                        ["Last-Minute Deals", "Varies", "All users", "Subject to availability", "Upcoming Dates"],
                        ["No Hidden Fees", "Transparent Pricing", "All users", "Review listing terms", "Eligible Bookings"],
                        ["Verified Owner Listings", "Buyer Protection", "All users", "Full-Service option available", "Peer-to-Peer Rentals"],
                        ["Select Vacation Rentals", "Up to 70% OFF", "All users", "High-demand resorts", "Select Listings"],
                      ].map(([offer, savings, elig, cond, on], i) => (
                        <tr key={i} className={`border-b border-gray-200 hover:bg-gray-50/50 transition-colors ${i === 7 ? "" : ""}`}>
                          <td className="p-5 text-black font-black align-middle max-w-[220px]">{offer}</td>
                          <td className="p-5 text-[#c0392b] font-black align-middle">{savings}</td>
                          <td className="p-5 text-gray-500 align-middle">{elig}</td>
                          <td className="p-5 text-gray-500 align-middle max-w-[200px]">{cond}</td>
                          <td className="p-5 text-gray-500 align-middle max-w-[240px]">{on}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className={cn("text-gray-500 font-bold leading-relaxed space-y-6 relative", !isReadMore && "max-h-[500px] overflow-hidden")}>
                  <h3 className="text-xl font-black text-[#c0392b]">Save More on Timeshare Rentals with a RedWeek Promo Code</h3>
                  <p>
                    If you're planning a vacation and want to save money on accommodation, RedWeek is one of the most effective platforms to explore. By connecting travelers directly with timeshare owners, RedWeek makes it possible to stay at premium resort properties for a fraction of what standard hotel bookings would cost.
                  </p>
                  <p>
                    Before completing your booking, check CouponsBit for the latest RedWeek promo code, RedWeek discount code, RedWeek voucher, and RedWeek coupon code offers. Applying a verified deal at the right time can help you get more value from your vacation budget.
                  </p>

                  <div className="space-y-4">
                    <h3 className="text-xl font-black text-[#c0392b] mb-4">Why Use RedWeek for Vacation Rentals?</h3>
                    <p><strong>Significant Savings vs. Hotels:</strong> Timeshare rentals on RedWeek are often priced 30% to 70% below comparable hotel accommodations, giving travelers access to larger spaces at lower rates.</p>
                    <p><strong>Verified Owner Listings:</strong> All listings are posted by verified timeshare owners, reducing the risk of fraudulent offers compared to general classified platforms.</p>
                    <p><strong>Full-Service Rental Option:</strong> RedWeek offers a managed booking service where they handle the transaction, agreement, and payment on your behalf for added peace of mind.</p>
                    <p><strong>Access to 2,000+ Resorts:</strong> Listings span thousands of resort properties across the United States, Mexico, the Caribbean, Europe, and other popular destinations worldwide.</p>
                    <p><strong>Flexible Search Options:</strong> Filter by destination, resort name, unit size, check-in date, and price to find the best available timeshare rental for your trip.</p>
                    <p><strong>Resort-Quality Amenities:</strong> Timeshare units typically include full kitchens, multiple bedrooms, and resort facilities — ideal for families, couples, and extended stays.</p>
                  </div>

                  <div className="space-y-8 bg-white p-10 rounded-[40px] border border-[#f0f0f0] shadow-sm my-12">
                    <h3 className="text-xl font-black text-[#c0392b] mb-8">How to Use a RedWeek Promo Code</h3>
                    <p className="text-gray-700 font-bold">Saving on your next vacation rental only takes a few steps.</p>
                    <div className="space-y-6">
                      {[
                        "Step 1: Visit CouponsBit and browse the latest RedWeek promo code, voucher, discount code, and coupon code offers.",
                        "Step 2: Select the deal that matches your planned travel dates and destination.",
                        "Step 3: Copy the available promotional code if one is provided.",
                        "Step 4: Visit RedWeek and search for timeshare rentals at your chosen destination.",
                        "Step 5: Apply any available discount code during the booking or checkout process.",
                        "Step 6: Complete your booking and enjoy your resort stay at a reduced rate.",
                      ].map((step, i) => (
                        <div key={i} className="flex gap-6 items-start">
                          <div className="w-10 h-10 shrink-0 text-white font-black rounded-2xl flex items-center justify-center shadow-lg italic" style={{ backgroundColor: BRAND }}>{i + 1}</div>
                          <p className="text-gray-700 font-bold leading-relaxed mt-2">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-black text-[#c0392b] mb-4">Smart Ways to Save More on RedWeek</h3>
                    <p><strong>Check CouponsBit First:</strong> Always review the latest RedWeek discount codes, vouchers, promo codes, and coupon offers on CouponsBit before confirming your booking.</p>
                    <p><strong>Book Early for Popular Resorts:</strong> High-demand resort locations at popular destinations fill up quickly. Early bookings often carry more competitive rates.</p>
                    <p><strong>Look for Last-Minute Listings:</strong> Owners occasionally reduce their rental rates for upcoming availability. If your travel dates are flexible, last-minute deals can offer excellent value.</p>
                    <p><strong>Choose Full-Service for Added Protection:</strong> If you prefer a managed experience, opt for Full-Service rentals where RedWeek handles all aspects of the transaction.</p>
                    <p><strong>Compare Multiple Listings:</strong> The same resort may have multiple owner listings at different price points. Reviewing several options helps you find the best available rate.</p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-black text-[#c0392b] mb-4">Who Should Use RedWeek?</h3>
                    <p>RedWeek is an excellent choice for:</p>
                    <ul className="list-disc pl-6 space-y-1 text-gray-500 font-bold">
                      <li>Families looking for spacious resort accommodations at lower costs</li>
                      <li>Couples seeking premium vacation stays without hotel prices</li>
                      <li>Travelers interested in extended stays at resort properties</li>
                      <li>Timeshare owners wanting to rent out their unused weeks</li>
                      <li>Anyone looking to explore vacation destinations at reduced rates</li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-black text-[#c0392b] mb-4">Why Use CouponsBit for RedWeek Deals?</h3>
                    <p>CouponsBit regularly updates verified RedWeek promo codes, vouchers, discount codes, and limited-time offers so you never miss an opportunity to save on your next timeshare rental.</p>
                    <p><strong>Frequently Updated Offers:</strong> Our team keeps RedWeek discount codes and promotional deals current so the savings you see are relevant and ready to use.</p>
                    <p><strong>Completely Free:</strong> CouponsBit is free to use with no membership or subscription required to access the latest deals.</p>
                    <p><strong>Savings Across Hundreds of Brands:</strong> Beyond RedWeek, CouponsBit features verified coupon codes from leading travel, lifestyle, electronics, fashion, and home brands worldwide.</p>
                  </div>

                  {!isReadMore && (
                    <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#f5f5f5] to-transparent pointer-events-none" />
                  )}
                </div>

                <button
                  onClick={() => setIsReadMore(!isReadMore)}
                  className="mt-10 flex items-center gap-2 text-[#c0392b] font-black text-xs uppercase tracking-widest hover:underline"
                >
                  {isReadMore ? "Read Less" : "Read More"}{" "}
                  <ChevronDown className={cn("w-4 h-4 transition-transform", isReadMore && "rotate-180")} />
                </button>

                {/* FAQ */}
                <div className="faq-section mt-20 space-y-4">
                  <h3 className="text-2xl font-black text-black mb-8">Frequently Asked Questions</h3>
                  {[
                    { q: "What is RedWeek?", a: "RedWeek is the world's largest online timeshare rental and resale marketplace, connecting travelers with verified timeshare owners at thousands of resort properties worldwide." },
                    { q: "How does RedWeek work?", a: "Travelers browse owner-listed timeshare rentals on RedWeek, contact owners directly, or book through RedWeek's Full-Service option where the company manages the entire transaction." },
                    { q: "How much can I save with RedWeek?", a: "Timeshare rentals on RedWeek are often priced 30% to 70% below standard hotel rates for the same destination, depending on the resort and travel dates." },
                    { q: "What is the Full-Service rental option on RedWeek?", a: "Full-Service is a managed booking option where RedWeek handles the rental agreement, payment processing, and dispute resolution on your behalf, providing added security for both renters and owners." },
                    { q: "Where can I find a RedWeek promo code?", a: "You can find the latest RedWeek promo code, discount code, voucher, and coupon code offers on CouponsBit before completing your timeshare rental booking." },
                    { q: "Is CouponsBit free to use?", a: "Yes. CouponsBit is completely free and helps travelers find verified discount codes, promo codes, and coupon offers from RedWeek and hundreds of other trusted brands." },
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
                      <div className={cn("overflow-hidden transition-all duration-300 px-8 bg-white", openFaq === i ? "max-h-60 pb-8 opacity-100" : "max-h-0 opacity-0 pb-0")}>
                        <p className="text-gray-500 font-bold text-sm leading-relaxed pt-2 border-t border-[#f0f0f0]">{faq.a}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="space-y-10">
                <div className="bg-red-50 rounded-[40px] p-10 border border-[#c0392b]/10">
                  <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">Popular RedWeek Searches</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {["RedWeek Promo Code", "Timeshare Rentals", "Orlando Resorts", "Hawaii Timeshare", "RedWeek Voucher", "Full-Service Rental", "Caribbean Resorts", "Last-Minute Deals"].map(tag => (
                      <span key={tag} className="bg-white px-4 py-2.5 rounded-full text-[12px] font-black text-[#c0392b] uppercase tracking-widest shadow-sm border border-white">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-[40px] p-10 border-2 border-[#f0f0f0] shadow-sm">
                  <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">Today's Top RedWeek Deals</h3>
                  <div className="space-y-6">
                    {REDWEEK_COUPONS.slice(0, 5).map((coupon, i) => (
                      <div key={i} className="flex items-center gap-4 group cursor-pointer">
                        <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#c0392b] font-black text-xl italic shadow-inner">R</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-black font-black text-[11px] uppercase tracking-widest leading-none group-hover:text-[#c0392b] transition-colors">{coupon.topLabel} {coupon.mainValue}</p>
                          <p className="text-gray-600 font-medium text-[12px] truncate leading-none mt-0.5 normal-case">{coupon.title}</p>
                        </div>
                        <button
                          onClick={() => handleCopy(coupon)}
                          aria-label={`Get RedWeek deal: ${coupon.topLabel} ${coupon.mainValue}`}
                          className="bg-red-50 text-[#c0392b] px-3.5 py-2 rounded-xl text-[12px] font-black uppercase tracking-widest hover:bg-[#c0392b] hover:text-white transition-all active:scale-90"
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
