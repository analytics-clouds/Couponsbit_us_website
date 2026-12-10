"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  Ticket,
  Users,
  BadgeCheck,
  Store,
  Tag,
  BadgeCheck as BadgeCheckIcon,
  Clock,
  LayoutGrid,
  Flame,
  Zap,
  ArrowRight,
  CheckCircle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Plus,
  Minus,
  MessageCircle
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const slides = [  
    {
      id: 2,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1790144790/1_p1m23a.webp",
      alt: "OGL Moves Discount Code & Promo Deals",
      href: "https://eastriseinternationalgrouplimited.pxf.io/QYv3Yz"
    },
    {
      id: 3,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1790144790/2_mlqozl.webp",
      alt: "Helium 10 Discount Code & Promo Deals",
      href: "https://i.helium10.com/c/4303217/3054775/37271?subId1=1015"
    },
    {
      id: 4,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1790144790/3_vu214r.webp",
      alt: "Beelink Discount Code & Promo Deals",
      href: "https://beelink.sjv.io/c/4303217/2840092/32821?subId1=1015"
    },
    {
      id: 5,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1790144790/4_hlcmu9.webp",
      alt: "iSinwheel Discount Code & Promo Deals",
      href: "https://isinwheel.pxf.io/c/4303217/1289264/15800?subId1=1015"
    },
    {
      id: 6,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1790144790/5_xmdpqq.webp",
      alt: "Epic Discount Code & Promo Deals",
      href: "https://epic.pxf.io/c/4303217/3763127/47834?adnetwork=1&trafsrc=2"
    },
    {
      id: 7,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1790144791/6_dh8e1i.webp",
      alt: "Airalo Discount Code & Promo Deals",
      href: "https://www.airalo.com/?code=AC10ALL"
    },
    {
      id: 8,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1790144791/7_b7mwm4.webp",
      alt: "Blue Cypress Discount Code & Promo Deals",
      href: "https://bluecypress.sjv.io/3kOgBX"
    },
    {
      id: 9,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1790144791/8_dblfhb.webp",
      alt: "LovesJerkyCo Discount Code & Promo Deals",
      href: "https://lovesjerkyco.pxf.io/VOV7Ja"
    },
    {
      id: 10,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1791809730/5_ihwcho.webp",
      alt: "Bluehost Discount Code & Promo Deals",
      href: "https://bluehost.sjv.io/c/4303217/795082/11352?subId1=1015"
    },
    {
      id: 11,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1790144791/9_qkjxk7.webp",
      alt: "Bluetti Discount Code & Promo Deals",
      href: "http://bluettius.sjv.io/c/6434050/1439830/17108?subId1=pubid&subId2=1015"
    },
    {
      id: 12,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1790144792/11_uedwgr.webp",
      alt: "Sungait Discount Code & Promo Deals",
      href: "https://sungaitcn.pxf.io/c/6434050/3933369/54145?subId1=986"
    },
    {
      id: 13,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1790144791/12_nvvkly.webp",
      alt: "Factor 75 Discount Code & Promo Deals",
      href: "https://factorus.sjv.io/c/4303217/3278845/41435?subId1=1015"
    },
    {
      id: 14,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1791809731/7_ymlcxp.webp",
      alt: "Major Fitness Discount Code & Promo Deals",
      href: "https://majorfitness.sjv.io/c/4303217/1835793/21930?subId1=1015"
    },
    {
      id: 15,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1791809731/8_dzfhxz.webp",
      alt: "Fytoo Discount Code & Promo Deals",
      href: "https://fytoo.sjv.io/c/4303217/1383992/16551?subId1=1015"
    },
    {
      id: 16,
      image: "https://res.cloudinary.com/couponsbit/image/upload/v1791809731/6_arunqx.webp",
      alt: "Dreame Discount Code & Promo Deals",
      href: "https://dreame.sjv.io/c/4303217/1700990/19782?subId1=1015"
    }
  ];

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="bg-white py-4 mt-4">
      <div className="container mx-auto px-4 max-w-7xl relative">
        <div className="relative overflow-hidden group">
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-[#e8f6f8] transition-all duration-300 active:scale-90"
          >
            <ChevronLeft className="w-5 h-5 text-[#056bfa]" />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-[#e8f6f8] transition-all duration-300 active:scale-90"
          >
            <ChevronRight className="w-5 h-5 text-[#056bfa]" />
          </button>

          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (isMobile ? 100 : 33.333)}%)` }}
          >
            {[...slides, ...slides.slice(0, 2)].map((slide, idx) => (
              <div
                key={`${slide.id}-${idx}`}
                className={cn("shrink-0 px-2", isMobile ? "w-full" : "w-1/3")}
              >
                <a href={slide.href} target="_blank" rel="nofollow noopener noreferrer" className="block rounded-3xl overflow-hidden" aria-hidden={idx >= slides.length ? true : undefined} tabIndex={idx >= slides.length ? -1 : undefined}>
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    width={800}
                    height={350}
                    className="w-full h-auto block"
                    fetchPriority={idx === 0 ? "high" : undefined}
                    loading={idx > 0 ? "lazy" : undefined}
                  />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center items-center gap-2 mt-6">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="w-6 h-6 flex items-center justify-center"
            >
              <span className={cn(
                "rounded-full transition-all duration-300 block",
                currentIndex === i ? "w-6 h-2 bg-[#056bfa]" : "w-2 h-2 bg-[#e0e0e0]"
              )} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

const TOP_BRANDS = [
  { name: "Factor75", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782288848/factor75-coupon-code_a7lrym.webp", discount: "Up To 50% OFF", href: "/stores/factor75-discount-code" },
  { name: "Fytoo", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1782114026/fytoo-logo_pp9aoo.webp", discount: "Buy 1 Get 2nd 50% OFF", href: "/stores/fytoo-discount-code" },
  { name: "Sungait", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1785130842/sungait-logo_tfolql.webp", discount: "Up To 50% OFF", href: "/stores/sungait-discount-code" },
  { name: "Bluetti", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1785130842/bluetti-power-logo_osmets.webp", discount: "Save Up To $200", href: "/stores/bluetti-discount-code" },
  { name: "OGLmove", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1788434147/ogl-logo_p8i400.webp", discount: "Up To 13% OFF", href: "/stores/oglmove-discount-code" },
  { name: "Helium 10", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1789640583/helium_10_logo_gt6opp.webp", discount: "Up To 25% OFF", href: "/stores/helium10-discount-code" },
  { name: "Beelink", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1783494081/beelink-coupon-code_gephnd.jpg", discount: "Up to 35% OFF", href: "/stores/beelink-discount-code" },
  { name: "iSinwheel", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1789640583/isinwheel_logo_wwsdeo.webp", discount: "Up To 50% OFF", href: "/stores/isinwheel-discount-code" },
  { name: "Epic", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1789032950/epic-logo_kxo5y0.webp", discount: "Extra 25% OFF", href: "/stores/epic-discount-code" },
  { name: "Airalo", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1784895740/airalo-logo_fc6u6p.webp", discount: "USA eSIM From $4.50", href: "/stores/airalo-discount-code" },
  { name: "Blue Cypress", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786949027/blue-cypress-logo_ax2m7c.webp", discount: "20% OFF First Order", href: "/stores/blue-cypress-discount-code" },
  { name: "LovesJerkyCo", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002073/lovejurky-logo_o9v01b.webp", discount: "From $10", href: "/stores/lovejurky-discount-code" },
  // { name: "Amazon", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002074/amazon-logo_vt811s.webp", discount: "Up To 52% OFF", href: "/stores/amazon-discount-code" },
];

const TopBrands = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) =>
    scrollRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });

  return (
    <section className="bg-white py-12">
      <div className="container mx-auto px-4 max-w-7xl mb-7 flex justify-between items-center">
        <h2 className="text-black font-extrabold text-2xl flex items-center gap-2">
          Top Brands
        </h2>
        <Link href="/stores" className="text-[#056bfa] font-bold text-sm hover:underline flex items-center gap-1 group">
          View All Stores <span className="group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative">
        <button
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
          className="absolute -left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg border border-[#f0f0f0] flex items-center justify-center hover:bg-[#e8f6f8] transition-all"
        >
          <ChevronLeft className="w-5 h-5 text-[#056bfa]" />
        </button>
        <button
          onClick={() => scroll(1)}
          aria-label="Scroll right"
          className="absolute -right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg border border-[#f0f0f0] flex items-center justify-center hover:bg-[#e8f6f8] transition-all"
        >
          <ChevronRight className="w-5 h-5 text-[#056bfa]" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth px-1 pb-1"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
        >
          {TOP_BRANDS.map((store, i) => (
            <Link
              key={i}
              href={store.href}
              className="shrink-0 w-[210px] bg-white border border-[#f0f0f0] rounded-2xl shadow-sm p-6 flex flex-col items-center text-center hover:border-[#056bfa] hover:shadow-md transition-all duration-300 group"
            >
              <div className="h-20 flex items-center justify-center mb-3">
                <img
                  src={store.logo}
                  alt={store.name}
                  width={160}
                  height={64}
                  className="max-h-16 max-w-[160px] w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <p className="text-black font-extrabold text-base mb-1">{store.name}</p>
              <p className="text-[#0344b0] font-black text-xs uppercase tracking-wide mb-3">{store.discount}</p>
              <span className="text-[#0344b0] font-black text-xs uppercase tracking-tighter group-hover:underline">
                View Coupons →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQS = [
  {
    q: "How does Couponsbit work?",
    a: "Using Couponsbit is simple. Browse your favorite store, category, or brand, select a coupon code or deal that matches your purchase, and follow the instructions provided. You can then apply the offer during checkout on the retailer's website to enjoy potential savings."
  },
  {
    q: "Is Couponsbit free to use?",
    a: "Yes. Couponsbit is completely free for shoppers. There are no membership fees, subscription costs, or hidden charges. You can browse deals, coupon codes, and promotional offers anytime without creating an account."
  },
  {
    q: "Are the coupon codes on Couponsbit verified?",
    a: "Our team regularly reviews and updates offers to help users discover current savings opportunities. While retailers may change or end promotions without notice, we strive to provide accurate and relevant coupon information whenever possible."
  },
  {
    q: "Why isn't my coupon code working?",
    a: "A coupon code may not work for several reasons, including:",
    list: [
      "The promotion has expired.",
      "The offer applies only to specific products or categories.",
      "Minimum purchase requirements have not been met.",
      "The code has already been used.",
      "The retailer has ended the promotion."
    ],
    note: "Always review the terms and conditions associated with each offer before making a purchase."
  },
  {
    q: "What types of brands can I find on Couponsbit?",
    a: "Couponsbit features deals from a wide range of industries and categories, including:",
    list: [
      "Travel and airlines",
      "Fashion and apparel",
      "Electronics and technology",
      "Software and digital services",
      "Entertainment and ticketing",
      "Mobile and wireless providers",
      "Home and lifestyle brands",
      "Online subscription services"
    ],
    note: "Our goal is to help shoppers find savings opportunities across many of the brands they already know and trust."
  },
  {
    q: "Can I use multiple coupon codes on one purchase?",
    a: "This depends on the retailer. Some merchants allow coupon stacking, while others only permit one promotional code per order. Always review the retailer's coupon policy during checkout."
  },
  {
    q: "Why should I use Couponsbit before shopping online?",
    a: "Checking Couponsbit before completing a purchase can help you discover available discounts, promotional offers, and special deals that may lower your total cost. A few moments spent searching for a deal could help you save on your next purchase."
  }
];

export default function HomePageContent() {
  const [timeLeft, setTimeLeft] = useState(43200);
  const [toast, setToast] = useState<{ show: boolean, code: string }>({ show: false, code: "" });
  const [openFeatured, setOpenFeatured] = useState<number | null>(null);
  const festivalRef = useRef<HTMLDivElement>(null);
  const scrollFestival = (dir: number) =>
    festivalRef.current?.scrollBy({ left: dir * 420, behavior: "smooth" });
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Amazon category carousel
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(4);
  const affiliateUrl = "https://www.amazon.com?&linkCode=ll2&tag=analytics0922-20&linkId=9a29e2639a93ee0a01cbc9eb8d14bdf1&language=en_US&ref_=as_li_ss_tl";
  const categories = [
    { title: "Electronics & Smart Devices", image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_800,c_limit/v1786101964/Electronics_Smart_Devices_jlxq1l.png" },
    { title: "Home, Kitchen & Furniture", image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_800,c_limit/v1786101966/Home_Kitchen_Furniture_dtmedf.png" },
    { title: "Fashion for Every Style", image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_800,c_limit/v1786101962/Fashion_for_Every_Style_vdjnqi.png" },
    { title: "Beauty, Skincare & Personal Care", image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_800,c_limit/v1786101967/Beauty_Skincare_Personal_Care_dfffkw.png" },
    { title: "Grocery & Everyday Essentials", image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_800,c_limit/v1786101966/Grocery_Everyday_Essentials_kfioid.png" },
    { title: "Books, Movies & Digital Entertainment", image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_800,c_limit/v1786101963/Office_School_Business_Essentials_spmkuj.png" },
    { title: "Toys, Games & Collectibles", image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_800,c_limit/v1786101965/Toys_Games_Collectibles_dfyp9y.png" },
    { title: "Sports, Fitness & Outdoor Gear", image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_800,c_limit/v1786101967/Sports_Fitness_Outdoor_Gear_aztv9j.png" },
    { title: "Pet Supplies", image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_800,c_limit/v1786101966/Pet_Supplies_ucyl0r.png" },
    { title: "Baby Products", image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_800,c_limit/v1786101969/Baby_Products_zmjhvm.png" },
    { title: "Automotive & Tools", image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_800,c_limit/v1786103286/e27e72e8-33bf-4110-8ee1-cbeffec39fd2_hexm03.png" },
    { title: "Office, School & Business Essentials", image: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto,w_800,c_limit/v1786101963/Office_School_Business_Essentials_spmkuj.png" },
  ];
  const maxIndex = Math.max(0, categories.length - cardsToShow);

  useEffect(() => {
    const updateCardsToShow = () => {
      const width = window.innerWidth;
      if (width < 640) setCardsToShow(1);
      else if (width < 1024) setCardsToShow(2);
      else setCardsToShow(3);
    };
    updateCardsToShow();
    window.addEventListener("resize", updateCardsToShow);
    return () => window.removeEventListener("resize", updateCardsToShow);
  }, []);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const nextSlide = () => setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  const prevSlide = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 43200));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return {
      h: h.toString().padStart(2, '0'),
      m: m.toString().padStart(2, '0'),
      s: s.toString().padStart(2, '0')
    };
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setToast({ show: true, code });
    setTimeout(() => setToast({ show: false, code: "" }), 2000);
  };

  const time = formatTime(timeLeft);

  return (
    <div className="min-h-screen font-sans selection:bg-brand-primary selection:text-white bg-white">
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes scroll-left { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes scroll-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .marquee-left { animation: scroll-left 25s linear infinite; }
        .marquee-right { animation: scroll-right 25s linear infinite; }
        .marquee-left:hover, .marquee-right:hover { animation-play-state: paused; }
      `}} />

      <Navbar />

      <h1 className="sr-only">Couponsbit | Coupon Codes, Promo Codes & Discount Codes</h1>

      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed top-4 right-4 z-[100] bg-white rounded-2xl shadow-2xl border border-[#f0f0f0] p-4 pr-6 flex items-center gap-3 animate-in slide-in-from-right duration-300">
          <CheckCircle className="w-5 h-5 text-[#22c55e]" />
          <div>
            <p className="text-black font-extrabold text-sm">Code Copied!</p>
            <p className="text-[#056bfa] font-mono text-xs font-bold leading-none mt-0.5">{toast.code}</p>
          </div>
        </div>
      )}

      <main>
        <Hero />

        {/* Section 1: Trust Stats Bar */}
        <section className="bg-gradient-to-r from-slate-50 to-white py-6 md:py-8">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {[
                { icon: Store, val: "2,000+", label: "Top Stores" },
                { icon: Tag, val: "15,000+", label: "Coupons & Deals" },
                { icon: Users, val: "500K+", label: "Happy Shoppers" },
                { icon: BadgeCheck, val: "100%", label: "Verified Coupons" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="
            bg-white
            rounded-xl
            border border-gray-100
            shadow-sm
            hover:shadow-md
            transition-all
            duration-300
            p-4 md:p-5
          "
                >
                  <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#056bfa]/10 flex items-center justify-center shrink-0">
                      <stat.icon className="w-6 h-6 md:w-7 md:h-7 text-[#056bfa]" />
                    </div>

                    <div className="text-center sm:text-left">
                      <div className="text-xl md:text-2xl lg:text-3xl font-extrabold text-gray-900 leading-none">
                        {stat.val}
                      </div>

                      <p className="text-xs md:text-sm text-gray-500 mt-1">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-b from-gray-50 to-white py-14 border-y border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            {/* Tagline / Header */}
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-[#056bfa] font-bold text-xs uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
                Exclusive Amazon Deals
              </span>
              <h2 className="text-gray-900 font-black text-3xl md:text-4xl tracking-tight mt-3">
                Unbeatable Savings Across Top Categories
              </h2>
              <p className="text-gray-500 text-sm md:text-base mt-2">
                Handpicked Amazon discounts updated daily—shop smarter, save bigger.
              </p>
              <div className="w-16 h-1 bg-[#056bfa] rounded-full mx-auto mt-4"></div>
            </div>

            {/* Carousel Container */}
            <div className="relative group/carousel px-2 sm:px-4">
              <div className="overflow-hidden rounded-2xl py-2">
                <div
                  className="flex transition-transform duration-500 ease-out gap-6"
                  style={{
                    transform: `translateX(-${currentIndex * (100 / cardsToShow)
                      }%)`,
                  }}
                >
                  {categories.map((category, index) => (
                    <div
                      key={index}
                      className="flex-shrink-0 flex flex-col justify-between bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group/card"
                      style={{
                        width: `calc(${100 / cardsToShow}% - ${((cardsToShow - 1) * 24) / cardsToShow
                          }px)`,
                      }}
                    >
                      {/* 1. Fully Used Image */}
                      <div className="relative w-full aspect-[16/10] bg-gray-100 overflow-hidden">
                        <img
                          src={category.image}
                          alt={category.title}
                          className="w-full h-full object-cover object-center group-hover/card:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"></div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 flex flex-col flex-grow justify-between text-center bg-white">
                        {/* 2. Category Title */}
                        <h3 className="text-base md:text-lg font-bold text-gray-800 line-clamp-2 mb-5 min-h-[3rem] flex items-center justify-center group-hover/card:text-[#056bfa] transition-colors duration-200">
                          {category.title}
                        </h3>

                        {/* 3. Button */}
                        <a
                          href={affiliateUrl}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          className="w-full py-3 px-4 bg-[#056bfa] hover:bg-[#0354c7] text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 group/btn"
                        >
                          <span>Explore Deals</span>
                          <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prev Button */}
              <button
                onClick={prevSlide}
                aria-label="Previous Slide"
                className="absolute -left-3 md:-left-5 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/95 hover:bg-white text-gray-800 rounded-full shadow-lg border border-gray-200 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-200 z-10"
              >
                <ChevronLeft className="w-6 h-6 text-[#056bfa]" />
              </button>

              {/* Next Button */}
              <button
                onClick={nextSlide}
                aria-label="Next Slide"
                className="absolute -right-3 md:-right-5 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/95 hover:bg-white text-gray-800 rounded-full shadow-lg border border-gray-200 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-200 z-10"
              >
                <ChevronRight className="w-6 h-6 text-[#056bfa]" />
              </button>
            </div>

            {/* Dots Navigation */}
            <div className="flex justify-center items-center gap-2 mt-8">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${currentIndex === idx
                      ? "w-8 bg-[#056bfa]"
                      : "w-2.5 bg-gray-300 hover:bg-gray-400"
                    }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Tagline Banner */}
        <section className="bg-white py-8">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-black font-extrabold text-2xl md:text-3xl tracking-tight">
              Shop Beyond the Price Tag.
            </h2>
            <div className="w-16 h-[3px] bg-[#056bfa] rounded-full mx-auto mt-3"></div>
          </div>
        </section>

        {/* Section 2: Top Brands Slider */}
        <TopBrands />

        {/* Section 3: Shop by Categories */}
        <section className="bg-[#f8fafc] py-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-black font-extrabold text-2xl flex items-center gap-2">
                Shop by Categories
              </h2>
              <Link href="/categories" className="text-[#056bfa] font-bold text-sm hover:underline">
                View All Categories →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  id: "electronics",
                  name: "Electronics",
                  description: "AR glasses, cameras, gadgets & devices",
                  image: "https://res.cloudinary.com/couponsbit/image/upload/v1788763019/electrical-categories_alw7t8.webp",
                  coupons: "850+",
                  stores: "50+",
                  accent: "#056bfa",
                  featured: ["Rayneo", "Reolink", "Samsung", "Apple"],
                  href: "/categories/electronics"
                },
                {
                  id: "travel",
                  name: "Travel",
                  description: "Flights, hotels & vacation packages",
                  image: "https://res.cloudinary.com/couponsbit/image/upload/v1788780439/travel_anniy9.png",
                  coupons: "420+",
                  stores: "20+",
                  accent: "#056bfa",
                  featured: ["LATAM Airlines", "Expedia", "Booking.com", "Airbnb"],
                  href: "/categories/travel"
                },
                {
                  id: "entertainment",
                  name: "Entertainment",
                  description: "Concerts, sports events & live shows",
                  image: "https://res.cloudinary.com/couponsbit/image/upload/v1788780439/entertainment_q3puib.png",
                  coupons: "210+",
                  stores: "15+",
                  accent: "#056bfa",
                  featured: ["StubHub", "Viagogo", "Ticketmaster", "SeatGeek"],
                  href: "/categories/entertainment"
                },
                {
                  id: "software",
                  name: "Software & Digital",
                  description: "Game keys, hosting, AI tools & more",
                  image: "https://res.cloudinary.com/couponsbit/image/upload/v1788780442/software_firnew.png",
                  coupons: "300+",
                  stores: "30+",
                  accent: "#056bfa",
                  featured: ["Driffle", "Bluehost", "Envato", "Sintra"],
                  href: "/categories/software"
                },
                {
                  id: "mobile",
                  name: "Mobile & Telecom",
                  description: "SIM plans, data packs & calling",
                  image: "https://res.cloudinary.com/couponsbit/image/upload/v1788780441/telecom_wagtph.png",
                  coupons: "320+",
                  stores: "10+",
                  accent: "#056bfa",
                  featured: ["Lyca Mobile", "Mint Mobile", "Visible", "Google Fi"],
                  href: "/categories/mobile"
                },
                {
                  id: "health",
                  name: "Health & Wellness",
                  description: "Supplements, fitness gear & personal care",
                  image: "https://res.cloudinary.com/couponsbit/image/upload/v1788780440/health_frbeyc.png",
                  coupons: "90+",
                  stores: "10+",
                  accent: "#056bfa",
                  featured: ["Kerala Ayurveda", "GoodRx", "Philips", "RingConn"],
                  href: "/categories/health"
                }
              ].map((cat) => (
                <Link
                  key={cat.id}
                  href={cat.href}
                  className="group block bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-transparent overflow-hidden transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={cat.image}
                      alt={`${cat.name} Coupons & Deals`}
                      width={600}
                      height={300}
                      className="w-full h-auto block group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                      {cat.coupons} Coupons
                    </div>
                    <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-white/15 backdrop-blur-sm border border-white/20 text-white text-[10px] font-bold px-3 py-1.5 rounded-full">
                      <Store className="w-3 h-3" />
                      {cat.stores} Stores
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h3 className="text-black font-black text-xl mb-1.5 group-hover:text-[#056bfa] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-gray-500 text-sm font-medium mb-4 leading-relaxed">
                      {cat.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {cat.featured.map((s) => (
                        <span key={s} className="text-[11px] font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: `${cat.accent}15`, color: cat.accent }}>
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#056bfa] font-black text-sm">View All Coupons</span>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center group-hover:translate-x-1 transition-all duration-300" style={{ backgroundColor: `${cat.accent}15` }}>
                        <ArrowRight className="w-4 h-4" style={{ color: cat.accent }} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <Link href="/categories" className="inline-flex items-center gap-2 px-9 py-3.5 border-2 border-[#056bfa] text-[#056bfa] bg-white rounded-full font-black hover:bg-[#056bfa] hover:text-white transition-all duration-300 shadow-sm hover:shadow-xl">
                <LayoutGrid className="w-4 h-4" />
                Browse All Categories
              </Link>
            </div>
          </div>
        </section>





        {/* Section 4: Featured & Exclusive Coupons */}
        <section className="bg-white py-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex justify-between items-center mb-7 flex-wrap gap-4">
              <div>
                <h2 className="text-black font-extrabold text-2xl"> Featured & Exclusive Coupons</h2>
                <p className="text-gray-500 text-sm mt-0.5">Hand-picked verified deals updated daily</p>
              </div>
              <Link href="/deals" className="text-[#056bfa] font-bold text-sm hover:underline">
                View All Deals →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  label: "SAVE", discount: "15%", cat: "Sunglasses",
                  title: "SUNGAIT – Get 15% OFF Sitewide With Code CLOUDS15",
                  desc: "Use exclusive coupon code CLOUDS15 at checkout to enjoy 15% off on all SUNGAIT products sitewide.",
                  points: ["Apply code CLOUDS15 at checkout to save 15%", "Valid on all SUNGAIT sunglasses sitewide", "Exclusive limited-time discount — don't miss it"],
                  href: "/stores/sungait-discount-code"
                },
                {
                  label: "SAVE", discount: "$150", cat: "Power Stations",
                  title: "BLUETTI Power – Elite 300 + Charger 2, Save $150",
                  desc: "Save $150 on the Elite 300 + Charger 2 bundle, the world's smallest 3kWh portable power station.",
                  points: ["2,400W output with 3,014Wh LiFePO4 battery", "Perfect for camping, RVs, and home backup", "Limited-Time Bundle Savings"],
                  href: "/stores/bluetti-discount-code"
                },
                {
                  label: "SAVE", discount: "11%", cat: "Loungewear",
                  title: "OGL Move – Sandwashed Duo Lounge Set for $119",
                  desc: "Get the Sandwashed Duo featuring a 2-piece boatneck batwing sleeve top and mid-rise wide-leg lounge pants.",
                  points: ["Enjoy a relaxed and stylish matching set designed for comfortable everyday wear.", "Get the complete set for $119, reduced from the regular price of $134.", "Save 11% on this effortless Sandwashed lounge set."],
                  href: "/stores/oglmove-discount-code"
                },
                {
                  label: "SAVE", discount: "25%", cat: "Seller Software",
                  title: "Helium 10 Discount Code – Save 25% Today",
                  desc: "Get 25% off Helium 10 with the current promotional offer.",
                  points: ["Start using Helium 10 tools for your ecommerce business.", "Check the offer requirements before activating your plan.", "Search for a helium 10 discount before subscribing."],
                  href: "/stores/helium10-discount-code"
                },
                {
                  label: "SAVE", discount: "$450", cat: "Mini PC",
                  title: "Beelink GTR9 Pro AI Mini PC – Save $450",
                  desc: "Get the AMD Ryzen™ AI Max+ 395 powered GTR9 Pro at $4,349, with OpenClaw and Local LLM pre-installed for advanced AI workloads.",
                  points: ["AMD Ryzen™ AI Max+ 395 processor", "OpenClaw and Local LLM pre-installed", "Now $4,349 — built for AI, ML and professional workloads"],
                  href: "/stores/beelink-discount-code"
                },
                {
                  label: "SAVE", discount: "£50", cat: "Electric Scooters",
                  title: "iSinwheel Discount Code – GT4 S Save £50",
                  desc: "Get the GT4 S for £599.99, reduced from £649.99.",
                  points: ["Save £50 with the qualifying offer.", "Features a 50-mile stated range and 12-inch off-road tyres.", "A strong option for riders comparing an isinwheel s9 pro."],
                  href: "/stores/isinwheel-discount-code"
                },
                {
                  label: "EXTRA", discount: "25%", cat: "Kids' Reading",
                  title: "Epic Discount Code – Extra 25% OFF Annual Family Plan",
                  desc: "Get an Extra 25% OFF the Epic Family annual membership in the USA.",
                  points: ["Pay $5.25/month, with the first-year annual price reduced from $84.99 to $62.99.", "Enjoy 40,000+ digital kids' books, videos and audiobooks with your family membership.", "Start your 7-day free trial and inspire kids to read, learn and discover more."],
                  href: "/stores/epic-discount-code"
                },
                {
                  label: "SAVE", discount: "20%", cat: "eSIM Travel",
                  title: "Airalo – Existing Users Save Up to 20%",
                  desc: "Save up to 20% on selected eSIM plans with available Airalo promotions.",
                  points: ["Enter promo code AC10ALL to access eligible savings.", "Enjoy exclusive savings designed for existing Airalo customers.", "Upgrade your travel plan and stay connected for less."],
                  href: "/stores/airalo-discount-code"
                },
                {
                  label: "SAVE", discount: "20%", cat: "Golf Apparel",
                  title: "Blue Cypress – First Order Offer | 20% OFF",
                  desc: "Sign up and receive 20% OFF your first Blue Cypress order",
                  points: ["Unlock access to exclusive offers and future promotions", "Save on polos, hoodies, quarter-zips and women's essentials", "A great opportunity for new customers to explore the collection"],
                  href: "/stores/blue-cypress-discount-code"
                },
                {
                  label: "ONLY", discount: "$50", cat: "Beef Jerky",
                  title: "LovesJerkyCo Discount Code – 6-Flavour Sample Packs for $50",
                  desc: "Try 6 different flavors for $50 with the sample pack collection",
                  points: ["Includes options such as Hatch Green Chile, Teriyaki, and Garlic Powder", "FREE SHIPPING is included with the sample pack offer"],
                  href: "/stores/lovejurky-discount-code"
                },
                {
                  label: "SAVE", discount: "14%", cat: "School Supplies",
                  title: "Amazon Discount Code – Crayola Classpack Markers for $59.99 | Save 14% on School Supplies",
                  desc: "Get the Crayola Broad Line Markers Classpack (256 Count) for only $59.99 (Was $69.99).",
                  points: ["Available across the USA with fast Amazon delivery", "Ideal for classrooms, teachers, preschool, kindergarten, and art projects", "A perfect Back-to-School essential for students and educators"],
                  href: "/stores/amazon-discount-code"
                },
              ].map((c, i) => (
                <div key={i} className="flex bg-white border border-gray-100 rounded-[28px] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  {/* Blue left discount box */}
                  <div className="w-[130px] sm:w-[160px] bg-gradient-to-b from-[#056bfa] to-[#006d9b] flex flex-col items-center justify-center text-white shrink-0 p-4 text-center relative">
                    <div className="absolute -right-3 top-8 w-6 h-6 bg-white rounded-full" />
                    <div className="absolute -right-3 bottom-8 w-6 h-6 bg-white rounded-full" />
                    <p className="text-[11px] font-bold tracking-[2px] uppercase opacity-80">{c.label}</p>
                    <p className="font-black tracking-tighter mt-1" style={{ fontSize: c.discount.length > 3 ? "2.2rem" : "3rem" }}>{c.discount}</p>
                    <p className="text-[12px] font-bold mt-1 uppercase opacity-80">OFF</p>
                  </div>
                  {/* Right content */}
                  <div className="flex-1 p-5 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex gap-1.5 mb-2">
                        <span className="bg-red-50 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Limited Time</span>
                        <span className="bg-green-50 text-green-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Verified Deal</span>
                      </div>
                      <p className="text-[#0344b0] text-[11px] font-black uppercase tracking-widest mb-1">{c.cat}</p>
                      <h3 className="text-base font-extrabold text-slate-900 leading-snug mb-1.5 line-clamp-2">{c.title}</h3>
                      <p className="text-gray-400 text-[13px] leading-snug line-clamp-2">{c.desc}</p>
                      <button
                        onClick={() => setOpenFeatured(openFeatured === i ? null : i)}
                        className="mt-2 text-[#0344b0] font-bold text-[13px] flex items-center gap-1"
                      >
                        View Details <ChevronRight className={cn("w-3.5 h-3.5 transition-transform", openFeatured === i ? "rotate-90" : "")} />
                      </button>
                      {openFeatured === i && (
                        <ul className="mt-2 space-y-1 text-gray-600 text-[12px]">
                          {c.points.map((p, pi) => (
                            <li key={pi} className="flex gap-1"><span className="text-[#056bfa]">•</span>{p}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <Link href={c.href}>
                      <button className="mt-3 w-full bg-[#056bfa] hover:bg-[#0451c4] text-white text-sm font-bold py-2.5 rounded-xl transition-all">Get Deal</button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Festival Offers */}
        <section className="bg-[#f8fafc] py-14">
          <div className="container mx-auto px-4 max-w-7xl mb-7 flex justify-between items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-[#e8f6f8] text-[#056bfa] text-[11px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-2">
                🎁 Festival Offers
              </span>
              <h2 className="text-black font-extrabold text-2xl mt-1">Celebrate Every Festival with Big Savings!</h2>
              <p className="text-gray-500 text-sm mt-0.5">Grab exclusive coupons and enjoy amazing deals this festive season.</p>
            </div>
          </div>

          <div className="container mx-auto px-4 max-w-7xl relative">
            <button
              onClick={() => scrollFestival(-1)}
              aria-label="Scroll left"
              className="absolute -left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg border border-[#f0f0f0] flex items-center justify-center hover:bg-[#e8f6f8] transition-all"
            >
              <ChevronLeft className="w-5 h-5 text-[#056bfa]" />
            </button>
            <button
              onClick={() => scrollFestival(1)}
              aria-label="Scroll right"
              className="absolute -right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg border border-[#f0f0f0] flex items-center justify-center hover:bg-[#e8f6f8] transition-all"
            >
              <ChevronRight className="w-5 h-5 text-[#056bfa]" />
            </button>

            <div
              ref={festivalRef}
              className="flex gap-5 overflow-x-auto scroll-smooth pb-2"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
            >
              {[
                { title: "Christmas Offers", badge: "🎄 Holiday Deals", href: "/christmas-offers", img: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796382763/christmas-offers.webp", desc: "Shop more, save more this Christmas!" },
                { title: "New Year Offers", badge: "🎆 New Year Deals", href: "/newyear-offers", img: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796382764/newyear-offers.webp", desc: "Start the year with bigger savings!" },
                { title: "Super Bowl Offers", badge: "🏈 Super Bowl Deals", href: "/superbowl-offers", img: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796731190/5.webp", desc: "Score big deals on game day!" },
                { title: "Valentine's Day Offers", badge: "💝 Valentine's Deals", href: "/valentinesday-offers", img: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796731184/1.webp", desc: "Show love with amazing savings!" },
                { title: "Easter Offers", badge: "🐣 Easter Deals", href: "/easter-offers", img: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796731239/2.webp", desc: "Hunt for the best Easter deals!" },
                { title: "Mother's Day Offers", badge: "💐 Mother's Day Deals", href: "/mothersday-offers", img: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796731222/3.webp", desc: "Celebrate mom with special offers!" },
                { title: "Memorial Day Offers", badge: "🇺🇸 Memorial Day Deals", href: "/memorialday-offers", img: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796731205/4.webp", desc: "Honour the day with big savings!" },
              ].map((fest, i) => (
                <Link
                  key={i}
                  href={fest.href}
                  className="group relative rounded-[20px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 block shrink-0"
                  style={{ width: "calc(33.333% - 14px)", aspectRatio: "4/3" }}
                >
                  <img
                    src={fest.img}
                    alt={fest.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 text-black text-[10px] font-black px-3 py-1 rounded-full">
                      {fest.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-extrabold text-lg leading-tight">{fest.title}</h3>
                    <p className="text-white/80 text-[12px] mt-0.5">{fest.desc}</p>
                    <span className="inline-block mt-2 text-[#56cfed] font-bold text-[12px]">Explore Deals →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Smarter Savings CTA Banner */}
        <section className="bg-gradient-to-br from-[#0451c4] to-[#056bfa] py-24 md:py-14">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <h2 className="text-white font-black text-3xl md:text-5xl leading-tight mb-6">
              Smarter Savings Start Here.
            </h2>
            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-10">
              Discover verified discounts, exclusive offers, and money-saving deals from your favorite brands. Whether you're shopping for travel, fashion, electronics, software, entertainment, or mobile services, Couponsbit helps you find better deals and save more on every purchase.
            </p>
            <Link href="/stores" className="inline-flex items-center gap-2 bg-white text-[#056bfa] font-black px-8 py-4 rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300">
              Browse Stores <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Section 3: Our Story Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              {/* Left Column: Image/Illustration */}
              <div className="w-full lg:w-1/2">
                <img
                  src="/our-story.webp"
                  alt="About Couponsbit"
                  width={800}
                  height={520}
                  className="w-full h-[400px] md:h-[520px] rounded-[48px] object-cover"
                  loading="lazy"
                />
                <p className="text-center text-gray-500 text-sm italic mt-8">Trusted by 500,000+ shoppers across India</p>
              </div>

              {/* Right Column: Story Text */}
              <div className="w-full lg:w-1/2">
                <span className="inline-block px-4 py-1.5 bg-[#e8f6f8] text-[#0344b0] rounded-full text-xs font-black uppercase tracking-widest mb-6">OUR STORY</span>
                <h2 className="text-4xl md:text-5xl font-black text-black leading-tight mb-8">Save More on the Brands You Love</h2>

                <div className="space-y-6 text-gray-600 text-lg leading-relaxed mb-10">
                  <p>
                    Couponsbit is a savings destination built for shoppers who believe paying full price should always be a choice - not the default. We help you discover verified coupon codes, exclusive promo offers, and limited-time deals from trusted brands across travel, fashion, electronics, software, entertainment, mobile services, and more.
                  </p>
                  <p>
                    Our mission is simple: make online savings easier to find. Instead of spending time searching through dozens of websites, shoppers can explore the latest discounts, promotions, and money-saving opportunities all in one place. Whether you're booking a trip, upgrading your tech, refreshing your wardrobe, or purchasing everyday essentials, Couponsbit helps you shop smarter and keep more money in your pocket.
                  </p>

                  <div className="w-full mb-6">
                    <a
                      href="https://www.google.com/preferences/source?q=couponsbit.us"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-block transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
                    >
                      <img
                        src="https://res.cloudinary.com/couponsbit/image/upload/v1788251342/google_preferred_source_badge_light_en_j9wixw.png"
                        alt="Add as a preferred source on Google"
                        className="w-full max-w-[260px] h-auto object-contain"
                      />
                    </a>
                  </div>

                </div>


              </div>
            </div>
          </div>
        </section>

         {/* Section 7: Latest Blog Posts */}
        <section className="bg-[#f5f5f5] py-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-10">
              <h2 className="text-black font-extrabold text-4xl lg:text-5xl">Latest Insights</h2>
              <div className="w-16 h-[3px] bg-[#056bfa] rounded-full mx-auto mt-4" />
              <p className="text-gray-500 text-base max-w-[600px] mx-auto mt-4 leading-relaxed">
                Shopping tips, saving hacks and deal guides from our expert team
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[
                { date: "Nov 17, 2026", title: "5 Reasons to Shop During the Black Friday Sale", desc: "Discover 5 reasons to shop during the Black Friday sale in the US. Find seasonal deals, save on gifts, compare prices, and use promo codes.", img: "https://res.cloudinary.com/zzlsqavg/image/upload/v1794915843/reasons-to-shop-black-friday-sale.webp", href: "/blog/reasons-to-shop-black-friday-sale" },
                { date: "Nov 13, 2026", title: "Top 5 Reasons to Use a Promo Code Before Shopping", desc: "Discover 5 reasons to use a promo code before buying anything. Learn how promo codes help you save money, shop smarter, and get better value.", img: "/blog/reasons-to-use-promo-code-before-buying.webp", href: "/blog/reasons-to-use-promo-code-before-buying" },
                { date: "Nov 05, 2026", title: "Veterans Day 2026: Ways to Honour Our Heroes", desc: "Discover the meaning of Veterans Day 2026, its history, celebration ideas, and thoughtful ways to honour the brave men and women who served.", img: "https://res.cloudinary.com/zzlsqavg/image/upload/v1793866032/veterans-day-2026-ways-to-honour-veterans.webp", href: "/blog/veterans-day-2026-ways-to-honour-veterans" }
              ].map((post, i) => (
                <Link href={post.href} key={i} className="group bg-white rounded-2xl border border-[#f0f0f0] shadow-sm overflow-hidden flex flex-col sm:flex-row lg:flex-col hover:shadow-xl hover:border-[#056bfa] hover:-translate-y-1.5 transition-all duration-300">
                  <div className="w-full sm:w-[180px] lg:w-full aspect-video sm:h-[180px] lg:aspect-video shrink-0 overflow-hidden">
                    <img
                      src={post.img}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2 text-gray-500 text-[10px] font-bold uppercase tracking-widest leading-none">
                        <span>{post.date}</span>
                      </div>
                      <h3 className="text-[#056bfa] font-extrabold text-base leading-snug line-clamp-2 group-hover:text-[#0451c4] transition-colors">{post.title}</h3>
                      <p className="text-gray-500 text-xs mt-2 line-clamp-2 leading-relaxed">{post.desc}</p>
                    </div>
                    <div className="flex items-center gap-2 text-[#056bfa] font-black text-xs mt-4 uppercase tracking-[0.1em] group-hover:gap-4 transition-all">
                      READ MORE <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <Link href="/blog" className="inline-flex items-center gap-2 px-9 py-3 border-2 border-[#056bfa] text-[#056bfa] bg-white rounded-full font-black hover:bg-[#056bfa] hover:text-white transition-all duration-300 group shadow-sm hover:shadow-xl">
                <BookOpen className="w-4 h-4" />
                Read More →
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-[#f5f5f5]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
              {/* Left: Heading + Accordion */}
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-black leading-tight mb-10">
                  Frequently Asked<br />Questions
                </h2>

                <div className="space-y-4">
                  {FAQS.map((faq, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-[#f0f0f0] shadow-sm overflow-hidden transition-all duration-300">
                      <button
                        onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                      >
                        <span className="font-black text-black text-base md:text-lg">{faq.q}</span>
                        <div className={cn("shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors", openFaqIndex === i ? "bg-[#056bfa]" : "bg-[#f0f0f0]")}>
                          {openFaqIndex === i ? <Minus className="w-4 h-4 text-white" /> : <Plus className="w-4 h-4 text-gray-500" />}
                        </div>
                      </button>
                      {openFaqIndex === i && (
                        <div className="px-6 pb-6 text-gray-500 text-sm leading-relaxed">
                          <p>{faq.a}</p>
                          {faq.list && (
                            <ul className="list-disc pl-5 mt-3 space-y-1">
                              {faq.list.map((item, j) => (
                                <li key={j}>{item}</li>
                              ))}
                            </ul>
                          )}
                          {faq.note && <p className="mt-3">{faq.note}</p>}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Support Card */}
              <div className="bg-white rounded-3xl border border-[#f0f0f0] shadow-sm p-8 h-fit lg:sticky lg:top-28">
                <div className="w-12 h-12 rounded-2xl bg-[#056bfa] flex items-center justify-center mb-6">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-black text-black mb-3">Still have questions?</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  Can't find the answer you're looking for? Get in touch with our support team and we'll be happy to help you find the best deals.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#056bfa] hover:bg-[#e88a00] text-white font-black px-6 py-4 rounded-full transition-all duration-300 hover:shadow-xl"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </section>

       

      </main>

      <Footer />
    </div>
  );
}
