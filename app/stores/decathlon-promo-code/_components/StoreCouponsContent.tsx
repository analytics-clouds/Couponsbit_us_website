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
  Laptop,
  CheckCircle,
  Tv,
  Plane,
  Code,
  Zap,
  LayoutGrid,
  Smartphone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { type Coupon, DECATHLON_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Nike",          logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787050069/nike-logo_loaadj.webp",       dealText: "Up To 60% OFF",   href: "/stores/nike-discount-code" },
  { name: "Adidas",        logo: "https://res.cloudinary.com/couponsbit/image/upload/v1788783181/adidas-logo_brulmo.webp",     dealText: "Up To 50% OFF",   href: "/stores/adidas-promo-code" },
  { name: "Gymshark",      logo: "https://res.cloudinary.com/couponsbit/image/upload/v1792648467/gymshark-logo_hvljlf.webp",   dealText: "Up To 50% OFF",   href: "/stores/gymshark-discount-code" },
  { name: "HOKA",          logo: "https://res.cloudinary.com/couponsbit/image/upload/v1789994531/hoka-logo_zrq4ot.webp",       dealText: "Up To 50% OFF",   href: "/stores/hoka-coupon-code" },
  { name: "JD Sports",     logo: "https://res.cloudinary.com/couponsbit/image/upload/v1791446502/jD-logo_lfuzxu.webp",         dealText: "Up To 50% OFF",   href: "/stores/jdsports-discount-code" },
  { name: "Major Fitness", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1789640583/major-fitness_aum53e.webp",   dealText: "Save Up To $250", href: "/stores/major-fitness-discount-code" },
];

const STORE_URL = "https://performance.gotrackier.com/click?campaign_id=4927&pub_id=1015";

