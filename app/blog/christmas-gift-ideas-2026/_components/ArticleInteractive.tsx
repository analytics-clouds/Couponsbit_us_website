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
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingShareButton } from "@/components/FloatingShareButton";

export default function ArticleInteractive() {
  const [showToast, setShowToast] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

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
    { id: "christmas-gifts-for-parents", title: "Christmas Gifts for Parents" },
    { id: "christmas-gifts-for-partner", title: "Christmas Gifts for Your Partner" },
    { id: "christmas-gifts-for-kids", title: "Christmas Gifts for Kids" },
    { id: "christmas-gifts-for-friends-coworkers", title: "Christmas Gifts for Friends and Coworkers" },
    { id: "christmas-gifts-for-tech-lovers", title: "Christmas Gifts for Tech Lovers" },
    { id: "christmas-gifts-for-beauty-fashion", title: "Christmas Gifts for Beauty and Fashion Lovers" },
    { id: "christmas-gifts-for-food-lovers", title: "Christmas Gifts for Food Lovers" },
    { id: "christmas-gifts-for-experience-seekers", title: "Christmas Gifts for Experience Seekers" },
  ];

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#056bfa] selection:text-white">
      {/* Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#056bfa] z-[60] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar />

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-[80px] right-4 z-[70] bg-white rounded-2xl shadow-2xl border border-[#f0f0f0] p-[12px] px-[18px] py-[12px] flex items-center gap-[10px] animate-in slide-in-from-right duration-300">
          <CheckCircle className="w-[18px] h-[18px] text-[#22c55e]" />
          <span className="text-black font-bold text-sm">Copied!</span>
        </div>
      )}

      <main>
        {/* Breadcrumb Section */}
        <div className="bg-white border-b border-[#f0f0f0]">
          <div className="container mx-auto px-4 lg:px-0 max-w-7xl py-3 flex items-center gap-2">
            <Link href="/" className="text-[#056bfa] text-sm hover:underline">Home</Link>
            <ChevronRight className="w-[14px] h-[14px] text-gray-400" />
            <Link href="/blog" className="text-[#056bfa] text-sm hover:underline">Blog</Link>
            <ChevronRight className="w-[14px] h-[14px] text-gray-400" />
            <span className="text-gray-700 text-sm font-medium truncate max-w-[200px]">Christmas Gift Ideas 2026</span>
          </div>
        </div>

        <div className="container mx-auto px-4 lg:px-0 max-w-7xl py-10">
          <div className="flex flex-col lg:flex-row gap-10">

            {/* LEFT COLUMN - Article Content */}
            <article className="w-full lg:w-[65%]">
              {/* Post Header */}
              <header className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-[#e8f6f8] text-[#0344b0] rounded-full text-[10px] font-bold px-3.5 py-1 tracking-wider uppercase">SHOPPING TIPS</span>
                  <div className="flex items-center gap-1.5 grayscale opacity-60">
                    <Clock className="w-[13px] h-[13px] text-gray-500" />
                    <span className="text-gray-500 text-[11px]">5 min read</span>
                  </div>
                  <div className="flex items-center gap-1.5 grayscale opacity-60">
                    <Calendar className="w-[13px] h-[13px] text-gray-500" />
                    <span className="text-gray-500 text-[11px]">December 11, 2026</span>
                  </div>
                </div>
                <h1 className="text-black font-extrabold text-3xl md:text-4xl leading-tight mb-6">
                  Christmas 2026 Gift Ideas for Everyone on Your List
                </h1>

                <div className="rounded-2xl overflow-hidden w-full h-[220px] md:h-[420px]">
                  <img
                    src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796986478/Christmas_2026_Gift_Ideas_for_Everyone_on_Your_List.webp"
                    alt="Christmas 2026 Gift Ideas for Everyone on Your List"
                    width={1200}
                    height={630}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-gray-400 text-[11px] text-center italic mt-2">
                  Thoughtful Christmas gift ideas for every personality, interest, and budget
                </p>

                <div className="mt-8 mb-8 border-l-4 border-[#056bfa] bg-[#e8f6f8] rounded-r-2xl p-5 md:p-6">
                  <p className="text-[#056bfa] font-medium text-lg italic leading-relaxed">
                    "Christmas is about making people feel special, not spending the most money on their presents."
                  </p>
                </div>
              </header>

              {/* Article Body */}
              <div className="text-[#4b5563] text-base leading-[1.8] font-inter">
                <p className="mb-5">
                  Christmas is the perfect time to surprise your loved ones with something thoughtful. Whether you're shopping for your parents, partner, kids, friends, or coworkers, finding the right present can make the holiday season even more special.
                </p>
                <p className="mb-5">
                  But choosing gifts for everyone isn't always easy. Some people have everything, while others have very specific tastes. To make your shopping easier, here are some Christmas gift ideas for every personality, interest, and budget.
                </p>

                {/* Section 1 */}
                <h2 id="christmas-gifts-for-parents" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  1. Christmas Gifts for Parents
                </h2>
                <p className="mb-3">
                  When shopping for parents, practical and thoughtful gifts are always a great choice. Consider something they can use regularly or enjoy together.
                </p>
                <ul className="list-disc list-inside space-y-1 mb-4 pl-2">
                  <li><strong>For Mom:</strong> Skincare sets, handbags, cozy loungewear, jewelry, or self-care hampers.</li>
                  <li><strong>For Dad:</strong> Smartwatches, grooming kits, wireless headphones, coffee machines, or wallets.</li>
                  <li><strong>For Both:</strong> Family photo frames, home appliances, comfortable bedding, or experience gifts.</li>
                </ul>

                {/* Section 2 */}
                <h2 id="christmas-gifts-for-partner" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  2. Christmas Gifts for Your Partner
                </h2>
                <p className="mb-5">
                  Make Christmas memorable with a gift that reflects your partner's personality and interests.
                </p>
                <p className="mb-5">
                  For her, consider personalized jewelry, fragrances, stylish handbags, beauty sets, or winter outfits. For him, explore sneakers, grooming kits, smartwatches, gaming accessories, or travel backpacks.
                </p>
                <p className="mb-5">
                  You could also plan a surprise date or weekend getaway to create memories beyond traditional presents.
                </p>

                {/* Section 3 */}
                <h2 id="christmas-gifts-for-kids" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  3. Christmas Gifts for Kids
                </h2>
                <p className="mb-3">
                  Christmas is all about excitement for children. Choose gifts that encourage creativity, learning, and play.
                </p>
                <ul className="list-disc list-inside space-y-1 mb-4 pl-2">
                  <li><strong>Toddlers:</strong> Soft toys, building blocks, and musical toys.</li>
                  <li><strong>Young children:</strong> Puzzles, storybooks, art kits, and board games.</li>
                  <li><strong>Older kids:</strong> LEGO sets, science kits, and sports equipment.</li>
                  <li><strong>Teenagers:</strong> Wireless headphones, sneakers, gaming accessories, and backpacks.</li>
                </ul>

                {/* Section 4 */}
                <h2 id="christmas-gifts-for-friends-coworkers" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  4. Christmas Gifts for Friends and Coworkers
                </h2>
                <p className="mb-5">
                  You don't need an expensive present to make someone feel special. Small, thoughtful gifts work wonderfully for friends and Secret Santa exchanges.
                </p>
                <p className="mb-5">
                  Some ideas include scented candles, personalized mugs, photo frames, coffee hampers, notebooks, desk organizers, reusable tumblers, and gift cards.
                </p>
                <p className="mb-5">
                  For friends who love sportswear and fashion, explore{" "}
                  <Link href="/stores/anta-promo-code" className="text-[#056bfa] hover:underline">ANTA promo codes and deals</Link>{" "}
                  for sneakers, athletic clothing, and activewear-inspired gifts.
                </p>

                {/* Section 5 */}
                <h2 id="christmas-gifts-for-tech-lovers" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  5. Christmas Gifts for Tech Lovers
                </h2>
                <p className="mb-5">
                  For gadget enthusiasts, practical technology can make an exciting Christmas surprise.
                </p>
                <p className="mb-5">
                  Consider wireless earbuds, Bluetooth speakers, smartwatches, portable chargers, gaming accessories, and smart home devices.
                </p>
                <p className="mb-5">
                  For outdoor enthusiasts who enjoy camping and road trips,{" "}
                  <Link href="/stores/jackery-promo-code" className="text-[#056bfa] hover:underline">Jackery promo codes and offers</Link>{" "}
                  are worth exploring when shopping for portable power stations and solar generators.
                </p>

                {/* Section 6 */}
                <h2 id="christmas-gifts-for-beauty-fashion" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  6. Christmas Gifts for Beauty and Fashion Lovers
                </h2>
                <p className="mb-5">
                  If someone on your list enjoys experimenting with fashion and beauty, consider skincare hampers, makeup palettes, fragrances, hair styling tools, winter sweaters, sneakers, or handbags.
                </p>
                <p className="mb-5">
                  Eyewear can also make a practical gift. Explore{" "}
                  <Link href="/stores/fytoo-discount-code" className="text-[#056bfa] hover:underline">FYTOO discount codes and offers</Link>{" "}
                  for someone who appreciates stylish prescription glasses and fashionable frames.
                </p>

                {/* Section 7 */}
                <h2 id="christmas-gifts-for-food-lovers" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  7. Christmas Gifts for Food Lovers
                </h2>
                <p className="mb-5">
                  For people who enjoy cooking or discovering new flavors, gourmet chocolate hampers, specialty coffee, baking kits, kitchen accessories, and meal subscriptions make thoughtful presents.
                </p>
                <p className="mb-5">
                  You can also explore{" "}
                  <Link href="/stores/factor75-discount-code" className="text-[#056bfa] hover:underline">Factor75 promo codes and meal offers</Link>{" "}
                  for someone who appreciates convenient, ready-to-enjoy meals.
                </p>

                {/* Section 8 */}
                <h2 id="christmas-gifts-for-experience-seekers" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  8. Christmas Gifts for Experience Seekers
                </h2>
                <p className="mb-5">
                  Not everyone wants another physical present. Some people would rather create memories. Consider concert tickets, cooking classes, spa experiences, weekend getaways, restaurant gift cards, or outdoor adventures.
                </p>

                {/* CTA Section */}
                <h2 className="flex items-center text-black font-extrabold text-2xl mt-12 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Make Christmas Shopping More Affordable with CouponsBit
                </h2>
                <p className="mb-5">
                  Shopping for multiple people can quickly stretch your holiday budget. Before completing your purchases, compare prices, check delivery dates, and look for available promo codes.
                </p>
                <p className="mb-5">
                  With <Link href="/stores" className="text-[#056bfa] hover:underline">CouponsBit</Link>, you can explore store offers, discount codes, and promotional deals across different shopping categories. Whether you're buying fashion, electronics, beauty products, or everyday essentials, an extra discount can make your Christmas shopping more rewarding.
                </p>
                <p className="mb-5">
                  After all, Christmas is about making people feel special, not spending the most money on their presents. Find something meaningful for everyone, shop smartly, and enjoy a festive season filled with thoughtful surprises.
                </p>
              </div>

              {/* Tags Section */}
              <div className="mt-12 flex flex-wrap items-center gap-2">
                <span className="text-[#6b7280] font-medium text-sm mr-1">Tags:</span>
                {[
                  "Christmas Gifts", "Holiday Shopping", "Gift Ideas", "Christmas 2026", "Shopping Tips", "CouponsBit"
                ].map((tag, i) => (
                  <span key={i} className="bg-[#f5f5f5] text-[#4b5563] text-[11px] font-medium rounded-full px-4 py-1.5 hover:bg-[#e8f6f8] hover:text-[#056bfa] transition-colors duration-300 cursor-pointer">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Share Section */}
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
                <button onClick={() => copyToClipboard(window.location.href)} className="bg-[#f5f5f5] text-[#374151] rounded-full px-[18px] py-[8px] font-bold text-[11px] flex items-center gap-2 hover:bg-[#e8f6f8] transition-all">
                  <LinkIcon className="w-3.5 h-3.5" /> Copy Link
                </button>
              </div>
            </article>

            {/* RIGHT SIDEBAR */}
            <aside className="w-full lg:w-[35%] h-fit">

              {/* Box 1: TOC */}
              <div className="bg-white rounded-2xl border border-[#f0f0f0] shadow-sm p-6 mb-5">
                <h4 className="text-black font-bold text-base mb-5 flex items-center gap-2">
                  <span>📋</span> Table of Contents
                </h4>
                <div className="space-y-1">
                  {sections.map((section, i) => (
                    <a
                      key={i}
                      href={`#${section.id}`}
                      className={`flex items-start gap-3 py-2.5 group ${i !== sections.length - 1 ? "border-b border-[#f5f5f5]" : ""}`}
                    >
                      <span className="text-[#056bfa] font-bold text-[11px] mt-1 shrink-0">{(i + 1).toString().padStart(2, "0")}</span>
                      <span className="text-gray-600 text-[13px] group-hover:text-[#056bfa] transition-colors leading-[1.4]">{section.title}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Box 2: Popular Stores */}
              <div className="bg-white rounded-2xl border border-[#f0f0f0] shadow-sm p-6">
                <h4 className="text-black font-bold text-base mb-5 flex items-center gap-2">
                  <span>🛍️</span> Popular Stores
                </h4>
                <div className="space-y-4">
                  {[
                    { name: "ANTA", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904710/anta-logo.webp", dealText: "Up To 60% OFF", href: "/stores/anta-promo-code" },
                    { name: "Jackery", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796904960/jackery-logo.webp", dealText: "Up To 52% OFF", href: "/stores/jackery-promo-code" },
                    { name: "FYTOO", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782114026/fytoo-logo_pp9aoo.webp", dealText: "Frames From $1", href: "/stores/fytoo-discount-code" },
                    { name: "Factor75", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787985753/factor-75-logo_qapctc.webp", dealText: "Up To 60% OFF", href: "/stores/factor75-discount-code" },
                    { name: "Nike", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1787050069/nike-logo_loaadj.webp", dealText: "Up To 60% OFF", href: "/stores/nike-discount-code" },
                    { name: "Gymshark", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1792648467/gymshark-logo_hvljlf.webp", dealText: "Up To 50% OFF", href: "/stores/gymshark-discount-code" },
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

            </aside>
          </div>
        </div>

        {/* Continue Reading Section */}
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
                  image: "https://res.cloudinary.com/zzlsqavg/image/upload/v1796370602/black-friday-2026-us-shopping-trends.webp",
                  date: "December 4, 2026",
                  readTime: "8 MIN READ",
                  title: "Black Friday 2026: US Shopping Trends and Insights",
                  desc: "Explore Black Friday 2026 US sales, popular shopping categories, AI-driven retail trends and changing consumer behaviour.",
                  href: "/blog/black-friday-2026-us-shopping-trends",
                },
                {
                  image: "https://res.cloudinary.com/couponsbit/image/upload/v1783077516/how-to-save-money-shopping-online_h5gv1z.webp",
                  date: "July 3, 2026",
                  readTime: "6 MIN READ",
                  title: "How to Save Money While Shopping Online in 2026",
                  desc: "Discover practical tips on how to save money online with coupon codes, seasonal sales, price comparisons, and smart shopping habits.",
                  href: "/blog/how-to-save-money-shopping-online",
                },
                {
                  image: "https://res.cloudinary.com/couponsbit/image/upload/v1787725876/upcoming-sales-2026_nqxs3z.webp",
                  date: "June 23, 2026",
                  readTime: "6 MIN READ",
                  title: "The Biggest U.S. Sales Coming Up in 2026",
                  desc: "Explore the ultimate guide to upcoming sales in 2026. Find the best coupon codes, promo offers, and major shopping dates to maximize your savings.",
                  href: "/blog/upcoming-sales-2026",
                },
              ].map((post, i) => (
                <Link
                  key={i}
                  href={post.href}
                  className="bg-white rounded-2xl border border-[#f0f0f0] shadow-sm overflow-hidden hover:shadow-lg hover:border-[#056bfa] transition-all duration-300 group flex flex-col"
                >
                  <div className="w-full h-[200px] shrink-0 relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      width={400}
                      height={200}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-2.5">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      <span className="text-gray-500 text-xs font-medium uppercase">{post.date}</span>
                      <span className="text-gray-300" aria-hidden="true">•</span>
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span className="text-gray-500 text-xs uppercase font-medium">{post.readTime}</span>
                    </div>
                    <h3 className="text-[#056bfa] font-extrabold text-lg leading-tight mb-2.5 group-hover:text-[#0451c4] transition-all line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                      {post.desc}
                    </p>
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
