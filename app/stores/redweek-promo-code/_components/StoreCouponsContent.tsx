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

const STORE_URL = "https://performance.gotrackier.com/click?campaign_id=5096&pub_id=835&force_transparent=true&url=https%3A%2F%2Fredweekcom.sjv.io%2Fc%2F4303217%2F3323608%2F43738%3FsubId1%3D%7Bclick_id%7D%26subId2%3D%7Bpublisher_id%7D%26force_deeplink%3D1%26u%3Dhttps%253A%252F%252Fwww.redweek.com%252F%253Fgclid%253D%257Bgclid%257D";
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797330318/redweek-logo.webp" alt="RedWeek" width={112} height={112} className="w-full h-full object-contain p-2" fetchPriority="high" />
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
                      Plan your next getaway for less with the latest RedWeek promo code offers this Dec 2026. Browse verified timeshare rentals from just $42 per night, including stays at Club Wyndham Ocean Walk, Marriott's Aruba Surf Club, Marriott's Maui Ocean Club, and Marriott's Ko Olina Beach Club. Whether you're visiting Hawaii, Aruba, California, or Florida, you'll find thousands of owner-listed vacation rentals at competitive nightly rates. Looking for a RedWeek discount code? We regularly update the latest travel deals to help you save on resort stays and family vacations.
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
                  <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="block w-full h-full">
                    <img
                      src="https://res.cloudinary.com/zzlsqavg/image/upload/v1797341184/us_website.webp"
                      alt="RedWeek Promo Code"
                      width={800}
                      height={350}
                      className="w-full h-full object-cover"
                      fetchPriority="high"
                    />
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

                  <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">What Is RedWeek?</h3>
  <p className="text-gray-500 font-medium text-sm leading-relaxed">
    RedWeek is an online marketplace for timeshare rentals and resales. Owners can offer weeks they won&apos;t use or list ownerships they want to sell. Travellers and buyers can search those listings by resort and destination.
  </p>
</div>

<div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">If You&apos;re Renting a Stay</h3>
  <p className="text-gray-500 font-medium text-sm leading-relaxed mb-4">
    For a &ldquo;Verified &amp; Protected&rdquo; rental, you need only a free account. Before paying, add up:
  </p>
  <ul className="list-disc pl-5 text-gray-500 font-medium text-sm leading-relaxed space-y-1.5 mb-4">
    <li>The rental price</li>
    <li>Any RedWeek service fee shown at checkout</li>
    <li>Resort fees or security deposits</li>
    <li>Travel costs for those exact dates</li>
  </ul>
  <p className="text-gray-500 font-medium text-sm leading-relaxed">
    Then compare that total with a hotel or a direct resort booking. Work out the cost per night and per person too. A larger unit with a kitchen may suit a family, while a short city break may not need a full week.
  </p>
</div>

