"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Star,UserCheck, Utensils,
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
const BRAND = "#056bfa";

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
                      Plan your next vacation for less with the latest RedWeek Promo Code, featuring timeshare rentals from $1, timeshare resales from $1, and $50 off eligible Armed Forces Vacation Club and KOALA bookings. You can also browse Marriott's Ocean Pointe resales from $7,500 and Wyndham Inn rentals from $56 per night. Looking for a RedWeek Discount Code? These verified offers are regularly updated for Dec 2026, helping travelers book quality stays while spending less.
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg">
                  <div className="w-full h-full bg-gradient-to-br from-[#056bfa] to-[#056bfa] flex items-center justify-center">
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

              {/* Coupons */}
              <div className="top-offers lg:w-[65%]">
                <div className="mb-10">
                  <h2 className="text-2xl font-black text-black leading-tight">RedWeek Coupon Codes & Offers</h2>
                </div>

                {REDWEEK_COUPONS.map((coupon) => (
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
                                  <li key={pi} className="flex items-start gap-2"><span className="text-[#056bfa]">•</span>{point}</li>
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
                  <a href="https://www.google.com/preferences/source?q=couponsbit.us" target="_blank" rel="nofollow noopener noreferrer" className="inline-block transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#056bfa] rounded-lg">
                    <Image src="https://res.cloudinary.com/couponsbit/image/upload/v1788251342/google_preferred_source_badge_light_en_j9wixw.png" alt="Add as a preferred source on Google" width={280} height={70} className="w-full max-w-[260px] h-auto object-contain" priority />
                  </a>
                </div>

                <div className="space-y-6">
  {/* Card 1: What Is RedWeek? */}
  <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
    <h3 className="text-black font-black text-lg mb-6">What Is RedWeek?</h3>
    <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
      RedWeek is a by-owner marketplace specializing in timeshare vacation rentals and resort stays. It connects vacation club owners who have unused reservations with travellers looking for comfortable, resort-style accommodation.
    </p>
    <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
      Unlike traditional hotel bookings, RedWeek gives travellers access to resort suites that often include separate bedrooms, kitchens, living spaces, and room for the entire family. Whether you're planning a family getaway, an extended vacation, or a relaxing resort stay, you can explore different destinations and accommodation options through its marketplace.
    </p>
    <a
      href={STORE_URL}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className="text-[#056bfa] font-black text-sm flex items-center gap-1.5 hover:underline decoration-2"
    >
      Visit Store <ExternalLink className="w-3.5 h-3.5" />
    </a>
  </div>

  {/* Card 2: Explore RedWeek Timeshare Deals and Resales */}
  <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
    <h3 className="text-black font-black text-lg mb-6">
      Explore RedWeek Timeshare Deals and Resales
    </h3>
    <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
      Looking for RedWeek timeshare deals? The platform offers access to vacation opportunities listed by timeshare owners, allowing travellers to explore resort accommodations at competitive rates.
    </p>
    <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 text-justify">
      You can browse different resort properties, compare available stays, and find options that suit your travel plans. Travellers interested in RedWeek timeshare resales can also explore the marketplace's timeshare-related listings to discover available ownership opportunities.
    </p>
    <p className="text-gray-500 font-bold text-sm leading-relaxed text-justify">
      Popular searches include RedWeek Marriott and Marriott RedWeek listings, where travellers can explore Marriott-affiliated resort stays. Destinations such as RedWeek Ko Olina are also worth exploring if you're planning a vacation in Hawaii.
    </p>
  </div>
</div>

<div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-2">
    Why Book Your Next Vacation Through RedWeek?
  </h3>
  <p className="text-gray-500 font-medium text-xs mb-8">
    Here are some reasons travellers consider RedWeek when planning their next resort vacation:
  </p>
  <div className="space-y-8">
    {[
      {
        icon: Tag,
        title: "Potential Savings",
        sub: "Find resort stays typically priced 30–60% below resort prices.",
      },
      {
        icon: Home,
        title: "More Room to Relax",
        sub: "Explore spacious suites with separate bedrooms and living areas.",
      },
      {
        icon: Utensils,
        title: "Kitchen Facilities",
        sub: "Enjoy the convenience of preparing meals during your stay.",
      },
      {
        icon: UserCheck,
        title: "Owner-Listed Accommodations",
        sub: "Discover vacation stays made available by timeshare and vacation club owners.",
      },
      {
        icon: MapPin,
        title: "Vacation Options",
        sub: "Browse resort accommodations across different destinations to find a stay that matches your plans.",
      },
    ].map((item) => (
      <div key={item.title} className="flex gap-4 items-start text-left">
        <div className="w-10 h-10 shrink-0 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa]">
          <item.icon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-black font-black text-sm leading-tight mb-2">
            {item.title}
          </p>
          <p className="text-gray-500 font-medium text-[11px] leading-relaxed">
            {item.sub}
          </p>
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

        {/* SEO Text + FAQ */}
        <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Left */}
      <div className="prose max-w-none text-justify">
        <h2 className="text-3xl font-black text-black mb-10 leading-tight italic">
          RedWeek Promo Code, Timeshare Deals & Resort Stay Discounts
        </h2>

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
        ["Timeshare Resales", "From $1 (50%-90% OFF)", "All users", "Compared to new developer cost", "U.S. Resort Resales"],
        ["Marriott's Ocean Pointe Resales", "From $7,500", "All users", "Palm Beach Shores, FL location", "Timeshare Resales"],
        ["Tanglwood Resort Resales", "From $1,800", "All users", "Limited inventory; Hawley, PA", "Verified Resales"],
        ["Tanglwood Resort Rentals", "From $1", "All users", "Subject to availability; Hawley, PA", "Timeshare Rentals"],
        ["Marriott's Ocean Pointe Rentals", "From $1", "All users", "Limited featured weeks; FL", "2026 Top Pick Rentals"],
        ["Hyatt Beach House Resort", "From $1", "All users", "Limited stays; Key West, FL", "Beachfront Rentals"],
        ["Wyndham Inn Rentals", "From $56 / Night", "All users", "Rates $56–$220/night; Newport, RI", "Club Wyndham Long Wharf"],
        ["Aruba Travel Categories", "10% OFF", "All users", "Limited-time; qualifying bookings", "Selected Aruba Categories"],
        ["Armed Forces Vacation Club", "$50 OFF", "Members only", "Military members; limited time", "Eligible Vacation Packages"],
        ["KOALA Orders", "$50 OFF", "Members only", "Min. order $300+; limited time", "Qualifying KOALA Bookings"],
        ["Great Wolf Lodge", "30% OFF", "All users", "Short period; qualifying stays", "Family Waterpark Bookings"],
        ["Private Dining Experiences", "25% OFF", "All users", "Time-limited; Airbnb Experiences", "Private Dinners & Chef Events"],
        ["Verified Timeshare Resales", "Save 50%-90%", "All users", "Compared to retail timeshare price", "All Resale & Rental Listings"],
      ].map(([offer, savings, elig, cond, on], i, arr) => (
        <tr
          key={i}
          className={`hover:bg-gray-50/50 transition-colors ${
            i !== arr.length - 1 ? "border-b border-gray-200" : ""
          }`}
        >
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
            Planning a resort vacation without paying full resort prices? RedWeek makes it easier to find spacious resort accommodations at more affordable rates. Through the RedWeek marketplace, vacation club owners list timeshare stays they can't use, giving travellers an opportunity to book resort suites with extra space, fully equipped kitchens, and convenient amenities. At CouponsBit, you can explore RedWeek deals and discover opportunities to save on your next vacation, with listed stays typically costing 30–60% less than resort prices.
          </p>

          <div className="space-y-8 bg-white p-10 rounded-[40px] border border-[#f0f0f0] shadow-sm my-12">
            <h3 className="text-xl font-black text-[#056bfa] mb-8">How to Save on RedWeek Bookings?</h3>
            <p className="text-gray-700 font-bold">
              Getting a better deal on your next vacation starts with comparing available listings. Here are a few ways to make the most of your RedWeek booking:
            </p>
            <div className="space-y-6">
              {[
                "Browse available resort stays and compare prices before making a reservation.",
                "Check the accommodation details, location, amenities, and travel dates carefully.",
                "Explore available timeshare listings to find a stay that fits your group size and budget.",
                "Look for applicable RedWeek deals and promotional offers before completing your booking.",
                "Review the reservation terms and booking conditions before confirming your stay.",
              ].map((step, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="w-10 h-10 shrink-0 text-white font-black rounded-2xl flex items-center justify-center shadow-lg italic" style={{ backgroundColor: BRAND }}>{i + 1}</div>
                  <p className="text-gray-700 font-bold leading-relaxed mt-2">{step}</p>
                </div>
              ))}
            </div>
            <p className="text-gray-700 font-bold">
              Visit CouponsBit to explore the latest RedWeek deals and make your next resort vacation more affordable.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa] mb-4">Plan Your Next Resort Getaway with RedWeek</h3>
            <p>
              A memorable vacation doesn't have to come with the full price tag of a traditional resort booking. With RedWeek, you can explore owner-listed timeshare stays, spacious resort suites, and accommodation options across popular holiday destinations. Whether you're planning a family vacation, searching for Marriott resort stays, or exploring timeshare opportunities, RedWeek offers another way to plan your getaway. Visit CouponsBit to discover the latest RedWeek deals and offers, compare available savings, and make your next vacation more rewarding.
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
          <h3 className="text-2xl font-black text-black mb-8">Frequently Asked Questions About RedWeek</h3>
          {[
            { q: "1. What is RedWeek?", a: "RedWeek is an online marketplace where timeshare and vacation club owners list resort stays they cannot use. Travellers can browse and book these accommodations, often at rates 30–60% below resort prices." },
            { q: "2. Is RedWeek a legitimate website for booking timeshare vacations?", a: "RedWeek operates as a marketplace connecting timeshare owners with travellers looking for resort accommodations. As with any third-party booking platform, review the listing details, owner information, payment terms, and reservation conditions before confirming a booking." },
            { q: "3. How does RedWeek timeshare booking work?", a: "RedWeek allows vacation club owners to list their unused resort stays. Travellers can browse available listings, compare accommodation options, check travel dates, and book a suitable stay through the marketplace." },
            { q: "4. Can I find Marriott resorts on RedWeek?", a: "Yes, travellers can search for Marriott-affiliated timeshare and resort listings on RedWeek. Searching for Marriott RedWeek or RedWeek Marriott can help you discover relevant accommodation options, depending on availability." },
            { q: "5. What is RedWeek Ko Olina?", a: "RedWeek Ko Olina refers to resort accommodation listings associated with the Ko Olina resort area in Oahu, Hawaii. Travellers can explore available timeshare stays in this destination through RedWeek." },
            { q: "6. Does RedWeek offer timeshare resales?", a: "RedWeek is known for its timeshare marketplace, which includes vacation rental and timeshare resale listings. Buyers interested in ownership opportunities can explore available RedWeek timeshare resales and review the associated listing details." },
            { q: "7. How much can I save when booking through RedWeek?", a: "Resort stays listed on RedWeek typically cost 30–60% less than resort prices. Actual savings depend on the property, destination, travel dates, availability, and booking terms." },
            { q: "8. How can I find RedWeek promo codes and deals?", a: "You can visit CouponsBit to explore available RedWeek deals, promotional offers, and discounts. Check the applicable offer terms before booking to ensure you qualify for the promotion." },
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
        <div className="bg-red-50 rounded-[40px] p-10 border border-[#056bfa]/10">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">Popular RedWeek Searches</h3>
          <div className="flex flex-wrap gap-2.5">
            {["RedWeek Promo Code", "Timeshare Rentals", "Orlando Resorts", "Hawaii Timeshare", "RedWeek Voucher", "Full-Service Rental", "Caribbean Resorts", "Last-Minute Deals"].map(tag => (
              <span key={tag} className="bg-white px-4 py-2.5 rounded-full text-[12px] font-black text-[#056bfa] uppercase tracking-widest shadow-sm border border-white">{tag}</span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[40px] p-10 border-2 border-[#f0f0f0] shadow-sm">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">Today's Top RedWeek Deals</h3>
          <div className="space-y-6">
            {REDWEEK_COUPONS.slice(0, 5).map((coupon, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#056bfa] font-black text-xl italic shadow-inner">R</div>
                <div className="flex-1 min-w-0">
                  <p className="text-black font-black text-[11px] uppercase tracking-widest leading-none group-hover:text-[#056bfa] transition-colors">{coupon.topLabel} {coupon.mainValue}</p>
                  <p className="text-gray-600 font-medium text-[12px] truncate leading-none mt-0.5 normal-case">{coupon.title}</p>
                </div>
                <button
                  onClick={() => handleCopy(coupon)}
                  aria-label={`Get RedWeek deal: ${coupon.topLabel} ${coupon.mainValue}`}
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
