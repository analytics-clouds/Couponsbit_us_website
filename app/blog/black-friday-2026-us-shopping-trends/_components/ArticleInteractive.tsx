"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Calendar,
  CheckCircle,
  MessageCircle,
  Twitter,
  Facebook,
  Link as LinkIcon,
  Laptop,
  Plane,
  Tv,
  Code,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingShareButton } from "@/components/FloatingShareButton";
import { cn } from "@/lib/utils";

export default function ArticleInteractive() {
  const [showToast, setShowToast] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const sections = [
    { id: "key-sales-figures", title: "Black Friday 2026: Key Sales Figures" },
    { id: "top-categories", title: "Which Product Categories Performed Best?" },
    { id: "ai-shopping", title: "AI Is Changing How Americans Shop" },
    { id: "discounts-matter", title: "Why Discounts Still Matter to Consumers" },
    { id: "bf-vs-cm", title: "Black Friday vs Cyber Monday: Which Performed Better?" },
    { id: "trends-meaning", title: "What These Trends Mean for Shoppers and Retailers" },
    { id: "bigger-picture", title: "The Bigger Picture" },
  ];

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#056bfa] selection:text-white">
      {/* Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#056bfa] z-[60] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar />

      {/* Toast */}
      {showToast && (
        <div className="fixed top-[80px] right-4 z-[70] bg-white rounded-2xl shadow-2xl border border-[#f0f0f0] px-[18px] py-[12px] flex items-center gap-[10px] animate-in slide-in-from-right duration-300">
          <CheckCircle className="w-[18px] h-[18px] text-[#22c55e]" />
          <span className="text-black font-bold text-sm">Copied!</span>
        </div>
      )}

      <main>
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#f0f0f0]">
          <div className="container mx-auto px-4 lg:px-0 max-w-7xl py-3 flex items-center gap-2">
            <Link href="/" className="text-[#056bfa] text-sm hover:underline">Home</Link>
            <ChevronRight className="w-[14px] h-[14px] text-gray-400" />
            <Link href="/blog" className="text-[#056bfa] text-sm hover:underline">Blog</Link>
            <ChevronRight className="w-[14px] h-[14px] text-gray-400" />
            <span className="text-gray-700 text-sm font-medium truncate max-w-[220px]">Black Friday 2026 US Shopping Trends</span>
          </div>
        </div>

        <div className="container mx-auto px-4 lg:px-0 max-w-7xl py-10">
          <div className="flex flex-col lg:flex-row gap-10">

            {/* LEFT COLUMN */}
            <article className="w-full lg:w-[65%]">
              <header className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-orange-100 text-orange-600 rounded-full text-[10px] font-bold px-3.5 py-1 tracking-wider uppercase">DEAL ALERTS</span>
                  <div className="flex items-center gap-1.5 grayscale opacity-60">
                    <Clock className="w-[13px] h-[13px] text-gray-500" />
                    <span className="text-gray-500 text-[11px]">8 min read</span>
                  </div>
                  <div className="flex items-center gap-1.5 grayscale opacity-60">
                    <Calendar className="w-[13px] h-[13px] text-gray-500" />
                    <span className="text-gray-500 text-[11px]">December 4, 2026</span>
                  </div>
                </div>

                <h1 className="text-black font-extrabold text-3xl md:text-4xl leading-tight mb-6">
                  Black Friday 2026: US Shopping Trends and Insights
                </h1>

                <div className="rounded-2xl overflow-hidden w-full h-[220px] md:h-[420px]">
                  <img
                    src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796370602/black-friday-2026-us-shopping-trends.webp"
                    alt="Black Friday 2026: US Shopping Trends and Insights"
                    width={800}
                    height={420}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-gray-400 text-[11px] text-center italic mt-2">
                  Black Friday 2026 US online sales reached $13.1 billion, up 11.1% year over year
                </p>

                <div className="mt-6 mb-8 border-l-4 border-[#056bfa] bg-[#e8f6f8] rounded-r-2xl p-5 md:p-6">
                  <p className="text-[#056bfa] font-medium text-lg italic leading-relaxed">
                    "A good deal is not simply about a lower price. It is about making an informed purchase at the right value."
                  </p>
                </div>
              </header>

              {/* Article Body */}
              <div className="text-[#4b5563] text-base leading-[1.8]">

                <p className="mb-5">
                  Black Friday has become more than a one-day shopping event in the United States. It is now a major indicator of consumer spending, retail performance and changing shopping habits. Black Friday 2026 showed that Americans are still willing to spend during the holiday season, but they are becoming more strategic about finding value.
                </p>
                <p className="mb-5">
                  Despite inflation concerns and rising household expenses, shoppers continued purchasing electronics, fashion, home products and holiday essentials. Online shopping remained a key driver, while artificial intelligence emerged as an increasingly popular tool for product discovery and price comparison.
                </p>

                {/* Table of Contents */}
                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-10">
                  <p className="text-black font-black text-sm uppercase tracking-widest mb-4">Table of Contents</p>
                  <ol className="space-y-2">
                    {sections.map((s, i) => (
                      <li key={s.id}>
                        <a href={`#${s.id}`} className="text-[#056bfa] hover:underline text-sm font-medium">
                          {i + 1}. {s.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Section 1 */}
                <h2 id="key-sales-figures" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Black Friday 2026: Key Sales Figures
                </h2>
                <p className="mb-5">
                  Black Friday, held on November 27, 2026, generated <strong>$13.1 billion in US online sales</strong>, marking an 11.1% increase compared with 2025. The figure also exceeded Adobe's initial projection of $12.9 billion.
                </p>
                <p className="mb-4">The wider Cyber Week shopping period delivered equally strong results.</p>
                <p className="mb-3 font-medium text-black">Key figures included:</p>

                <div className="overflow-x-auto mb-5">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#056bfa] text-white">
                        <th className="p-3 font-bold">Shopping Event</th>
                        <th className="p-3 font-bold">Online Sales</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-700">
                      <tr className="border-b border-gray-200">
                        <td className="p-3">Thanksgiving</td>
                        <td className="p-3 font-bold">$7.1 billion</td>
                      </tr>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <td className="p-3">Black Friday</td>
                        <td className="p-3 font-bold">$13.1 billion</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="p-3">Cyber Monday</td>
                        <td className="p-3 font-bold">$15.6 billion</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="p-3 font-bold text-black">Total Cyber Week</td>
                        <td className="p-3 font-bold text-black">$48.6 billion</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mb-5">
                  Cyber Week recorded 9.9% year-over-year growth, highlighting the continued importance of extended holiday promotions.
                </p>
                <p className="mb-8 text-sm text-gray-400 italic">Source: Adobe Analytics, 2026 Holiday Shopping Report.</p>

                {/* Section 2 */}
                <h2 id="top-categories" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Which Product Categories Performed Best?
                </h2>
                <p className="mb-5">
                  Electronics, fashion and home products attracted significant consumer spending during the 2026 shopping season.
                </p>
                <p className="mb-5">
                  <strong>Electronics</strong> remained one of the strongest categories, generating <strong>$4.2 billion in Cyber Monday sales</strong>, up 13.5% year over year. Smartphones, computers, televisions and gaming products continued attracting shoppers looking for seasonal discounts.
                </p>
                <p className="mb-5">
                  <strong>Fashion and apparel</strong> generated <strong>$2.9 billion</strong>, recording 8.3% growth. Clothing, footwear and accessories remained popular choices for both personal shopping and holiday gifting.
                </p>
                <p className="mb-5">
                  <strong>Furniture and home products</strong> also performed well, reaching <strong>$1.9 billion</strong> in Cyber Monday sales, an increase of 8.2%.
                </p>
                <p className="mb-5">
                  <strong>Beauty products</strong> generated <strong>$549 million</strong>, growing 9.9%, while <strong>sporting goods</strong> recorded <strong>$596 million</strong> in sales, up 8.4%.
                </p>
                <p className="mb-8 text-sm text-gray-400 italic">Source: Adobe Analytics, December 1, 2026.</p>

                {/* Section 3 */}
                <h2 id="ai-shopping" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  AI Is Changing How Americans Shop
                </h2>
                <p className="mb-5">
                  One of the biggest developments in 2026 was the growing influence of artificial intelligence on online shopping.
                </p>
                <p className="mb-5">
                  According to Adobe, <strong>traffic from AI sources to US retail websites increased by 91% year over year</strong> during Cyber Monday.
                </p>
                <p className="mb-5">
                  Consumers are increasingly using AI assistants to discover products, compare specifications and evaluate prices instead of relying entirely on traditional search engines.
                </p>
                <p className="mb-5">
                  This shift also means retailers need to make their product information clear, accurate and accessible across both search engines and AI-powered platforms.
                </p>

                {/* Section 4 */}
                <h2 id="discounts-matter" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Why Discounts Still Matter to Consumers
                </h2>
                <p className="mb-5">
                  Higher sales did not mean shoppers became less price-conscious. In fact, Black Friday 2026 highlighted how important value remains in purchasing decisions.
                </p>
                <p className="mb-5">
                  Consumers looked beyond advertised discounts, comparing final prices, product quality, delivery benefits and promotional offers. Many also used major sale events to purchase everyday essentials alongside discretionary products.
                </p>
                <p className="mb-5">
                  This makes genuine savings and competitive pricing important factors in influencing purchase decisions.
                </p>

                {/* Section 5 */}
                <h2 id="bf-vs-cm" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Black Friday vs Cyber Monday: Which Performed Better?
                </h2>
                <p className="mb-5">
                  Cyber Monday generated higher online sales at <strong>$15.6 billion</strong>, compared with Black Friday's <strong>$13.1 billion</strong>. However, Black Friday recorded faster year-over-year growth at <strong>11.1%</strong>, against Cyber Monday's 9.5%.
                </p>
                <p className="mb-5">
                  The difference reflects how holiday promotions are spreading across multiple shopping days rather than being limited to a single event.
                </p>

                {/* Section 6 */}
                <h2 id="trends-meaning" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  What These Trends Mean for Shoppers and Retailers
                </h2>
                <p className="mb-5">
                  Black Friday 2026 highlighted the growing importance of informed shopping. Consumers can make better purchasing decisions by comparing prices, checking product reviews, understanding return policies and looking for additional eligible coupon or promo codes.
                </p>
                <p className="mb-5">
                  Platforms such as{" "}
                  <Link href="/" className="text-[#056bfa] font-bold hover:underline">CouponsBit</Link>
                  {" "}can also help shoppers discover available coupon codes, promotional offers and retailer discounts before completing their purchases.
                </p>
                <p className="mb-5">
                  For retailers, the key takeaways are clear. Competitive pricing, convenient online shopping experiences, accurate product information and visibility across search and AI platforms are becoming increasingly important.
                </p>

                {/* Section 7 */}
                <h2 id="bigger-picture" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  The Bigger Picture
                </h2>
                <p className="mb-5">
                  Black Friday 2026 proved that American consumers remain enthusiastic about holiday shopping, but their expectations are changing. Online spending continues to grow, AI is influencing product discovery, and shoppers are paying closer attention to overall value.
                </p>
                <p className="mb-10">
                  Ultimately, a good deal is not simply about a lower price. It is about making an informed purchase at the right value.
                </p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-[#6b7280] font-medium text-sm mr-1">Tags:</span>
                  {["Black Friday", "Cyber Monday", "US Shopping Trends", "AI Retail", "Holiday Sales", "Promo Codes"].map((tag, i) => (
                    <span key={i} className="bg-[#f5f5f5] text-[#4b5563] text-[11px] font-medium rounded-full px-4 py-1.5 hover:bg-[#e8f6f8] hover:text-[#056bfa] transition-colors cursor-pointer">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Share */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <span className="text-[#6b7280] font-medium text-sm mr-1">Share this article:</span>
                  <button type="button" onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(document.title + " " + window.location.href)}`, "_blank", "noopener,noreferrer")} className="bg-[#25D366] text-white rounded-full px-[18px] py-[8px] font-bold text-[11px] flex items-center gap-2 hover:shadow-lg transition-all">
                    <MessageCircle className="w-4 h-4 fill-white" /> Share on WhatsApp
                  </button>
                  <button type="button" onClick={() => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(document.title)}`, "_blank", "noopener,noreferrer")} className="bg-black text-white rounded-full px-[18px] py-[8px] font-bold text-[11px] flex items-center gap-2 hover:shadow-lg transition-all">
                    <Twitter className="w-3.5 h-3.5 fill-white" /> Share on Twitter
                  </button>
                  <button type="button" onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, "_blank", "noopener,noreferrer")} className="bg-[#1877F2] text-white rounded-full px-[18px] py-[8px] font-bold text-[11px] flex items-center gap-2 hover:shadow-lg transition-all">
                    <Facebook className="w-4 h-4 fill-white" /> Share on Facebook
                  </button>
                  <button
                    onClick={() => copyToClipboard(typeof window !== "undefined" ? window.location.href : "")}
                    className="bg-[#f5f5f5] text-[#374151] rounded-full px-[18px] py-[8px] font-bold text-[11px] flex items-center gap-2 hover:bg-[#e8f6f8] transition-all"
                  >
                    <LinkIcon className="w-3.5 h-3.5" /> Copy Link
                  </button>
                </div>
              </div>
            </article>

            {/* RIGHT SIDEBAR */}
            <aside className="w-full lg:w-[35%] space-y-8">

              {/* TOC */}
              <div className="bg-white rounded-2xl border border-[#f0f0f0] p-6 shadow-sm">
                <p className="text-black font-black text-sm uppercase tracking-widest mb-4">In This Article</p>
                <ol className="space-y-2">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="text-[#056bfa] hover:underline text-sm font-medium flex gap-2">
                        <span className="text-gray-400 shrink-0">{i + 1}.</span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Popular Stores */}
              <div className="bg-white rounded-2xl border border-[#f0f0f0] shadow-sm p-6">
                <h4 className="text-black font-bold text-base mb-5 flex items-center gap-2">
                  <span>🛍️</span> Popular Stores
                </h4>
                <div className="space-y-4">
                  {[
                    { name: "Amazon", logo: "https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002074/amazon-logo_vt811s.webp", dealText: "Up to 50% OFF", href: "/stores/amazon-discount-code" },
                    { name: "Valvoline", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1783502778/valvoline-logo_tqzgrn.webp", dealText: "Up to 50% OFF", href: "/stores/valvoline-discount-code" },
                    { name: "Bluehost", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/bluehost-coupon-code_j8pvdt.webp", dealText: "Up to 69% OFF", href: "/stores/bluehost-discount-code" },
                    { name: "Airalo", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1784895740/airalo-logo_fc6u6p.webp", dealText: "Save with AC10ALL", href: "/stores/airalo-discount-code" },
                    { name: "Kerala Ayurveda", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1785841263/kerala-ayurveda-logo_hdbbfs.jpg", dealText: "Save with COUNTNEW10", href: "/stores/kerala-ayurveda-discount-code" },
                    { name: "TrainPal", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782114026/trainpal-logo_lkwb0o.webp", dealText: "Up to 50% OFF", href: "/stores/trainpal-discount-code" },
                  ].map((store, i) => (
                    <Link
                      key={store.name}
                      href={store.href}
                      className={`flex items-center gap-3 pb-4 group ${i !== 5 ? "border-b border-[#f0f0f0]" : ""}`}
                    >
                      <div className="w-14 h-14 shrink-0 rounded-xl border border-[#f0f0f0] bg-white flex items-center justify-center overflow-hidden">
                        <img src={store.logo} alt={store.name} width={56} height={56} loading="lazy" className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-black font-bold text-[15px] truncate group-hover:text-[#056bfa] transition-colors">{store.name}</p>
                        <p className="text-[#056bfa] text-[13px] font-semibold truncate">{store.dealText}</p>
                      </div>
                      <span className="text-[#056bfa] text-[12px] font-bold uppercase tracking-wide shrink-0">View →</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Store Categories */}
              <div className="bg-white rounded-2xl border border-[#f0f0f0] shadow-sm p-6 mt-5">
                <h4 className="text-black font-bold text-base mb-5 flex items-center gap-2">
                  <span>🗂️</span> Store Categories
                </h4>
                <div className="space-y-1">
                  {[
                    { icon: Laptop, name: "Electronics",        count: "850+", color: "text-blue-500",   href: "/categories/electronics" },
                    { icon: Plane,  name: "Travel",             count: "420+", color: "text-teal-500",   href: "/categories/travel" },
                    { icon: Tv,     name: "Entertainment",      count: "210+", color: "text-purple-500", href: "/categories/entertainment" },
                    { icon: Code,   name: "Software & Digital", count: "300+", color: "text-violet-500", href: "/categories/software" },
                    { icon: Zap,    name: "Mobile & Telecom",   count: "320+", color: "text-green-500",  href: "/categories/mobile" },
                  ].map((cat, i) => (
                    <Link key={i} href={cat.href} className="flex items-center justify-between py-3 border-b border-[#f0f0f0] last:border-0 group cursor-pointer">
                      <div className="flex items-center gap-3">
                        <cat.icon className={cn("w-4 h-4", cat.color)} />
                        <span className="text-gray-600 font-bold text-sm group-hover:text-black transition-colors">{cat.name}</span>
                      </div>
                      <span className="bg-[#e8f6f8] text-[#0451c4] px-2.5 py-0.5 rounded-full text-[12px] font-black">{cat.count} Coupons</span>
                    </Link>
                  ))}
                </div>
                <Link href="/categories" className="block mt-6 text-[#056bfa] font-black text-[11px] uppercase tracking-widest hover:underline">View All Categories →</Link>
              </div>

              {/* Popular Searches */}
              <div className="bg-white rounded-2xl border border-[#f0f0f0] p-6 shadow-sm mt-5">
                <p className="text-black font-black text-sm uppercase tracking-widest mb-4">Popular Searches</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Black Friday 2026",
                    "Cyber Monday Deals",
                    "Best Electronics Deals",
                    "Holiday Shopping Tips",
                    "AI Shopping Trends",
                    "Promo Codes",
                    "Cyber Week Sales",
                    "Online Shopping 2026",
                  ].map((tag) => (
                    <span key={tag} className="bg-[#f5f5f5] px-3 py-1.5 rounded-full text-[11px] font-bold text-[#056bfa] uppercase tracking-wide cursor-pointer hover:bg-[#056bfa] hover:text-white transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Continue Reading */}
        <section className="bg-white py-20 border-t border-[#f0f0f0]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex items-center justify-center gap-4 mb-3">
              <span className="h-[2px] w-10 sm:w-16 bg-[#056bfa]/20"></span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-black text-center">
                Continue <span className="text-[#056bfa]">Reading</span>
              </h2>
              <span className="h-[2px] w-10 sm:w-16 bg-[#056bfa]/20"></span>
            </div>
            <p className="text-gray-500 text-center max-w-xl mx-auto mb-12">
              Discover more shopping guides, coupon tips, and seasonal savings from CouponsBit.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  image: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796290800/StubHub_vs_Viagogo_vs_Ticketmaster_Deals.webp",
                  date: "December 3, 2026",
                  readTime: "10 MIN READ",
                  title: "StubHub vs Viagogo vs Ticketmaster: Which Site Gives You the Best Deal in 2026?",
                  desc: "Buying tickets in 2026? We compare StubHub, Viagogo & Ticketmaster on fees, buyer protection & deals. Find out which site saves you the most money.",
                  href: "/blog/stubhub-vs-viagogo-vs-ticketmaster-best-deal-2026",
                },
                {
                  image: "/blog/reasons-to-use-promo-code-before-buying.webp",
                  date: "November 13, 2026",
                  readTime: "6 MIN READ",
                  title: "Top 5 Reasons to Use a Promo Code Before Buying Anything",
                  desc: "Five reasons to check a promo code before buying — save money, stretch your budget, discover hidden offers, and build smarter shopping habits.",
                  href: "/blog/reasons-to-use-promo-code-before-buying",
                },
                {
                  image: "https://res.cloudinary.com/zzlsqavg/image/upload/v1795154734/amd-vs-nvidia-ai-chip-war.webp",
                  date: "November 20, 2026",
                  readTime: "4 MIN READ",
                  title: "AMD vs NVIDIA: Is the AI Chip War Changing?",
                  desc: "Discover how AMD is challenging NVIDIA in AI chips and what their growing competition could mean for technology and consumers.",
                  href: "/blog/amd-vs-nvidia-ai-chip-war",
                },
              ].map((post, i) => (
                <Link
                  key={i}
                  href={post.href}
                  className="bg-white rounded-2xl border border-[#f0f0f0] shadow-sm overflow-hidden hover:shadow-lg hover:border-[#056bfa] transition-all duration-300 group flex flex-col"
                >
                  <div className="w-full h-[200px] shrink-0 relative overflow-hidden">
                    <img src={post.image} alt={post.title} width={400} height={200} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-2.5">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      <span className="text-gray-500 text-xs font-medium uppercase">{post.date}</span>
                      <span className="text-gray-300" aria-hidden="true">•</span>
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span className="text-gray-500 text-xs uppercase font-medium">{post.readTime}</span>
                    </div>
                    <h3 className="text-[#056bfa] font-extrabold text-lg leading-tight mb-2.5 group-hover:text-[#0451c4] transition-all line-clamp-2">{post.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">{post.desc}</p>
                    <span className="text-[#056bfa] font-bold text-sm flex items-center gap-1 uppercase tracking-wide group-hover:gap-2 transition-all duration-300">
                      READ MORE <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <FloatingShareButton />
      <Footer />
    </div>
  );
}