<div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
  <h3 className="text-black font-black text-lg mb-6">If You&apos;re Looking at a Resale</h3>
  <p className="text-gray-500 font-medium text-sm leading-relaxed mb-4">
    A low purchase price doesn&apos;t mean a low overall cost. Check the annual maintenance fee, any special charges, transfer costs and the resort&apos;s rules for new owners. Ask which benefits pass to you and which don&apos;t.
  </p>
  <p className="text-gray-500 font-medium text-sm leading-relaxed">
    To contact an owner directly about a resale they manage, you need a paid membership. RedWeek says you can ask for a membership refund within 30 days if you&apos;re unable to complete the transaction.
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
      <div className="prose max-w-none text-left">
        <h2 className="text-3xl font-black text-black mb-6 leading-tight italic">
          RedWeek Fees: What Will You Actually Pay or Keep?
        </h2>

        <section className="my-12 overflow-x-auto rounded-[24px] border-2 border-gray-100 bg-white shadow-sm">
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
        ["Timeshare Rentals", "From $42 / Night", "All users", "Rates depend on resort & travel dates", "Beach, Resort & Family Destinations"],
        ["Marriott's Ko Olina Beach Club", "From $199 / Night", "All users", "Hundreds of rentals; Kapolei, HI", "Family Vacations & Beach Escapes"],
        ["Westin Kaanapali Villas", "From $275 / Night", "All users", "353 timeshare rentals; Lahaina, HI", "Relaxed Beachfront Trips"],
        ["Marriott's Maui Ocean Club", "From $240 / Night", "All users", "393 vacation rentals; Lahaina, HI", "Beachfront Lodging (Couples & Families)"],
        ["Divi Aruba Phoenix Resort", "From $225 / Night", "All users", "222 rentals; Palm Beach, Aruba", "Year-Round Tropical Getaways"],
        ["Marriott's Aruba Surf Club", "From $200 / Night", "All users", "1,745 rentals; Palm Beach, Aruba", "Family & Group Trips"],
        ["Club Wyndham Ocean Walk", "From $42 / Night", "All users", "963 rentals; Daytona Beach, FL", "Affordable Beachfront Stays"],
        ["Club Wyndham SeaWatch Resort", "From $47 / Night", "All users", "468 rentals; Myrtle Beach, SC", "Family Beach Holidays"],
        ["Club Wyndham Long Wharf", "From $55 / Night", "All users", "109 rentals; Newport, RI", "Coastal Getaways"],
        ["Marriott's Newport Coast Villas", "From $175 / Night", "All users", "887 rentals; Newport Coast, CA", "Upscale Seaside Vacations"],
        ["Verified Timeshare Rentals", "Flexible Rates", "All users", "Owner-listed; depends on availability", "HI, Aruba, FL, CA & More"],
        ["Top Resort Destinations", "Compare Prices", "All users", "New availability appears regularly", "Couples, Families & Groups"],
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
</section>

        <div className={cn("text-gray-500 font-bold leading-relaxed space-y-6 relative", !isReadMore && "max-h-[500px] overflow-hidden")}>
          <p>
            A timeshare week can look like a bargain to a renter and an easy way to recover costs to an owner. The headline price is only part of the picture, though. Membership, posting charges, service fees and resort costs can all change what a week is really worth. Here&apos;s the CouponsBit breakdown to check before you commit.
          </p>

          <p>
            Check current listings on RedWeek
          </p>

          <div className="space-y-6 bg-white p-10 rounded-[40px] border border-[#f0f0f0] shadow-sm my-10">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">If You Own a Timeshare</h3>
            <p className="text-gray-700 font-bold leading-relaxed">
              Renting through the full-service option involves a $19.99 membership for 12 months, a $59.99 posting fee and a 5% fee if the week rents. RedWeek manages enquiries, holds the renter&apos;s payment and arranges your payout around the stay.
            </p>
            <p className="text-gray-700 font-bold leading-relaxed">
              The examples below assume one posting and one rental in the membership year.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#f0f0f0] text-black font-black text-sm">
                    <th className="py-3 pr-4">Rental price</th>
                    <th className="py-3 px-4">Total RedWeek fees</th>
                    <th className="py-3 pl-4">You keep</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 font-bold text-sm divide-y divide-[#f0f0f0]">
                  <tr>
                    <td className="py-3 pr-4">$1,000</td>
                    <td className="py-3 px-4">$129.98</td>
                    <td className="py-3 pl-4">$870.02</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">$1,500</td>
                    <td className="py-3 px-4">$154.98</td>
                    <td className="py-3 pl-4">$1,345.02</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">$2,000</td>
                    <td className="py-3 px-4">$179.98</td>
                    <td className="py-3 pl-4">$1,820.02</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 font-bold leading-relaxed">
              These figures don&apos;t include your maintenance fees or taxes. Compare what you keep with what the week costs you to own. A rental that pays less than your maintenance fee may still recover part of the cost of an unused week.
            </p>
            <p className="text-gray-700 font-bold leading-relaxed">
              If the week doesn&apos;t rent, there&apos;s no 5% fee, but plan on the membership and posting fees as money spent. A realistic asking price matters, so look at what similar weeks at your resort have rented for.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">Before You List or Book</h3>
            <p>
              Owners: Do you have a confirmed reservation? Do your resort&apos;s rules allow renting? Is your asking price reasonable for those dates?
            </p>
            <p>
              Renters: Can everyone sleep comfortably? What happens if your plans change? Are the check-in day and the name on the booking clear?
            </p>
            <p>
              Buyers: Can you afford the yearly fees even in a year when you don&apos;t travel?
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-[#056bfa] mb-2">Start Your RedWeek Booking Through CouponsBit</h3>
            <p>
              Put your expected payout or trip total next to the alternatives. If it still works for you, head to RedWeek through CouponsBit, choose your listing and check the current fees before you pay. Your booking, payment and any support are handled on RedWeek.
            </p>
            <p>
              Start on RedWeek via CouponsBit
            </p>
            <h3 className="text-xl font-black text-[#056bfa] pt-2 mb-2">Run Your Numbers First</h3>
            <p>
              Put your expected payout or trip total next to the alternatives. If it still works for you, browse RedWeek and check the current fees before you pay.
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
              q: "Is there a RedWeek coupon code?",
              a: "CouponsBit doesn't currently list one. You can browse listings without a code.",
            },
            {
              q: "Do renters need a paid membership?",
              a: 'Not for a "Verified & Protected" rental. A free account is enough.',
            },
            {
              q: "Is the 5% fee charged if my week stays empty?",
              a: "No. It applies only when the week rents.",
            },
            {
              q: 'What does "Verified & Protected" mean?',
              a: 'RedWeek has verified key details of the offering and handles the booking through its own process. You should still read the terms.',
            },
            {
              q: "Can I cancel a rental booking?",
              a: "Cancellation terms can vary, so read the conditions on your booking before paying.",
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