export default function DecathlonCouponsContent() {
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
            <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" onClick={() => setShowModal(false)} className="block w-full bg-[#056bfa] text-white font-black py-4 rounded-2xl mb-3 hover:bg-[#005f91] transition-colors">
              Continue to Decathlon →
            </a>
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
              <span className="text-black font-extrabold">Decathlon</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/decathlon-logo.webp" alt="Decathlon" width={112} height={112} className="w-full h-full object-contain" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Decathlon Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-60" />
                      </div>
                      <span className="text-black font-black text-sm">4.6</span>
                      <span className="text-gray-600 font-bold text-sm">(3,100+ Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-7 max-w-[400px] text-justify">
                      Save more on your next order with a Decathlon Promo Code offering up to 75% off selected sports shoes, fitness equipment, winter essentials, and outdoor gear. You can also enjoy up to ₹3,000 instant bank savings on eligible card EMI purchases, plus 2X membership points on orders above ₹1,999. These verified offers are live in Dec 2026, making it a great time to shop for quality sports products. Use a Decathlon Discount Code to maximize your savings before these limited-time deals end.
                    </p>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 mb-2 bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-colors">
                      Visit Store <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="hidden md:grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 md:pl-32">
                  {[
                    { icon: Tag, val: "8", label: "Coupons" },
                    { icon: Percent, val: "50%", label: "Max Off" },
                    { icon: Users, val: "70+", label: "Sports" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg group bg-gradient-to-br from-[#0082c3] to-[#005f8e] flex items-center justify-center">
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 0 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">On Selected Products</p>
                      <p className="text-6xl font-black">50%</p>
                      <p className="text-2xl font-bold mt-1">OFF Sports & Outdoors</p>
                      <p className="text-sm opacity-80 mt-3">Top brands all in one place</p>
                    </a>
                  </div>
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 1 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Clearance Sale</p>
                      <p className="text-6xl font-black">$5</p>
                      <p className="text-2xl font-bold mt-1">Gear From</p>
                      <p className="text-sm opacity-80 mt-3">Huge savings on selected items</p>
                    </a>
                  </div>
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 2 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">New Arrivals</p>
                      <p className="text-6xl font-black">SAVE</p>
                      <p className="text-2xl font-bold mt-1">On New Arrivals</p>
                      <p className="text-sm opacity-80 mt-3">Fresh gear every season</p>
                    </a>
                  </div>
                  <button onClick={() => setActiveSlide((prev) => (prev - 1 + 3) % 3)} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-white rotate-180" />
                  </button>
                  <button onClick={() => setActiveSlide((prev) => (prev + 1) % 3)} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                    {[0, 1, 2].map((i) => (
                      <button key={i} onClick={() => setActiveSlide(i)} className={cn("w-2 h-2 rounded-full transition-all", activeSlide === i ? "bg-white w-5" : "bg-white/50")} />
                    ))}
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
                { icon: PiggyBank, title: "Big Savings", sub: "Save more on every purchase" },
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
                  <h2 className="text-2xl font-black text-black leading-tight">Decathlon Promo Codes & Sports Deals</h2>
                  <p className="text-gray-500 font-bold text-sm tracking-wide mt-1">8 Coupons & Offers Available</p>
                </div>

                {DECATHLON_COUPONS.map((coupon) => (
                  <div key={coupon.id} id={coupon.id} className="w-full max-w-7xl mx-auto mb-6">
                    <div className="bg-[#f8f8f8] border border-gray-200 rounded-[24px] overflow-hidden shadow-sm">
                      <div className="flex flex-row">
                        <div className="relative w-[90px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#006d9b] flex items-center justify-center py-6 sm:py-8 text-white shrink-0">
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
                                {coupon.points.map((point, pi) => (
                                  <li key={pi} className="flex items-start gap-2"><span className="text-[#0344b0]">•</span>{point}</li>
                                ))}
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
                            <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" aria-label={`Get Decathlon deal: ${coupon.title}`} className="w-full bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block">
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
    About Decathlon
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed">
    <p>
      Decathlon is a global sporting goods retailer offering products for fitness, sports, outdoor adventures, and everyday active lifestyles. The brand caters to everyone, from beginners exploring a new sport to experienced athletes looking for equipment and apparel for regular training.
    </p>

    <p>
      Decathlon is known for its wide selection of sports products, practical designs, and equipment across multiple activities, making it convenient to shop for different sporting needs under one roof.
    </p>

    <p>
      From clothing and footwear to specialized equipment, shoppers can explore products for more than one activity without having to visit multiple stores.
    </p>
  </div>
</div>

                <div className="bg-white rounded-[32px] border border-[#f0f0f0] p-8 shadow-sm">
                  <h3 className="text-black font-black text-lg mb-6">Top Categories</h3>
                  <div className="space-y-1">
                    {[
                      { icon: Plane, name: "Travel", count: "420+", color: "text-teal-500", href: "/categories/travel" },
                      { icon: Zap, name: "Mobile & Telecom", count: "320+", color: "text-green-500", href: "/categories/mobile" },
                      { icon: Laptop, name: "Electronics", count: "850+", color: "text-blue-500", href: "/categories/electronics" },
                      { icon: Tv, name: "Entertainment", count: "210+", color: "text-purple-500", href: "/categories/entertainment" },
                      { icon: Code, name: "Software & Digital", count: "300+", color: "text-violet-500", href: "/categories/software" }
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
    Why Shop at Decathlon?
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    With products covering multiple sports and outdoor activities, Decathlon is a convenient choice for people who want to explore, train, or stay active.
  </p>

  <div className="space-y-4 text-xs font-semibold text-[#2C2C40]">
    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        1. Products for Different Skill Levels
      </p>
      <p className="leading-relaxed">
        You don't need to be a professional athlete to shop at Decathlon. Its product range includes equipment and apparel for beginners, recreational users, fitness enthusiasts, and experienced sportspeople.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        2. Multiple Sports Under One Roof
      </p>
      <p className="leading-relaxed">
        From running and cycling to camping, swimming, and gym training, you can shop for different activities in one place instead of browsing multiple specialty retailers.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        3. Equipment for Indoor and Outdoor Activities
      </p>
      <p className="leading-relaxed">
        Whether you're exercising at home, training at the gym, spending time on a trail, or planning a weekend outdoors, Decathlon offers products designed for a variety of environments.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        4. Apparel, Equipment, and Accessories Together
      </p>
      <p className="leading-relaxed">
        You can shop for complete activity essentials, including clothing, footwear, protective gear, accessories, and equipment, making it easier to prepare for your chosen sport.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        5. Deals That Make Shopping More Affordable
      </p>
      <p className="leading-relaxed">
        Shopping during promotional periods and using an eligible Decathlon coupon code can help you save on qualifying purchases. Check CouponsBit for available offers before checkout.
      </p>
    </div>
  </div>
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
          Decathlon Coupon Code, Promo Codes &amp; Sports Deals
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Looking for a Decathlon coupon code to save on sports gear, fitness essentials, outdoor equipment, or athletic clothing? CouponsBit helps you find Decathlon promo codes, discount offers, and deals to make shopping for your favorite sports a little more affordable.
          </p>

          <p>
            Whether you&apos;re buying running shoes, preparing for your next camping trip, upgrading your gym essentials, or picking up equipment for a new sport, check the latest Decathlon deals on CouponsBit before placing your order.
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
          <td className="p-5 text-black font-black align-middle">Sitewide Deal</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 70% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; while stocks last</td>
          <td className="p-5 text-gray-500 align-middle">Selected sports equipment & clothing</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Women's Topwear</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 70% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time offer</td>
          <td className="p-5 text-gray-500 align-middle">Selected women's tops</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Fleeces & Jackets</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 65% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; seasonal stock</td>
          <td className="p-5 text-gray-500 align-middle">Selected men's & women's winter wear</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Sports Collection</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 60% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; no code required</td>
          <td className="p-5 text-gray-500 align-middle">Selected sports products across categories</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Sports Gear Promo</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 50% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time offer</td>
          <td className="p-5 text-gray-500 align-middle">Selected sports gear & equipment</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Black Friday / Cyber Monday</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 40% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time seasonal event</td>
          <td className="p-5 text-gray-500 align-middle">Selected sports gear & outdoor products</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">New User Promo</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat ₹100 OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">New Users</td>
          <td className="p-5 text-gray-500 align-middle">Min. order ₹1,499 (Code: NC100)</td>
          <td className="p-5 text-gray-500 align-middle">First eligible purchase</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Cart Value Discount</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat ₹200 OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">New Users</td>
          <td className="p-5 text-gray-500 align-middle">Orders above ₹2,499 (Code: NC200)</td>
          <td className="p-5 text-gray-500 align-middle">Eligible online/app orders</td>
        </tr>
        <tr className="hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Kiprun Running Hat</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Only $16.99</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users (US)</td>
          <td className="p-5 text-gray-500 align-middle">Limited time product deal</td>
          <td className="p-5 text-gray-500 align-middle">Kiprun Warm+ V2 Adult Running Hat</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>


          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                What Can You Buy at Decathlon?
              </h3>

              <p>
                Decathlon offers sports equipment, clothing, footwear, and accessories across a variety of activities. Here&apos;s a quick look at some popular shopping categories.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Category</th>
                      <th className="p-4 font-bold">What You Can Shop For</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Fitness &amp; Gym</td>
                      <td className="p-4">Dumbbells, resistance bands, workout clothing, fitness accessories</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Running</td>
                      <td className="p-4">Running shoes, sportswear, hydration gear, running accessories</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Hiking</td>
                      <td className="p-4">Hiking shoes, backpacks, trekking poles, outdoor clothing</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Camping</td>
                      <td className="p-4">Tents, sleeping bags, camping furniture, outdoor equipment</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Cycling</td>
                      <td className="p-4">Bikes, helmets, cycling apparel, bike accessories</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Swimming</td>
                      <td className="p-4">Swimwear, goggles, swimming caps, training accessories</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Team Sports</td>
                      <td className="p-4">Football, basketball, volleyball, and other sports equipment</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Water Sports</td>
                      <td className="p-4">Water-sport accessories, protective gear, and activity essentials</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Whether you&apos;re shopping for one essential item or preparing for an entire sporting activity, Decathlon has options across different budgets, interests, and experience levels.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Decathlon Coupon Code &amp; Deals on CouponsBit
              </h3>

              <p>
                Shopping for sports gear can become expensive when you&apos;re purchasing multiple items. A new workout routine, hiking trip, cycling setup, or camping plan may require more than just one product.
              </p>

              <p>
                CouponsBit helps shoppers discover available Decathlon coupon codes, promo codes, and discount offers to make their purchases more budget-friendly.
              </p>

              <p>
                Here&apos;s what you can look for:
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Deal Type</th>
                      <th className="p-4 font-bold">Potential Savings Opportunity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Decathlon Coupon Code</td>
                      <td className="p-4">Additional savings on eligible purchases</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Seasonal Sale</td>
                      <td className="p-4">Discounts during selected shopping events</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Clearance Deals</td>
                      <td className="p-4">Reduced prices on selected products or older collections</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Sports &amp; Fitness Offers</td>
                      <td className="p-4">Promotions on selected sports equipment and apparel</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Limited-Time Promotions</td>
                      <td className="p-4">Short-duration deals on eligible products</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Coupon availability, discount amounts, and exclusions may vary. Always check the offer terms before applying a code.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How Much Can You Save With a Decathlon Coupon Code?
              </h3>

              <p>
                Even a small discount can make a difference, especially when you&apos;re buying several sports essentials together. Here&apos;s an example of how a coupon code could reduce your shopping total.
              </p>

              <p>
                Illustrative example only—not an active Decathlon coupon or guaranteed offer.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Shopping Cart</th>
                      <th className="p-4 font-bold">Discount</th>
                      <th className="p-4 font-bold">You Save</th>
                      <th className="p-4 font-bold">Final Amount</th>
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
                For example, if your cart total is $100 and you have an eligible 10% Decathlon promo code, you save $10 and pay $90 before any applicable taxes or shipping charges.
              </p>

              <p>
                Checking CouponsBit before checkout can help you avoid missing a valid discount.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Use a Decathlon Promo Code
              </h3>

              <p>
                Applying a Decathlon promo code is simple. Follow these steps to redeem your offer:
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Visit the Decathlon coupon page on CouponsBit.</li>
                <li>Browse the available coupon codes and deals.</li>
                <li>Select an offer that matches your shopping needs and copy the coupon code.</li>
                <li>Visit the Decathlon website and add your preferred products to the cart.</li>
                <li>Proceed to checkout and locate the promo code or discount code field, if available.</li>
                <li>Paste your copied code and apply it.</li>
                <li>Verify that your discount has been applied before completing your purchase.</li>
              </ol>

              <p>
                If a code doesn&apos;t work, check its expiration date, minimum purchase requirements, product exclusions, and eligibility conditions.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                Tips to Save More at Decathlon
              </h3>

              <p>
                Want to make the most of your sports shopping budget? These tips can help you find better value.
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Shop seasonal sales: Look for promotional events, holiday sales, and end-of-season discounts.</li>
                <li>Compare products: Explore similar products to find the right balance of features, quality, and budget.</li>
                <li>Check clearance sections: Older collections or selected discontinued products may be available at reduced prices.</li>
                <li>Plan your purchases: Make a list of the sports essentials you need to avoid unnecessary spending.</li>
                <li>Look for bundle offers: Multi-item promotions or product bundles may offer better value when available.</li>
                <li>Check CouponsBit first: Browse the latest Decathlon coupon codes before completing your order.</li>
              </ul>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Decathlon Coupon Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Decathlon offer coupon codes?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes, Decathlon may offer promotional codes, product discounts, and special deals during selected promotional periods. You can check CouponsBit for available Decathlon coupon codes before shopping.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How can I get a Decathlon promo code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can explore available Decathlon promo codes and discount offers on CouponsBit. You may also find savings through seasonal promotions, clearance sales, and selected product offers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use a Decathlon coupon code on sale products?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It depends on the coupon&apos;s terms and conditions. Some codes may work on selected discounted products, while others may exclude sale items or specific categories.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                What sports does Decathlon offer equipment for?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Decathlon offers products for a wide range of activities, including running, cycling, hiking, camping, swimming, fitness, basketball, football, and more.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Decathlon offer discounts on sports equipment?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Decathlon periodically offers discounts on selected sports equipment, apparel, footwear, and accessories. The deals available may vary by product and promotional event.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How do I know if my Decathlon coupon code is valid?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Check the coupon&apos;s expiry date, eligible products, minimum order requirements, and other restrictions. After applying it at checkout, confirm that the discount is reflected in your order total.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Shop Smarter With Decathlon Deals on CouponsBit
          </h3>

          <p>
            From gym equipment and running essentials to camping gear and outdoor accessories, Decathlon makes it easier to shop for products across a wide range of activities. Before spending on your next sporting purchase, explore CouponsBit for the latest Decathlon coupon codes, promo codes, discounts, and deals.
          </p>

          <p>
            Find an offer that fits your shopping needs, apply an eligible coupon at checkout, and make your next sports purchase a little more budget-friendly.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f6f8] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Decathlon Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Decathlon Coupons", "Sports Gear Deals", "Fitness Essentials", "Outdoor Equipment", "Running Shoes Offers", "Camping Gear", "CouponsBit Home"].map(tag => (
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
