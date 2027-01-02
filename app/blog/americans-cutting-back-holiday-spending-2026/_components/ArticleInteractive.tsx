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
    { id: "why-cutting-back", title: "Why Are Americans Cutting Back on Holiday Spending?" },
    { id: "smarter-shopping", title: "Are Americans Becoming Smarter About Shopping?" },
    { id: "practical-ways", title: "5 Practical Ways to Enjoy the Holidays Without Overspending" },
    { id: "couponsbit-landscape", title: "How CouponsBit Fits Into the Changing Shopping Landscape" },
    { id: "final-thoughts", title: "Final Thoughts" },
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
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#f0f0f0]">
          <div className="container mx-auto px-4 lg:px-0 max-w-7xl py-3 flex items-center gap-2">
            <Link href="/" className="text-[#056bfa] text-sm hover:underline">Home</Link>
            <ChevronRight className="w-[14px] h-[14px] text-gray-400" />
            <Link href="/blog" className="text-[#056bfa] text-sm hover:underline">Blog</Link>
            <ChevronRight className="w-[14px] h-[14px] text-gray-400" />
            <span className="text-gray-700 text-sm font-medium truncate max-w-[200px]">Americans Cutting Back Holiday Spending</span>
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
                    <span className="text-gray-500 text-[11px]">6 min read</span>
                  </div>
                  <div className="flex items-center gap-1.5 grayscale opacity-60">
                    <Calendar className="w-[13px] h-[13px] text-gray-500" />
                    <span className="text-gray-500 text-[11px]">December 28, 2026</span>
                  </div>
                </div>
                <h1 className="text-black font-extrabold text-3xl md:text-4xl leading-tight mb-6">
                  Why Are Americans Cutting Back on Holiday Spending in 2026?
                </h1>

                <div className="rounded-2xl overflow-hidden w-full h-[220px] md:h-[420px]">
                  <img
                    src="https://res.cloudinary.com/zzlsqavg/image/upload/v1798461821/americans-cutting-back-holiday-spending-2026.webp"
                    alt="Americans cutting back on holiday spending in 2026 – rising costs and saving tips"
                    width={800}
                    height={420}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-gray-400 text-[11px] text-center italic mt-2">
                  Rising prices are encouraging Americans to rethink holiday spending habits in 2026
                </p>

                <div className="mt-8 mb-8 border-l-4 border-[#056bfa] bg-[#e8f6f8] rounded-r-2xl p-5 md:p-6">
                  <p className="text-[#056bfa] font-medium text-lg italic leading-relaxed">
                    &ldquo;85% of Americans say recent price increases are affecting their household finances this holiday season.&rdquo;
                  </p>
                </div>
              </header>

              {/* Article Body */}
              <div className="text-[#4b5563] text-base leading-[1.8] font-inter">
                <p className="mb-5">
                  The holiday season is usually associated with travelling, exchanging gifts, hosting family gatherings and enjoying a little time away from everyday routines. However, for many Americans, celebrating this year has come with a financial reality check. Rising prices, expensive travel and higher everyday expenses are making people reconsider how much they spend on holiday plans.
                </p>
                <p className="mb-5">
                  According to a December 2026{" "}
                  <a href="https://www.ipsos.com/en-us/two-five-americans-say-it-harder-afford-gifts-holiday-season" target="_blank" rel="noopener noreferrer nofollow" className="text-[#056bfa] hover:underline">Ipsos poll</a>,
                  {" "}85% of Americans say recent price increases are affecting their household finances. The survey also found that 40% are finding it harder to afford the gifts they want to give, while 31% say the same about holiday food.
                </p>
                <p className="mb-5">
                  Travel plans are changing too. Nearly two-thirds (64%) of Americans plan to stay home rather than travel this holiday season. Others are choosing to drive instead of flying or stay with family instead of booking hotels.
                </p>
                <p className="mb-5">
                  These changes point towards a growing shift in consumer behaviour: people still want to enjoy the holidays, but they are becoming more careful about where their money goes.
                </p>

                {/* Section 1 */}
                <h2 id="why-cutting-back" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Why Are Americans Cutting Back on Holiday Spending?
                </h2>
                <p className="mb-5">
                  Holiday expenses can quickly add up. Between airfare, accommodation, gifts, festive meals, decorations and social gatherings, even a modest celebration can put pressure on a household budget.
                </p>
                <p className="mb-5">
                  Travel is one of the areas where consumers are making noticeable adjustments. Higher airfares and fuel costs are encouraging people to reconsider long-distance trips, travel on less expensive dates or choose more affordable accommodation.
                </p>
                <p className="mb-5">
                  For those who still want to travel, comparing booking platforms can help identify better-value options. Travellers can explore{" "}
                  <Link href="/stores/expedia-discount-code" className="text-[#056bfa] hover:underline">Expedia travel deals</Link>
                  {" "}and{" "}
                  <Link href="/stores/agoda-discount-code" className="text-[#056bfa] hover:underline">Agoda hotel offers</Link>
                  {" "}when comparing accommodation and travel options. Those interested in resort-style stays can also consider{" "}
                  <Link href="/stores/redweek-promo-code" className="text-[#056bfa] hover:underline">RedWeek vacation rental deals</Link>,
                  {" "}which connect travellers with timeshare owners offering unused vacation reservations.
                </p>
                <p className="mb-5">
                  Gift shopping is another challenge. With everyday essentials already taking up a significant portion of household budgets, buying presents for friends and family can become an additional financial commitment. Some shoppers are responding by reducing their gift budgets, comparing prices more carefully and looking for better deals before making purchases.
                </p>

                {/* Section 2 */}
                <h2 id="smarter-shopping" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Are Americans Becoming Smarter About Shopping?
                </h2>
                <p className="mb-5">
                  The growing focus on affordability is also changing how Americans approach shopping. Instead of making purchases immediately, consumers are increasingly comparing prices, checking promotional offers and looking for opportunities to save.
                </p>
                <p className="mb-5">
                  NerdWallet&apos;s{" "}
                  <a href="https://www.nerdwallet.com/credit-cards/studies/holiday-spending-report" target="_blank" rel="noopener noreferrer nofollow" className="text-[#056bfa] hover:underline">2026 Holiday Spending Report</a>
                  {" "}highlights this trend. According to the report, 42% of holiday spenders plan to use coupons or coupon codes, while 41% intend to shop sales to reduce their holiday expenses.
                </p>
                <p className="mb-5">
                  This shows that discounts and promotional offers are becoming an important part of the shopping process. Consumers are not necessarily avoiding purchases altogether; they are looking for ways to get better value from the money they spend.
                </p>
                <p className="mb-5">
                  For online shoppers, checking available coupon codes before completing an order can be a simple way to identify additional savings. Comparing retailer offers and checking discount eligibility can help shoppers make more informed purchasing decisions. For example, those shopping for clothing, accessories or home essentials can explore{" "}
                  <Link href="/stores/kohls-coupon-code" className="text-[#056bfa] hover:underline">Kohl&apos;s promotional offers</Link>
                  {" "}before completing their purchases.
                </p>

                {/* Section 3 */}
                <h2 id="practical-ways" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  5 Practical Ways to Enjoy the Holidays Without Overspending
                </h2>
                <p className="mb-5">
                  Saving money does not have to mean giving up celebrations or compromising on everything you enjoy. A few thoughtful decisions can make holiday spending easier to manage.
                </p>

                <h3 className="text-black font-bold text-xl mt-6 mb-3">1. Set a Realistic Holiday Budget</h3>
                <p className="mb-5">
                  Start by deciding how much you can comfortably spend on gifts, travel, food and entertainment. Divide your budget into individual categories and try to stay within those limits. Having a clear spending plan can help prevent unnecessary purchases and last-minute financial stress.
                </p>

                <h3 className="text-black font-bold text-xl mt-6 mb-3">2. Compare Prices Before Making Purchases</h3>
                <p className="mb-5">
                  Avoid buying the first product you come across. Compare prices across different retailers, check product specifications and look for seasonal promotions. A little research can help you find better value without compromising on quality.
                </p>

                <h3 className="text-black font-bold text-xl mt-6 mb-3">3. Look for Coupon Codes and Promotional Offers</h3>
                <p className="mb-5">
                  Before completing an online purchase, check whether a coupon code or promotional discount is available. From clothing and electronics to beauty products and travel bookings, promotional offers can help reduce eligible purchase costs.
                </p>
                <p className="mb-5">
                  However, always review the terms and conditions, minimum spending requirements and offer validity before applying a discount. A genuine saving comes from purchasing something you need at a better price, not spending more just to qualify for an offer.
                </p>

                <h3 className="text-black font-bold text-xl mt-6 mb-3">4. Plan Travel in Advance</h3>
                <p className="mb-5">
                  If travelling is part of your holiday plans, compare different travel dates and booking options. Consider travelling during less expensive periods, exploring alternative routes or sharing accommodation with family and friends. Booking decisions made with enough research can help keep travel expenses under control.
                </p>

                <h3 className="text-black font-bold text-xl mt-6 mb-3">5. Avoid Impulse Buying During Sales</h3>
                <p className="mb-5">
                  A big discount does not automatically make something a worthwhile purchase. Before adding an item to your cart, consider whether you actually need it and whether the discounted price offers genuine value. Make a shopping list and prioritise planned purchases instead of buying products simply because they are on sale.
                </p>

                {/* Section 4 */}
                <h2 id="couponsbit-landscape" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  How CouponsBit Fits Into the Changing Shopping Landscape
                </h2>
                <p className="mb-5">
                  As consumers become more conscious of their spending, finding ways to save on everyday and seasonal purchases is becoming increasingly important.
                </p>
                <p className="mb-5">
                  Coupon and deal platforms can play a useful role in this changing shopping landscape by helping consumers discover available promotional offers across different brands and categories. Whether someone is updating their wardrobe, purchasing gifts, shopping for electronics or planning a trip, checking available discounts can be a useful step before making a purchase.
                </p>
                <p className="mb-5">
                  CouponsBit helps shoppers discover coupon codes, promotional offers and deals from various retailers, giving them another resource to consider when comparing prices and planning their purchases.
                </p>
                <p className="mb-5">
                  The idea is simple: shoppers should be able to explore available offers, compare their options and make more informed buying decisions. While discounts cannot eliminate rising living costs, they can help consumers make their shopping budgets go further when used thoughtfully.
                </p>

                {/* Final Thoughts */}
                <h2 id="final-thoughts" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Final Thoughts
                </h2>
                <p className="mb-5">
                  The rising cost of holidays is encouraging Americans to rethink traditional spending habits. From reconsidering travel plans to setting smaller gift budgets, consumers are finding practical ways to celebrate without putting unnecessary pressure on their finances.
                </p>
                <p className="mb-5">
                  However, enjoying the holidays does not have to come at the expense of financial comfort. Planning ahead, comparing prices, avoiding impulse purchases and making use of available coupon codes can all contribute to a more thoughtful shopping experience.
                </p>
                <p className="mb-5">
                  As the way people shop continues to evolve, saving money is becoming less of an afterthought and more of a part of the buying process. Sometimes, a little research before checkout can make a meaningful difference.
                </p>
              </div>

              {/* Tags */}
              <div className="mt-12 flex flex-wrap items-center gap-2">
                <span className="text-[#6b7280] font-medium text-sm mr-1">Tags:</span>
                {[
                  "Holiday Spending", "Americans Saving Money", "Holiday Shopping Tips", "Coupon Codes", "CouponsBit"
                ].map((tag, i) => (
                  <span key={i} className="bg-[#f5f5f5] text-[#4b5563] text-[11px] font-medium rounded-full px-4 py-1.5 hover:bg-[#e8f6f8] hover:text-[#056bfa] transition-colors duration-300 cursor-pointer">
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
                <button onClick={() => copyToClipboard(window.location.href)} className="bg-[#f5f5f5] text-[#374151] rounded-full px-[18px] py-[8px] font-bold text-[11px] flex items-center gap-2 hover:bg-[#e8f6f8] transition-all">
                  <LinkIcon className="w-3.5 h-3.5" /> Copy Link
                </button>
              </div>
            </article>

            {/* RIGHT SIDEBAR */}
            <aside className="w-full lg:w-[35%] h-fit">

              {/* TOC */}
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

              {/* Popular Stores */}
              <div className="bg-white rounded-2xl border border-[#f0f0f0] shadow-sm p-6">
                <h4 className="text-black font-bold text-base mb-5 flex items-center gap-2">
                  <span>🛍️</span> Popular Stores
                </h4>
                <div className="space-y-4">
                  {[
                    { name: "Amazon", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1781775923/amazon-coupon-code_kvl7wq.webp", dealText: "Latest Amazon Deals", href: "/stores/amazon-discount-code" },
                    { name: "Expedia", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1783502778/Expedia-coupon-code_k8dosy.jpg", dealText: "Save on Travel", href: "/stores/expedia-discount-code" },
                    { name: "Agoda", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1782892785/agoda-coupon-code_abuhau.jpg", dealText: "Hotel Deals", href: "/stores/agoda-discount-code" },
                    { name: "RedWeek", logo: "https://res.cloudinary.com/zzlsqavg/image/upload/v1797330318/redweek-logo.webp", dealText: "Vacation Rentals", href: "/stores/redweek-promo-code" },
                    { name: "Kohl's", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1789994531/kohls-logo_pijwvs.webp", dealText: "Up to 40% OFF", href: "/stores/kohls-coupon-code" },
                    { name: "Driffle", logo: "https://res.cloudinary.com/couponsbit/image/upload/v1781775923/driffle-coupon-code_n2upgl.webp", dealText: "Up to 95% OFF", href: "/stores/driffle-discount-code" },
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
                  image: "https://res.cloudinary.com/couponsbit/image/upload/v1783077516/how-to-save-money-shopping-online_h5gv1z.webp",
                  date: "July 3, 2026",
                  readTime: "6 MIN READ",
                  title: "How to Save Money While Shopping Online in 2026",
                  desc: "Learn how to save money online in 2026 with proven shopping tips, coupon strategies, cashback tricks, and exclusive deals from CouponsBit.",
                  href: "/blog/how-to-save-money-shopping-online",
                },
                {
                  image: "https://res.cloudinary.com/couponsbit/image/upload/v1782215435/couponsbit-shopping-savings-guide_ihevvt.webp",
                  date: "June 23, 2026",
                  readTime: "8 MIN READ",
                  title: "What Is CouponsBit? Why Smart Shoppers Use It",
                  desc: "Online shopping has transformed the way we buy everything from clothing and electronics to travel and software.",
                  href: "/blog/couponsbit-shopping-savings-guide",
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
