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
  CheckCircle,
  Plane,
  MapPin,
  Compass,
  LayoutGrid,
  Hotel,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, PELAGO_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Klook",    logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002063/klook-logo_alzz2a.webp", dealText: "Up To 20% OFF", href: "/stores/klook-discount-code" },
  { name: "Booking",  logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787639269/booking-logo_dtnn30.webp",          dealText: "Up To 40% OFF", href: "/stores/booking-promo-code" },
  { name: "Agoda",    logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782892785/agoda-coupon-code_abuhau.jpg",       dealText: "Up To 30% OFF", href: "/stores/agoda-discount-code" },
  { name: "Airalo",   logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784895740/airalo-logo_fc6u6p.webp",            dealText: "USA eSIM From $4.50", href: "/stores/airalo-discount-code" },
  { name: "TrainPal", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782114026/trainpal-logo_lkwb0o.webp",          dealText: "Up To 50% OFF", href: "/stores/trainpal-discount-code" },
  { name: "Expedia",  logo: "https://res.cloudinary.com/couponsbit/image/upload/v1783502778/Expedia-coupon-code_k8dosy.jpg",     dealText: "Up To 30% OFF", href: "/stores/expedia-discount-code" },
];

const STORE_URL = "https://performance.gotrackier.com/click?campaign_id=4671&pub_id=1015";

export default function PelagoCouponsContent() {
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
            <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" onClick={() => setShowModal(false)} className="block w-full bg-[#056bfa] text-white font-black py-4 rounded-2xl mb-3 hover:bg-[#005f91] transition-colors">Continue to Pelago →</a>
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
              <span className="text-black font-extrabold">Pelago</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/pelago-logo.webp" alt="Pelago" width={112} height={112} className="w-full h-full object-contain" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Pelago Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-70" />
                      </div>
                      <span className="text-black font-black text-sm">4.6</span>
                      <span className="text-gray-600 font-bold text-sm">(1.5k Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-7 max-w-[400px] text-justify">
                      Plan your next adventure for less with a Pelago promo code in Dec 2026. Verified offers include up to 52% off the Singapore Attraction Pass, giving you access to multiple attractions with one pass, plus 10% off eligible bookings made through the Pelago app. Looking for a discount code? Pelago regularly updates its travel deals, helping you save on attraction passes, tours, experiences, and activities while making the most of your trip.
                    </p>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 mb-2 bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-colors">
                      Visit Store <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="hidden md:grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 md:pl-32">
                  {[
                    { icon: Tag, val: "8", label: "Coupons" },
                    { icon: Percent, val: "30%", label: "Max Off" },
                    { icon: Users, val: "100+", label: "Destinations" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg group bg-gradient-to-br from-[#056bfa] to-[#056bfa] flex items-center justify-center">
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 0 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Travel Experiences</p>
                      <p className="text-6xl font-black">30%</p>
                      <p className="text-2xl font-bold mt-1">OFF Experiences</p>
                      <p className="text-sm opacity-80 mt-3">Tours, activities & more</p>
                    </a>
                  </div>
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 1 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Singapore Deals</p>
                      <p className="text-6xl font-black">20%</p>
                      <p className="text-2xl font-bold mt-1">OFF Singapore</p>
                      <p className="text-sm opacity-80 mt-3">Attractions & activities</p>
                    </a>
                  </div>
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 2 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Asia Experiences</p>
                      <p className="text-6xl font-black">25%</p>
                      <p className="text-2xl font-bold mt-1">OFF Asia Tours</p>
                      <p className="text-sm opacity-80 mt-3">Thailand, Japan & more</p>
                    </a>
                  </div>
                  <button onClick={() => setActiveSlide((prev) => (prev - 1 + 3) % 3)} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-white rotate-180" />
                  </button>
                  <button onClick={() => setActiveSlide((prev) => (prev + 1) % 3)} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                    {[0, 1, 2].map((i) => (<button key={i} onClick={() => setActiveSlide(i)} className={cn("w-2 h-2 rounded-full transition-all", activeSlide === i ? "bg-white w-5" : "bg-white/50")} />))}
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
                { icon: PiggyBank, title: "Big Savings", sub: "Save more on travel experiences" },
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
                  <h2 className="text-2xl font-black text-black leading-tight">Pelago Promo Codes & Travel Experience Deals</h2>
                  <p className="text-gray-500 font-bold text-sm tracking-wide mt-1">8 Coupons & Offers Available</p>
                </div>

                {PELAGO_COUPONS.map((coupon) => (
                  <div key={coupon.id} id={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#056bfa] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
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
                                {coupon.points.map((point, pi) => (<li key={pi} className="flex items-start gap-2"><span className="text-[#0344b0]">•</span>{point}</li>))}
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
                            <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" aria-label={`Get Pelago deal: ${coupon.title}`} className="w-full bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block">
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
    About Pelago
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed">
    <p>
      Pelago is a travel experiences booking platform backed by Singapore Airlines. It helps travellers discover and book activities, attractions, tours, transportation, and experiences across destinations around the world.
    </p>

    <p>
      Instead of limiting your trip to flights and hotels, Pelago lets you plan what to do after you arrive. From guided city tours and theme park visits to wellness experiences, water activities, cruises, and travel essentials, the platform brings different travel activities together in one place.
    </p>

    <p>
      Pelago offers a broad selection of experiences across international destinations, making it useful for solo travellers, couples, families, and adventure seekers who want to explore more during their trips.
    </p>
  </div>
</div>

                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                  <h3 className="text-black font-black text-lg mb-6">Top Categories</h3>
                  <div className="space-y-1">
                    {[
                      { icon: Plane,   name: "Travel",        count: "420+", color: "text-blue-500",   href: "/categories/travel" },
                      { icon: Hotel,   name: "Hotels",        count: "180+", color: "text-teal-500",   href: "/categories/hotels" },
                      { icon: MapPin,  name: "Entertainment", count: "210+", color: "text-purple-500", href: "/categories/entertainment" },
                      { icon: Compass, name: "Food & Dining", count: "150+", color: "text-orange-500", href: "/categories/food" },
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
          Pelago Promo Code, Coupon Codes &amp; Travel Experience Deals
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Planning a vacation, a weekend getaway, or your next city adventure? A Pelago promo code can help you save on travel experiences, attraction tickets, guided tours, activities, and other things to do at your destination. With CouponsBit, you can explore Pelago coupon codes, discount offers, and deals before booking your next experience.
          </p>

          <p>
            Whether you&apos;re looking for theme park tickets, sightseeing tours, airport transfers, cultural activities, cruises, or unique local experiences, Pelago makes it easier to discover activities for your travel itinerary while looking for ways to save.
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
          <td className="p-5 text-black font-black align-middle">Singapore Attraction Pass</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 52% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; multi-attraction bundle</td>
          <td className="p-5 text-gray-500 align-middle">Singapore Attraction Pass & Pelago Pass</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Clearance & Singapore Deals</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 50% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; no code required</td>
          <td className="p-5 text-gray-500 align-middle">Selected Singapore attractions & clearance</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Travel Experiences Sale</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 30% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time offer</td>
          <td className="p-5 text-gray-500 align-middle">Eligible tours, activities & experiences</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Storewide Promo Code</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 15% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; select exclusions apply</td>
          <td className="p-5 text-gray-500 align-middle">Eligible bookings across Pelago</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Pelago App Booking</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 10% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">App Users</td>
          <td className="p-5 text-gray-500 align-middle">Min. spend SGD 80; capped at SGD 10 (Code: APP10)</td>
          <td className="p-5 text-gray-500 align-middle">First eligible in-app booking</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Newsletter & SMS Sign-Up</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 10% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">New Subscribers</td>
          <td className="p-5 text-gray-500 align-middle">Opt-in to email/SMS alerts; capped at SGD 5</td>
          <td className="p-5 text-gray-500 align-middle">Eligible experiences & selected brands</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Storewide & Brand Voucher</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 10% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply voucher at checkout</td>
          <td className="p-5 text-gray-500 align-middle">Selected participating brands & activities</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">KrisFlyer Miles Bonus</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">6 Bonus Miles / SGD 1</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">KrisFlyer Members</td>
          <td className="p-5 text-gray-500 align-middle">Log in with KrisFlyer ID at checkout</td>
          <td className="p-5 text-gray-500 align-middle">Qualifying Pelago activities & bookings</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Singapore Private Tours</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Special Deal</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Flexible cancellation included</td>
          <td className="p-5 text-gray-500 align-middle">Private guided tours in Singapore</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Singapore eSIM</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From ₹636</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Instant digital activation</td>
          <td className="p-5 text-gray-500 align-middle">Singapore travel data eSIM plans</td>
        </tr>
        <tr className="hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">CyberGhost VPN</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">From ₹2,162</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time partner offer</td>
          <td className="p-5 text-gray-500 align-middle">1-year CyberGhost VPN subscription</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>


          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Pelago at a Glance
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Detail</th>
                      <th className="p-4 font-bold">Information</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Brand</td>
                      <td className="p-4">Pelago</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Parent Company</td>
                      <td className="p-4">Singapore Airlines</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Main Offering</td>
                      <td className="p-4">Travel activities, experiences, tours &amp; attractions</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Booking Platform</td>
                      <td className="p-4">Website &amp; mobile app</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Experience Categories</td>
                      <td className="p-4">Tours, attractions, transport, wellness, cruises, activities &amp; more</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Destinations</td>
                      <td className="p-4">Global destinations</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Rewards</td>
                      <td className="p-4">KrisFlyer miles on eligible bookings</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Best For</td>
                      <td className="p-4">Travellers planning activities, sightseeing, and experiences</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Pelago&apos;s platform includes experiences such as attraction tickets, tours, activities, transportation, wellness bookings, and travel essentials. Its offerings are designed to help travellers plan experiences beyond their flights and accommodation.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                What Can You Book on Pelago?
              </h3>

              <p>
                Pelago offers different experiences for travellers with different interests, budgets, and travel styles.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Category</th>
                      <th className="p-4 font-bold">What You Can Explore</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Attractions</td>
                      <td className="p-4">Museums, sightseeing attractions, landmarks, and entry tickets</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Tours</td>
                      <td className="p-4">Guided tours, walking tours, city tours, and cultural experiences</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Activities</td>
                      <td className="p-4">Local experiences, adventure activities, and recreational outings</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Theme Parks</td>
                      <td className="p-4">Theme park admissions, family attractions, and entertainment</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Transport</td>
                      <td className="p-4">Airport transfers, car rentals, and local transportation options</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Water Activities</td>
                      <td className="p-4">Snorkelling, water sports, boat trips, and aquatic adventures</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Cruises</td>
                      <td className="p-4">Sightseeing cruises and leisure boat experiences</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Wellness</td>
                      <td className="p-4">Spa experiences, relaxation activities, and wellness bookings</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Travel Essentials</td>
                      <td className="p-4">eSIMs, passes, and selected travel necessities</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Food Experiences</td>
                      <td className="p-4">Food tours, culinary activities, and local dining experiences</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Whether you prefer exploring a city on foot, spending the day at a theme park, enjoying a scenic cruise, or trying a local activity, Pelago offers ways to add more experiences to your travel plans.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Pelago Promo Codes &amp; Deals on CouponsBit
              </h3>

              <p>
                Travel experiences, attraction tickets, and tours can take up a considerable part of your vacation budget, particularly when you&apos;re booking for more than one person. A valid Pelago coupon code can help reduce eligible booking costs and leave more room in your budget for other travel expenses.
              </p>

              <p>
                On CouponsBit, you can check for available Pelago promo codes, discount codes, and deals before completing your booking.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Offer Type</th>
                      <th className="p-4 font-bold">What to Look For</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Pelago Promo Code</td>
                      <td className="p-4">Codes offering discounts on eligible bookings</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">App Deals</td>
                      <td className="p-4">Promotions available through the Pelago mobile app</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Attraction Deals</td>
                      <td className="p-4">Discounts on selected attractions and tickets</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Activity Offers</td>
                      <td className="p-4">Savings on tours, activities, and experiences</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Member Promotions</td>
                      <td className="p-4">Offers for eligible rewards or loyalty members</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Seasonal Deals</td>
                      <td className="p-4">Travel discounts during holidays or promotional periods</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Offers can change depending on the destination, booking date, experience, and eligibility requirements. Check the coupon details to understand the discount and restrictions before using it.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How Much Can You Save With a Pelago Promo Code?
              </h3>

              <p>
                Using a promo code on an eligible booking can make a difference, particularly when you&apos;re planning several activities during a trip. Here&apos;s a simple example of how different discounts could affect your booking.
              </p>

              <p>
                The following figures are illustrative examples, not live Pelago offers.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Booking Amount</th>
                      <th className="p-4 font-bold">Discount</th>
                      <th className="p-4 font-bold">Savings</th>
                      <th className="p-4 font-bold">Amount After Discount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">$50</td>
                      <td className="p-4">10%</td>
                      <td className="p-4">$5</td>
                      <td className="p-4">$45</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">$100</td>
                      <td className="p-4">10%</td>
                      <td className="p-4">$10</td>
                      <td className="p-4">$90</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">$150</td>
                      <td className="p-4">15%</td>
                      <td className="p-4">$22.50</td>
                      <td className="p-4">$127.50</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">$200</td>
                      <td className="p-4">20%</td>
                      <td className="p-4">$40</td>
                      <td className="p-4">$160</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                For example, if you book a travel activity worth $150 and use an eligible 15% promo code, you save $22.50 and pay $127.50 before any additional charges, if applicable.
              </p>

              <p>
                When booking multiple activities, checking for eligible promotions before payment can help you manage your overall travel budget.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Use a Pelago Promo Code
              </h3>

              <p>
                Follow these steps to apply a Pelago coupon code to your booking:
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Visit the Pelago coupon page on CouponsBit.</li>
                <li>Browse the available promo codes and offers.</li>
                <li>Choose an offer that matches the activity or experience you&apos;re booking.</li>
                <li>Copy the coupon code, if one is provided.</li>
                <li>Visit Pelago and select your preferred activity, tour, attraction, or experience.</li>
                <li>Add the required booking details and proceed to checkout.</li>
                <li>Enter the coupon code in the promo code field.</li>
                <li>Apply the code and check that the discount is reflected in your total.</li>
                <li>Complete your booking after confirming the final price.</li>
              </ol>

              <p>
                If your coupon doesn&apos;t work, check its validity, booking requirements, destination restrictions, minimum spend, and eligibility conditions.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Tips to Save More on Pelago Bookings
              </h3>

              <p>
                A little planning can help you find better deals when booking travel activities.
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Book activities in advance: Popular attractions, tours, and experiences can fill up quickly, especially during peak travel seasons.</li>
                <li>Compare experiences: Review inclusions, duration, cancellation terms, and ticket types before choosing an activity.</li>
                <li>Check app-exclusive offers: Some promotions may be available only through the Pelago app.</li>
                <li>Look for member benefits: Eligible KrisFlyer members may have access to special promotions or rewards.</li>
                <li>Plan activities together: Organizing experiences by location can help save time and reduce unnecessary transportation expenses.</li>
                <li>Check CouponsBit before booking: Look for the latest Pelago promo codes and deals before paying for your travel experiences.</li>
              </ul>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Pelago Promo Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Pelago offer promo codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Pelago may offer promotional codes, app discounts, member-exclusive deals, and limited-time offers on selected experiences. Check CouponsBit for available Pelago promo codes before making a booking.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                What can I book through Pelago?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can book a wide range of travel experiences, including attraction tickets, tours, sightseeing activities, theme parks, cruises, transportation, wellness experiences, water activities, and more.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use a Pelago coupon code on any booking?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Not necessarily. Coupon codes may have restrictions based on the experience, destination, booking amount, customer eligibility, or promotional terms. Always check the coupon details before applying it.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Pelago offer discounts on attraction tickets?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Pelago may offer deals on selected attractions, tours, and activities. The available discounts depend on current promotions and the specific experience you want to book.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I earn rewards when booking through Pelago?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Eligible bookings may allow KrisFlyer members to earn miles, subject to the platform&apos;s rewards terms and conditions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is Pelago suitable for family travel?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Pelago offers experiences across different categories, including attractions, theme parks, sightseeing tours, recreational activities, and family-friendly experiences. Check age requirements and activity details before booking.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How can I save on Pelago bookings?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can look for promotional codes on CouponsBit, check app-exclusive deals, explore eligible membership benefits, and compare activity options before completing your booking.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Make Your Trip More Affordable With Pelago Deals on CouponsBit
          </h3>

          <p>
            A memorable trip is about more than getting to your destination. The experiences you book, attractions you visit, and activities you try often make the journey worthwhile. Pelago helps travellers discover these experiences, while available promotions can make booking them more budget-friendly.
          </p>

          <p>
            Before reserving your next tour, attraction, activity, or travel experience, explore CouponsBit for the latest Pelago promo codes, coupon codes, discounts, and deals. Find an offer that fits your plans, apply it to an eligible booking, and make more room in your travel budget for the experiences that matter.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f6f8] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Pelago Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Pelago Coupons", "Travel Experiences", "Attraction Tickets", "Guided Tours", "Theme Park Deals", "KrisFlyer Miles", "CouponsBit Home"].map(tag => (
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
