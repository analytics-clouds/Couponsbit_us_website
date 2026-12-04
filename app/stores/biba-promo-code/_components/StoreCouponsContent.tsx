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
import { type Coupon, BIBA_COUPONS } from "./offers";

interface StoreItem {
  name: string;
  logo: string;
  dealText: string;
  href: string;
}

const RELATED_STORES: StoreItem[] = [
  { name: "Myntra",      logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782112887/myntra-coupon-code_q5bpma.jpg",          dealText: "Up To 80% OFF", href: "/stores/myntra-discount-code" },
  { name: "AJIO",        logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782112890/ajio-coupon-code_cbqhom.jpg",           dealText: "Up To 70% OFF", href: "/stores/ajio-discount-code" },
  { name: "Fabindia",    logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782112887/fabindia-coupon-code_xvqtgg.jpg",       dealText: "Up To 50% OFF", href: "/stores/fabindia-discount-code" },
  { name: "W for Woman", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782112887/w-for-woman-coupon-code_nmaxgt.jpg",    dealText: "Up To 60% OFF", href: "/stores/w-for-woman-discount-code" },
  { name: "Global Desi", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782113017/global-desi-coupon-code_xm7rfb.jpg",   dealText: "Up To 60% OFF", href: "/stores/global-desi-discount-code" },
  { name: "Libas",       logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782112887/libas-coupon-code_m7hqcv.jpg",         dealText: "Up To 70% OFF", href: "/stores/libas-discount-code" },
];

const STORE_URL = "https://performance.gotrackier.com/click?campaign_id=1131&pub_id=1015";

export default function BibaCouponsContent() {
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
              Continue to Biba →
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
              <span className="text-black font-extrabold">Biba</span>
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
                      <img src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796032887/biba-logo.webp" alt="Biba" width={112} height={112} className="w-full h-full object-contain" />
                    </div>
                  </a>
                  <div>
                    <h1 className="text-black font-black text-3xl md:text-4xl mb-2">Biba Promo Code</h1>
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />
                      </div>
                      <span className="text-black font-black text-sm">4.5</span>
                      <span className="text-gray-600 font-bold text-sm">(2,200+ Ratings)</span>
                    </div>
                    <p className="store-description text-gray-600 text-sm leading-7 max-w-[400px] text-justify">
                      Refresh your ethnic wardrobe with a Biba promo code and enjoy exclusive savings in Dec 2026. Verified offers include up to 60% off selected ethnic wear, Indigo Cotton Floral Anarkali Suit Sets from ₹2,599, and 50% off embroidered kurtas and festive suit sets. Looking for a discount code? Shop Anarkali suits, kurta sets, festive wear, cotton styles, and fusion outfits with regularly updated deals, making it easier to save on Biba's most popular collections.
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
                    { icon: Users, val: "500+", label: "Styles" },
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
                <div className="relative rounded-2xl overflow-hidden h-[250px] shadow-lg group bg-gradient-to-br from-[#c41e3a] to-[#8b0000] flex items-center justify-center">
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 0 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">On Indian Fashion</p>
                      <p className="text-6xl font-black">50%</p>
                      <p className="text-2xl font-bold mt-1">OFF Ethnic Wear</p>
                      <p className="text-sm opacity-80 mt-3">Kurtas, suits & more</p>
                    </a>
                  </div>
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 1 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Latest Collection</p>
                      <p className="text-6xl font-black">FLAT 30%</p>
                      <p className="text-2xl font-bold mt-1">OFF New Arrivals</p>
                      <p className="text-sm opacity-80 mt-3">Fresh styles every season</p>
                    </a>
                  </div>
                  <div className="absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-8" style={{ opacity: activeSlide === 2 ? 1 : 0 }}>
                    <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" className="text-center text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Clearance Deals</p>
                      <p className="text-6xl font-black">SAVE</p>
                      <p className="text-2xl font-bold mt-1">On End of Season Sale</p>
                      <p className="text-sm opacity-80 mt-3">Best deals of the season</p>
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
                  <h2 className="text-2xl font-black text-black leading-tight">Biba Promo Codes & Ethnic Wear Deals</h2>
                  <p className="text-gray-500 font-bold text-sm tracking-wide mt-1">8 Coupons & Offers Available</p>
                </div>

                {BIBA_COUPONS.map((coupon) => (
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
                            <a href={STORE_URL} target="_blank" rel="nofollow noopener noreferrer" aria-label={`Get Biba deal: ${coupon.title}`} className="w-full bg-[#056bfa] hover:bg-[#005f91] text-white font-bold text-[18px] sm:text-lg px-6 sm:px-10 py-3 sm:py-4 rounded-2xl shadow-md transition-all duration-300 text-center block">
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
    Why Shop BIBA?
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    BIBA appeals to shoppers who love Indian clothing but want styles that work for different occasions. Here are five reasons to explore its collections.
  </p>

  <div className="space-y-4 text-xs font-semibold text-[#2C2C40]">
    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        1. Indian Fashion for Every Occasion
      </p>
      <p className="leading-relaxed">
        From everyday kurtas to festive suit sets, BIBA offers clothing for different occasions, including cultural celebrations, family events, and casual outings.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        2. Traditional Designs With a Modern Touch
      </p>
      <p className="leading-relaxed">
        The brand combines Indian prints, colors, silhouettes, and embellishments with contemporary styling, making ethnic fashion suitable for different age groups and preferences.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        3. Outfit Options for Festivals and Weddings
      </p>
      <p className="leading-relaxed">
        If you're preparing for Diwali, Eid, a wedding, a puja, or another celebration, you can explore outfits ranging from understated ethnic styles to more elaborate festive clothing.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        4. Clothing for Everyday Comfort
      </p>
      <p className="leading-relaxed">
        Not every ethnic outfit needs to be heavy or occasion-specific. BIBA also features casual styles, printed kurtas, and lightweight clothing that can be worn regularly.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        5. Fashion for Women and Girls
      </p>
      <p className="leading-relaxed">
        BIBA's collections extend beyond women's clothing, with selected ethnic and festive styles available for girls as well, making it easier to explore coordinated Indian fashion for the family.
      </p>
    </div>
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
    Tips to Save More on BIBA Clothing in the USA
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Shopping for ethnic wear becomes easier when you plan your purchases and compare available deals. Here are a few ways to get better value:
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Shop ahead of festive occasions:</span>{" "}
      <span className="text-[#2C2C40]">
        Look for promotions before Diwali, Eid, wedding season, and other celebrations.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Compare outfit prices:</span>{" "}
      <span className="text-[#2C2C40]">
        Check similar styles across the available BIBA collections before purchasing.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Look for bundle deals:</span>{" "}
      <span className="text-[#2C2C40]">
        Kurta sets and coordinated outfits may offer better value than purchasing individual pieces.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Check seasonal sales:</span>{" "}
      <span className="text-[#2C2C40]">
        Explore discounts during major shopping events, including Black Friday, Cyber Monday, and end-of-season sales.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Review shipping costs:</span>{" "}
      <span className="text-[#2C2C40]">
        When shopping from the USA, check delivery charges, shipping timelines, and return eligibility before ordering.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Use a coupon before checkout:</span>{" "}
      <span className="text-[#2C2C40]">
        Explore CouponsBit for available BIBA promo codes and coupon offers to see whether you can reduce your final bill.
      </span>
    </li>
  </ul>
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
          BIBA Coupon Code, Promo Codes &amp; Indian Fashion Deals
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            Looking for a BIBA coupon code to save on Indian ethnic wear, kurta sets, festive outfits, or everyday fashion? BIBA brings traditional Indian clothing together with contemporary designs, making it a popular choice for shoppers looking for colorful outfits, ethnic styles, and occasion-ready fashion.
          </p>

          <p>
            Whether you&apos;re shopping for a festive celebration, a family gathering, a wedding, or everyday ethnic wear, you can explore BIBA collections and look for ways to save on your purchase. With CouponsBit, shoppers in the USA can discover BIBA promo codes, discount offers, and deals to make shopping for Indian fashion more affordable.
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
          <td className="p-5 text-black font-black align-middle">Ethnic Wear Sale</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 60% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; while stocks last</td>
          <td className="p-5 text-gray-500 align-middle">Select Biba ethnic wear</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">₹2,599 Anarkali & Fusion Sets</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Up to 60% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; MRP ₹5,500–₹6,500</td>
          <td className="p-5 text-gray-500 align-middle">Indigo Cotton, Dark Green Shantoon, Off-White/Red, Peach Modal & Lilac/Blue suits</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Festive Anarkali Suit Sets</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 50% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">₹3,498 (down from MRP ₹6,995)</td>
          <td className="p-5 text-gray-500 align-middle">Red & Black Floral Printed Festive Anarkali Suit Sets</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Coral Pink Angrakha Suit Set</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 50% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">₹1,400 (down from MRP ₹2,799)</td>
          <td className="p-5 text-gray-500 align-middle">Coral Pink Angrakha Printed Flared Suit Set</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Pink Embroidered Cotton Kurta</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 50% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">₹1,500 (down from MRP ₹2,999)</td>
          <td className="p-5 text-gray-500 align-middle">Pink Cotton Straight Embroidered Kurta</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Beige Printed Cotton Kurta</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 50% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">₹850 (down from MRP ₹1,699)</td>
          <td className="p-5 text-gray-500 align-middle">Beige Cotton Straight Printed Kurta</td>
        </tr>
        <tr className="hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Pink Printed Cotton Kurta Set</td>
          <td className="p-5 text-[#056BFA] font-black align-middle whitespace-nowrap">Flat 40% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">₹1,559 (down from MRP ₹2,599)</td>
          <td className="p-5 text-gray-500 align-middle">Pink Printed Straight Cotton Kurta Set</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                About BIBA
              </h3>

              <p>
                BIBA is an Indian women&apos;s fashion brand known for ethnic clothing, vibrant prints, traditional silhouettes, and contemporary Indian fashion. The brand offers a range of clothing inspired by Indian craftsmanship, cultural aesthetics, and modern styling.
              </p>

              <p>
                For shoppers in the USA, BIBA is an option for finding Indian outfits for festivals, weddings, celebrations, cultural events, and everyday wear. Its collections include kurtas, kurta sets, salwar suits, dresses, lehengas, fusion outfits, and clothing for girls.
              </p>

              <p>
                From relaxed cotton styles to embroidered festive ensembles, BIBA caters to shoppers looking for Indian fashion that blends traditional appeal with modern comfort.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                BIBA at a Glance
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Feature</th>
                      <th className="p-4 font-bold">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Brand</td>
                      <td className="p-4">BIBA</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Category</td>
                      <td className="p-4">Indian Ethnic &amp; Women&apos;s Fashion</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Origin</td>
                      <td className="p-4">India</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Main Audience</td>
                      <td className="p-4">Women and girls</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Style</td>
                      <td className="p-4">Traditional, contemporary and Indo-fusion</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Popular Products</td>
                      <td className="p-4">Kurtas, kurta sets, dresses, suits and lehengas</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Occasions</td>
                      <td className="p-4">Festivals, weddings, parties and everyday wear</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Availability</td>
                      <td className="p-4">Online shopping in the USA</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                What Can You Shop at BIBA?
              </h3>

              <p>
                BIBA offers different clothing styles for shoppers who love Indian fashion. Whether you&apos;re looking for a simple outfit for everyday wear or a statement ensemble for a special occasion, you can explore different categories.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Category</th>
                      <th className="p-4 font-bold">What You Can Find</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Kurtas &amp; Kurtis</td>
                      <td className="p-4">Printed, embroidered, straight-fit and casual kurtas</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Kurta Sets</td>
                      <td className="p-4">Coordinated ethnic outfits with matching bottoms</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Salwar Suits</td>
                      <td className="p-4">Traditional suit sets for everyday and festive occasions</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Lehengas</td>
                      <td className="p-4">Celebration-ready outfits for weddings and festivities</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Dresses</td>
                      <td className="p-4">Ethnic dresses with Indian-inspired prints and silhouettes</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Co-ord Sets</td>
                      <td className="p-4">Matching tops and bottoms for a coordinated look</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Dupattas</td>
                      <td className="p-4">Traditional accessories to complete ethnic outfits</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Women&apos;s Bottomwear</td>
                      <td className="p-4">Pants, palazzos, leggings and other ethnic bottoms</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Girls&apos; Ethnic Wear</td>
                      <td className="p-4">Festive dresses, kurta sets and traditional outfits</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Product styles, sizes, fabrics, and availability may vary depending on the collection and retailer.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                BIBA Coupon Codes &amp; Deals on CouponsBit
              </h3>

              <p>
                Shopping for Indian clothing in the USA can become more affordable when you find the right promotion. Before placing your order, check CouponsBit for available BIBA coupon codes, promo codes, discount offers, and deals.
              </p>

              <p>
                Depending on the promotion, shoppers may find discounts across selected apparel, seasonal collections, or eligible orders.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Offer Type</th>
                      <th className="p-4 font-bold">Potential Savings</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">BIBA Coupon Code</td>
                      <td className="p-4">Extra discounts on eligible purchases</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">BIBA Promo Code</td>
                      <td className="p-4">Promotional savings on selected clothing</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Seasonal Sale</td>
                      <td className="p-4">Discounts during festive and seasonal shopping events</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Festive Offers</td>
                      <td className="p-4">Deals around Diwali, Eid and other celebrations</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Product-Specific Discounts</td>
                      <td className="p-4">Reduced prices on selected kurtas, suits or dresses</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">First-Order Offers</td>
                      <td className="p-4">Discounts for eligible new customers</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Limited-Time Deals</td>
                      <td className="p-4">Short-term promotions on selected collections</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Offer availability, discount amounts, shipping eligibility, and exclusions may vary depending on the retailer and the promotional terms.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How Much Can You Save With a BIBA Promo Code?
              </h3>

              <p>
                A BIBA discount code can help you save on ethnic wear, particularly when you&apos;re shopping for multiple outfits or preparing for a special occasion.
              </p>

              <p>
                Here&apos;s an example of how a percentage-based discount can reduce your shopping total.
              </p>

              <p>
                The following savings are illustrative and are not confirmed active BIBA offers.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#056bfa] text-white">
                      <th className="p-4 font-bold">Order Value</th>
                      <th className="p-4 font-bold">Discount</th>
                      <th className="p-4 font-bold">Amount Saved</th>
                      <th className="p-4 font-bold">Final Price</th>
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
                      <td className="p-4">15%</td>
                      <td className="p-4">$15</td>
                      <td className="p-4">$85</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">$150</td>
                      <td className="p-4">20%</td>
                      <td className="p-4">$30</td>
                      <td className="p-4">$120</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">$200</td>
                      <td className="p-4">25%</td>
                      <td className="p-4">$50</td>
                      <td className="p-4">$150</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                For example, if you purchase BIBA outfits worth $150 and apply an eligible 20% discount code, you could save $30, bringing your order total down to $120 before any applicable taxes or shipping charges.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#056bfa] mb-4">
                How to Use a BIBA Coupon Code
              </h3>

              <p>
                Applying a BIBA coupon code is easy. Follow these steps to redeem an available offer:
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Visit the BIBA coupon page on CouponsBit.</li>
                <li>Browse the latest coupon codes, discount offers, and deals.</li>
                <li>Select a promotion that matches your intended purchase.</li>
                <li>Copy the coupon code displayed on CouponsBit.</li>
                <li>Visit the eligible BIBA shopping store or retailer in the USA.</li>
                <li>Add your preferred kurtas, kurta sets, dresses, or other products to your cart.</li>
                <li>Proceed to checkout and look for the promo code or coupon code box.</li>
                <li>Paste your copied code and click apply.</li>
                <li>Verify that your discount has been deducted before completing the payment.</li>
              </ol>

              <p>
                If the coupon doesn&apos;t apply, check its expiry date, eligible products, minimum order value, and whether the offer is available to US customers.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            BIBA Coupon Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                1. Does BIBA ship to the USA?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                BIBA products are available to US shoppers through selected online shopping channels and retailers. Shipping availability, delivery timelines, and return policies depend on the platform through which you place your order.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                2. What type of clothing does BIBA sell?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                BIBA offers Indian ethnic and contemporary clothing, including kurtas, kurta sets, salwar suits, lehengas, dresses, co-ord sets, dupattas, and selected clothing for girls.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                3. Can I find BIBA coupon codes in the USA?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes, you can check CouponsBit for available BIBA coupon codes, promotional offers, and discounts that may be applicable to purchases made by US shoppers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                4. Does BIBA have outfits for weddings and festivals?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. BIBA offers ethnic and festive clothing suitable for weddings, Diwali celebrations, Eid, family gatherings, cultural events, and other special occasions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                5. Can I use a BIBA promo code on sale items?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It depends on the coupon&apos;s terms and conditions. Some promotional codes may apply to sale items, while others may be restricted to full-priced products or selected collections.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                6. What are the best BIBA outfits for everyday wear?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Printed cotton kurtas, casual kurta sets, lightweight ethnic dresses, and relaxed co-ord styles are worth exploring for everyday wear, depending on the collection available.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                7. How can I save money on BIBA purchases?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                You can save by shopping during seasonal sales, comparing prices, checking eligible payment offers, and using a valid BIBA coupon code from CouponsBit before checkout.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#056bfa] mb-4">
            Shop BIBA With CouponsBit
          </h3>

          <p>
            From colorful everyday kurtas to elegant festive outfits, BIBA makes it easier to bring Indian fashion into your wardrobe, even when you&apos;re shopping from the USA. Whether you&apos;re dressing up for a celebration, attending a wedding, or looking for comfortable ethnic clothing, you can explore styles suited to different occasions.
          </p>

          <p>
            Before placing your order, check CouponsBit for the latest BIBA coupon codes, promo codes, discount offers, and deals. Compare available promotions, find an eligible discount, and enjoy Indian fashion while keeping your shopping budget in check.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#e8f6f8] rounded-[40px] p-10 border border-[#056bfa]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular BIBA Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["BIBA Coupons", "Indian Ethnic Wear", "Kurta Sets", "Festive Outfits", "Salwar Suits", "Lehengas Deals", "CouponsBit Home"].map(tag => (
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
