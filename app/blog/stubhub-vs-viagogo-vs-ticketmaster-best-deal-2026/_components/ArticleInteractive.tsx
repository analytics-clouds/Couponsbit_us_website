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
    { id: "how-each-platform-works", title: "How Each Platform Works" },
    { id: "fee-breakdown", title: "Fee Breakdown: What You Actually Pay" },
    { id: "buyer-protection", title: "Buyer Protection" },
    { id: "inventory", title: "Inventory: Who Has More Tickets?" },
    { id: "comparison-table", title: "Quick Comparison Table" },
    { id: "when-to-use-stubhub", title: "When to Use StubHub" },
    { id: "when-to-use-viagogo", title: "When to Use Viagogo" },
    { id: "when-to-use-ticketmaster", title: "When to Use Ticketmaster" },
    { id: "how-to-save", title: "How to Save Money on Any Platform" },
    { id: "final-verdict", title: "Final Verdict" },
    { id: "faqs", title: "Frequently Asked Questions" },
  ];

  const faqs = [
    {
      q: "Is StubHub or Viagogo safer to buy from?",
      a: "Both are legitimate platforms with published buyer guarantees. StubHub's FanProtect Guarantee has been in place since 2006 and is widely regarded as the industry standard for resale ticket protection. Viagogo offers a similar guarantee. The key rule with either platform: only buy through the official website or app — never through a third-party link claiming to be affiliated with these platforms.",
    },
    {
      q: "Why are StubHub fees so high?",
      a: "StubHub's fees cover authentication, guaranteed delivery, and the FanProtect Guarantee — including the cost of making things right when something goes wrong. The fees are higher than Ticketmaster's because StubHub operates a resale marketplace with significantly higher risk management costs than a primary seller.",
    },
    {
      q: "Can I use a promo code on StubHub?",
      a: "Yes. StubHub periodically offers promo codes that apply a discount at checkout. You can find currently active StubHub discount codes at CouponsBit — always check before completing your purchase.",
    },
    {
      q: "Can I use a promo code on Viagogo?",
      a: "Yes. Viagogo promo codes are available for certain events and time periods. Check the latest Viagogo discount codes at CouponsBit before you buy.",
    },
    {
      q: "Are StubHub and Viagogo the same company?",
      a: "They operate under the same parent company — StubHub handles North America and Viagogo handles international markets. While the brands are separate with different interfaces, fee structures, and regional inventory, they share ownership and some underlying infrastructure.",
    },
    {
      q: "Which platform is best for NFL tickets?",
      a: "For NFL tickets in the US, StubHub is generally the best resale option — it has the deepest NFL inventory, strong seat selection tools, and the FanProtect Guarantee. Check for a StubHub promo code before checkout to lower your total.",
    },
    {
      q: "What happens if my event gets canceled?",
      a: "StubHub: Full refund under FanProtect for canceled events. Viagogo: Buyer guarantee covers canceled events — refund or replacement tickets. Ticketmaster: Full refund for canceled events on primary tickets; resale refund policy varies.",
    },
    {
      q: "Is Ticketmaster cheaper than StubHub?",
      a: "For primary tickets (bought at original face value when events first go on sale), yes — Ticketmaster typically charges lower fees (~19%) compared to StubHub (~20–28%). However, once an event sells out on Ticketmaster, you're looking at resale options only, where StubHub and Viagogo take over.",
    },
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
            <span className="text-gray-700 text-sm font-medium truncate max-w-[200px]">StubHub vs Viagogo vs Ticketmaster</span>
          </div>
        </div>

        <div className="container mx-auto px-4 lg:px-0 max-w-7xl py-10">
          <div className="flex flex-col lg:flex-row gap-10">

            {/* LEFT COLUMN */}
            <article className="w-full lg:w-[65%]">
              <header className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-[#e8f6f8] text-[#0344b0] rounded-full text-[10px] font-bold px-3.5 py-1 tracking-wider uppercase">COUPON GUIDES</span>
                  <div className="flex items-center gap-1.5 grayscale opacity-60">
                    <Clock className="w-[13px] h-[13px] text-gray-500" />
                    <span className="text-gray-500 text-[11px]">10 min read</span>
                  </div>
                  <div className="flex items-center gap-1.5 grayscale opacity-60">
                    <Calendar className="w-[13px] h-[13px] text-gray-500" />
                    <span className="text-gray-500 text-[11px]">December 3, 2026</span>
                  </div>
                </div>

                <h1 className="text-black font-extrabold text-3xl md:text-4xl leading-tight mb-6">
                  StubHub vs Viagogo vs Ticketmaster: Which Site Gives You the Best Deal in 2026?
                </h1>

                <div className="rounded-2xl overflow-hidden w-full h-[220px] md:h-[420px]">
                  <img
                    src="https://res.cloudinary.com/zzlsqavg/image/upload/v1796290800/StubHub_vs_Viagogo_vs_Ticketmaster_Deals.webp"
                    alt="StubHub vs Viagogo vs Ticketmaster: Best Deal in 2026?"
                    width={800}
                    height={420}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-gray-400 text-[11px] text-center italic mt-2">
                  Comparing StubHub, Viagogo and Ticketmaster on fees, buyer protection, and inventory for 2026
                </p>

                <div className="mt-6 mb-4 text-gray-500 text-sm">
                  <strong>By Sarah Mitchell</strong> | Deals &amp; Live Events Writer | Updated: December 2026
                </div>

                <div className="mt-6 mb-8 border-l-4 border-[#056bfa] bg-[#e8f6f8] rounded-r-2xl p-5 md:p-6">
                  <p className="text-[#056bfa] font-medium text-lg italic leading-relaxed">
                    "The smartest move? Check all three platforms, compare the all-in price (ticket + fees), and use a promo code from CouponsBit to bring that final number down."
                  </p>
                </div>
              </header>

              {/* Article Body */}
              <div className="text-[#4b5563] text-base leading-[1.8]">

                <p className="mb-5">
                  You've found the perfect event — maybe it's an NFL playoff game, a sold-out concert, or a major sports championship. Now comes the hard part: figuring out <strong>where to actually buy the tickets</strong> without getting slammed by hidden fees or overpaying by hundreds of dollars.
                </p>
                <p className="mb-5">
                  Three names dominate the conversation: <strong>StubHub</strong>, <strong>Viagogo</strong>, and <strong>Ticketmaster</strong>. Each one works differently, charges differently, and serves different types of buyers.
                </p>
                <p className="mb-5">
                  This guide breaks it all down in plain English — fees, buyer protection, inventory, and when to use which platform — so you can walk into checkout with confidence.
                </p>

                <div className="bg-[#e8f6f8] border-l-4 border-[#056bfa] rounded-r-2xl p-4 md:p-5 mb-8">
                  <p className="text-[#4b5563] text-sm">
                    <strong>Quick tip:</strong> Before you buy anywhere, check if a{" "}
                    <Link href="/stores/stubhub-discount-code" className="text-[#056bfa] font-bold hover:underline">StubHub discount code</Link>
                    {" "}or{" "}
                    <Link href="/stores/viagogo-discount-code" className="text-[#056bfa] font-bold hover:underline">Viagogo promo code</Link>
                    {" "}is available at CouponsBit. Even a small percentage off adds up fast on expensive tickets.
                  </p>
                </div>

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
                <h2 id="how-each-platform-works" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  How Each Platform Works
                </h2>
                <p className="mb-5">
                  Before we get into fees and comparisons, it helps to understand what each site actually <em>is</em> — because they're not all the same type of marketplace.
                </p>

                <h3 className="text-black font-extrabold text-xl mt-6 mb-3">StubHub — The Resale Marketplace</h3>
                <p className="mb-5">
                  StubHub is a <strong>secondary ticket marketplace</strong>. That means it doesn't sell tickets directly — instead, fans who already have tickets list them for resale, and other fans buy them. StubHub acts as the middleman, handling payment and delivery.
                </p>
                <p className="mb-5">
                  Founded in 2000, StubHub is one of the oldest and most trusted names in ticket resale. It operates primarily in <strong>North America</strong> and lists millions of tickets across sports, concerts, theater, comedy, and more.
                </p>
                <p className="mb-5">
                  One important distinction: <strong>StubHub is the authorized secondary marketplace for major events</strong> including the FIFA World Cup 2026, which gives it a unique layer of legitimacy compared to other resale platforms.
                </p>

                <h3 className="text-black font-extrabold text-xl mt-6 mb-3">Viagogo — The Global Alternative</h3>
                <p className="mb-5">
                  Viagogo operates on the same resale model as StubHub — sellers list tickets, buyers purchase them — but its reach is <strong>global</strong>. While StubHub dominates North America, Viagogo is the go-to platform for international fans buying tickets to events worldwide.
                </p>
                <p className="mb-5">
                  Here's something most people don't know: <strong>StubHub and Viagogo are sister brands</strong> owned by the same parent company. StubHub handles North America; Viagogo handles international markets. So when you're comparing them, you're really comparing two arms of the same business — just with different fee structures and regional strengths.
                </p>

                <h3 className="text-black font-extrabold text-xl mt-6 mb-3">Ticketmaster — The Primary Seller</h3>
                <p className="mb-5">
                  Ticketmaster is fundamentally different from the other two. It's a <strong>primary ticket seller</strong>, meaning it sells tickets directly on behalf of venues, artists, and sports teams. When an artist announces a tour, most shows go on sale through Ticketmaster first.
                </p>
                <p className="mb-5">
                  Ticketmaster also has a resale section, but its bread and butter is <strong>face value tickets</strong> sold at the original price set by the event organizer — before any secondary market markup.
                </p>

                {/* Section 2 */}
                <h2 id="fee-breakdown" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Fee Breakdown: What You Actually Pay
                </h2>
                <p className="mb-5">This is the section that matters most. Let's talk real numbers.</p>

                <h3 className="text-black font-extrabold text-xl mt-6 mb-3">StubHub Fees</h3>
                <p className="mb-4">
                  StubHub charges <strong>buyer fees of approximately 20% to 28%</strong> of the ticket price, depending on the event and demand. These fees are added at checkout on top of the listed ticket price.
                </p>
                <div className="overflow-x-auto mb-5">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#056bfa] text-white">
                        <th className="p-3 font-bold">Ticket Price</th>
                        <th className="p-3 font-bold">Approx. StubHub Fees (28%)</th>
                        <th className="p-3 font-bold">Total You Pay</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-700">
                      <tr className="border-b border-gray-200"><td className="p-3">$50</td><td className="p-3">$14</td><td className="p-3 font-bold">$64</td></tr>
                      <tr className="border-b border-gray-200 bg-gray-50"><td className="p-3">$100</td><td className="p-3">$28</td><td className="p-3 font-bold">$128</td></tr>
                      <tr className="border-b border-gray-200"><td className="p-3">$250</td><td className="p-3">$70</td><td className="p-3 font-bold">$320</td></tr>
                      <tr className="bg-gray-50"><td className="p-3">$500</td><td className="p-3">$140</td><td className="p-3 font-bold">$640</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="mb-5">
                  The good news: StubHub now shows fees more clearly during checkout after FTC pressure in 2026 for greater pricing transparency.
                </p>
                <p className="mb-5">
                  <strong>Seller fees</strong> on StubHub are around <strong>10%</strong> of the final sale price.
                </p>

                <h3 className="text-black font-extrabold text-xl mt-6 mb-3">Viagogo Fees</h3>
                <p className="mb-4">
                  Viagogo's buyer fees are similar to StubHub's — typically ranging from <strong>25% to 30%</strong> or more, depending on the event, timing, and location. Because Viagogo operates internationally and in multiple currencies, fees can appear higher when exchange rates are factored in.
                </p>
                <div className="overflow-x-auto mb-5">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#056bfa] text-white">
                        <th className="p-3 font-bold">Ticket Price</th>
                        <th className="p-3 font-bold">Approx. Viagogo Fees (27%)</th>
                        <th className="p-3 font-bold">Total You Pay</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-700">
                      <tr className="border-b border-gray-200"><td className="p-3">$50</td><td className="p-3">$13.50</td><td className="p-3 font-bold">$63.50</td></tr>
                      <tr className="border-b border-gray-200 bg-gray-50"><td className="p-3">$100</td><td className="p-3">$27</td><td className="p-3 font-bold">$127</td></tr>
                      <tr className="border-b border-gray-200"><td className="p-3">$250</td><td className="p-3">$67.50</td><td className="p-3 font-bold">$317.50</td></tr>
                      <tr className="bg-gray-50"><td className="p-3">$500</td><td className="p-3">$135</td><td className="p-3 font-bold">$635</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="bg-[#e8f6f8] border-l-4 border-[#056bfa] rounded-r-2xl p-4 mb-5">
                  <p className="text-[#4b5563] text-sm">
                    <strong>Important:</strong> Viagogo shows the full price — including all fees — on the Review and Buy page before you complete your purchase. Always check that final total before clicking confirm.
                  </p>
                </div>

                <h3 className="text-black font-extrabold text-xl mt-6 mb-3">Ticketmaster Fees</h3>
                <p className="mb-4">
                  Ticketmaster charges lower buyer fees on average — typically around <strong>19% to 22%</strong> of the ticket price for primary sales. Because Ticketmaster sells directly on behalf of event organizers, there's no additional seller markup baked into the listed price.
                </p>
                <div className="overflow-x-auto mb-5">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#056bfa] text-white">
                        <th className="p-3 font-bold">Ticket Price</th>
                        <th className="p-3 font-bold">Approx. Ticketmaster Fees (19%)</th>
                        <th className="p-3 font-bold">Total You Pay</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-700">
                      <tr className="border-b border-gray-200"><td className="p-3">$50</td><td className="p-3">$9.50</td><td className="p-3 font-bold">$59.50</td></tr>
                      <tr className="border-b border-gray-200 bg-gray-50"><td className="p-3">$100</td><td className="p-3">$19</td><td className="p-3 font-bold">$119</td></tr>
                      <tr className="border-b border-gray-200"><td className="p-3">$250</td><td className="p-3">$47.50</td><td className="p-3 font-bold">$297.50</td></tr>
                      <tr className="bg-gray-50"><td className="p-3">$500</td><td className="p-3">$95</td><td className="p-3 font-bold">$595</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="mb-5">
                  <strong>Bottom line on fees:</strong> Ticketmaster wins on fees — but only when tickets are still available at face value. For sold-out shows, you're forced onto resale platforms like StubHub or Viagogo, where fees are higher.
                </p>

                {/* Section 3 */}
                <h2 id="buyer-protection" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Buyer Protection: Which Guarantee Is Strongest?
                </h2>
                <p className="mb-5">
                  Buying resale tickets online always carries some risk — fake tickets, wrong seats, non-delivery. Here's how each platform protects you.
                </p>

                <h3 className="text-black font-extrabold text-xl mt-6 mb-3">StubHub: FanProtect Guarantee ✅</h3>
                <p className="mb-4">
                  StubHub's <strong>FanProtect Guarantee</strong> has been in place since 2006 — it was actually the <strong>first ticket buyer guarantee in the industry</strong>. It covers every order placed on StubHub's site or app.
                </p>
                <p className="mb-3">What it promises:</p>
                <ul className="list-disc list-inside space-y-1 mb-5 pl-2">
                  <li>Your tickets will be valid for entry</li>
                  <li>You'll receive tickets in time for the event</li>
                  <li>If something goes wrong, StubHub will find comparable replacement tickets or issue a full refund</li>
                </ul>
                <p className="mb-5">This is a strong, well-established guarantee backed by real customer service.</p>

                <h3 className="text-black font-extrabold text-xl mt-6 mb-3">Viagogo: Viagogo Guarantee ✅</h3>
                <p className="mb-5">
                  Viagogo offers its own buyer guarantee covering delivery and validity. If your tickets are invalid or not delivered on time, Viagogo commits to either replacing them or refunding your purchase.
                </p>
                <p className="mb-5">
                  Since StubHub and Viagogo are sister brands, the underlying guarantee infrastructure is similar — but always read the specific terms for your purchase, as conditions vary by country and event type.
                </p>

                <h3 className="text-black font-extrabold text-xl mt-6 mb-3">Ticketmaster: Official Ticket Guarantee ✅</h3>
                <p className="mb-5">
                  When you buy primary tickets through Ticketmaster, the risk is significantly lower — you're buying directly from the official source, so fake tickets are essentially not a concern. Ticketmaster's guarantee covers canceled events (full refund) and in some cases rescheduled events.
                </p>
                <p className="mb-5">
                  For resale tickets bought through Ticketmaster's resale section, a separate buyer guarantee applies.
                </p>
                <div className="bg-[#e8f6f8] border-l-4 border-[#056bfa] rounded-r-2xl p-4 mb-5">
                  <p className="text-[#4b5563] text-sm">
                    <strong>Winner on buyer protection:</strong> All three offer solid guarantees. StubHub's FanProtect is the most established and battle-tested on the resale side. Ticketmaster carries the least risk overall for primary tickets.
                  </p>
                </div>

                {/* Section 4 */}
                <h2 id="inventory" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Inventory: Who Has More Tickets?
                </h2>

                <h3 className="text-black font-extrabold text-xl mt-6 mb-3">StubHub</h3>
                <p className="mb-5">
                  StubHub lists <strong>millions of tickets</strong> to events across more than 90 countries. Its North American inventory is unmatched for major US sports leagues (NFL, NBA, NHL, MLB), top concerts, and theater. If you're in the US looking for event tickets, StubHub almost certainly has what you need — even for sold-out shows.
                </p>

                <h3 className="text-black font-extrabold text-xl mt-6 mb-3">Viagogo</h3>
                <p className="mb-5">
                  Viagogo's inventory is equally massive but skewed toward <strong>international events</strong>. It's the stronger option if you're buying tickets to events outside North America — European soccer, international music festivals, global sports championships. For US-based events, inventory overlaps heavily with StubHub.
                </p>

                <h3 className="text-black font-extrabold text-xl mt-6 mb-3">Ticketmaster</h3>
                <p className="mb-5">
                  Ticketmaster's primary inventory is event-specific — it only lists tickets for events where it holds the official sales contract. For many major US concerts and sports events, it's the first and only place to buy at face value. However, once events sell out on the primary market, you'll find nothing here and need to move to StubHub or Viagogo.
                </p>

                {/* Section 5 */}
                <h2 id="comparison-table" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Quick Comparison Table
                </h2>
                <div className="overflow-x-auto mb-8">
                  <table className="w-full text-left border-collapse text-sm min-w-[600px]">
                    <thead>
                      <tr className="bg-[#056bfa] text-white">
                        <th className="p-3 font-bold">Feature</th>
                        <th className="p-3 font-bold">StubHub</th>
                        <th className="p-3 font-bold">Viagogo</th>
                        <th className="p-3 font-bold">Ticketmaster</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-700">
                      {[
                        ["Market Type", "Secondary resale", "Secondary resale", "Primary + some resale"],
                        ["Typical Buyer Fees", "~20–28%", "~25–30%", "~19–22%"],
                        ["Best Region", "North America", "International", "North America (primary)"],
                        ["Buyer Guarantee", "FanProtect ✅", "Viagogo Guarantee ✅", "Official Guarantee ✅"],
                        ["Sold-Out Events", "✅ Strong", "✅ Strong", "❌ Limited"],
                        ["Face Value Tickets", "❌ Resale only", "❌ Resale only", "✅ Yes"],
                        ["Last-Minute Tickets", "✅ Excellent", "✅ Good", "⚠️ Limited"],
                        ["International Events", "⚠️ Limited", "✅ Excellent", "⚠️ Limited"],
                        ["Promo Codes Available", "✅ Yes", "✅ Yes", "⚠️ Rarely"],
                        ["FIFA World Cup 2026 Partner", "✅ Official", "❌", "❌"],
                      ].map(([feature, a, b, c], i) => (
                        <tr key={i} className={cn("border-b border-gray-200", i % 2 === 1 && "bg-gray-50")}>
                          <td className="p-3 font-bold text-black">{feature}</td>
                          <td className="p-3">{a}</td>
                          <td className="p-3">{b}</td>
                          <td className="p-3">{c}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Section 6 */}
                <h2 id="when-to-use-stubhub" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  When to Use StubHub
                </h2>
                <p className="mb-3 font-bold text-black">Choose StubHub when:</p>
                <ul className="space-y-2 mb-5 pl-2">
                  {[
                    "The event is sold out everywhere else",
                    "You want specific seats or sections — StubHub's seat maps and filters are excellent",
                    "You're buying NFL, NBA, MLB, or NHL tickets in the US",
                    "You want last-minute tickets — inventory often grows closer to event day as sellers drop prices",
                    "You need a strong, proven buyer guarantee on resale tickets",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-green-500 font-bold mt-0.5">✅</span>
                      <span>{item}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 font-bold mt-0.5">✅</span>
                    <span>You have a <Link href="/stores/stubhub-discount-code" className="text-[#056bfa] font-bold hover:underline">StubHub discount code</Link> that cuts into those fees</span>
                  </li>
                </ul>
                <div className="bg-[#e8f6f8] border-l-4 border-[#056bfa] rounded-r-2xl p-4 mb-5">
                  <p className="text-[#4b5563] text-sm">
                    <strong>Pro tip:</strong> Ticket prices on StubHub often <em>drop</em> in the days right before an event as sellers get anxious about unsold inventory. If you're flexible on timing, waiting can save you significantly.
                  </p>
                </div>

                {/* Section 7 */}
                <h2 id="when-to-use-viagogo" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  When to Use Viagogo
                </h2>
                <p className="mb-3 font-bold text-black">Choose Viagogo when:</p>
                <ul className="space-y-2 mb-5 pl-2">
                  {[
                    "You're buying tickets to events outside North America — European soccer, international concerts, global sports",
                    "You need multi-currency support — Viagogo operates in dozens of currencies",
                    "You're an international fan buying tickets to a US event and want an international-friendly checkout experience",
                    "StubHub doesn't have the specific listing you need",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-green-500 font-bold mt-0.5">✅</span>
                      <span>{item}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 font-bold mt-0.5">✅</span>
                    <span>You have a <Link href="/stores/viagogo-discount-code" className="text-[#056bfa] font-bold hover:underline">Viagogo promo code</Link> to offset the fees</span>
                  </li>
                </ul>
                <div className="bg-[#e8f6f8] border-l-4 border-[#056bfa] rounded-r-2xl p-4 mb-5">
                  <p className="text-[#4b5563] text-sm">
                    <strong>Heads up:</strong> Viagogo has faced regulatory scrutiny in some countries for pricing transparency. Always confirm the full total on the Review and Buy page before completing your purchase — that's where all fees are shown.
                  </p>
                </div>

                {/* Section 8 */}
                <h2 id="when-to-use-ticketmaster" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  When to Use Ticketmaster
                </h2>
                <p className="mb-3 font-bold text-black">Choose Ticketmaster when:</p>
                <ul className="space-y-2 mb-5 pl-2">
                  {[
                    "Tickets just went on sale for an upcoming event — this is when face value inventory is available",
                    "You want lower fees — Ticketmaster's ~19% is typically below StubHub and Viagogo",
                    "You're buying tickets for an event where Ticketmaster is the official seller",
                    "You want to avoid the resale markup entirely",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-green-500 font-bold mt-0.5">✅</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-[#e8f6f8] border-l-4 border-[#056bfa] rounded-r-2xl p-4 mb-5">
                  <p className="text-[#4b5563] text-sm">
                    <strong>Note:</strong> CouponsBit does not currently have a Ticketmaster store page, but it's worth checking Ticketmaster first for any event before turning to resale options — you might save significant money if primary tickets are still available.
                  </p>
                </div>

                {/* Section 9 */}
                <h2 id="how-to-save" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  How to Save Money on Any Platform
                </h2>
                <p className="mb-5">No matter which platform you choose, here are five smart strategies to pay less:</p>

                <div className="space-y-6 mb-5">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-[#056bfa] text-white font-bold text-sm rounded-full flex-shrink-0 flex items-center justify-center mt-1">1</div>
                    <div>
                      <h3 className="text-black font-bold text-lg mb-2">Check for Promo Codes First</h3>
                      <p className="text-[#4b5563] text-sm mb-3">Before you checkout anywhere, look for a discount code. Even 10–15% off can mean $30–$50 in savings on higher-priced tickets.</p>
                      <div className="flex flex-wrap gap-3">
                        <Link href="/stores/stubhub-discount-code" className="inline-flex items-center gap-1.5 bg-[#e8f6f8] text-[#056bfa] font-bold text-sm px-4 py-2 rounded-full hover:bg-[#056bfa] hover:text-white transition-colors">
                          🎟️ StubHub Discount Code →
                        </Link>
                        <Link href="/stores/viagogo-discount-code" className="inline-flex items-center gap-1.5 bg-[#e8f6f8] text-[#056bfa] font-bold text-sm px-4 py-2 rounded-full hover:bg-[#056bfa] hover:text-white transition-colors">
                          🎟️ Viagogo Promo Code →
                        </Link>
                      </div>
                    </div>
                  </div>

                  {[
                    { n: 2, title: "Buy on Weekdays, Not Weekends", body: "Demand — and prices — tend to be higher on weekends. If you can wait until a Tuesday or Wednesday, you may find better deals." },
                    { n: 3, title: "Wait for Last-Minute Price Drops", body: "Sellers on resale platforms frequently drop prices in the 24–48 hours before an event. If the event isn't sold out, patience pays off." },
                    { n: 4, title: "Compare Listings Across Platforms", body: "The same tickets often appear on both StubHub and Viagogo at different prices. Always cross-check before buying." },
                    { n: 5, title: "Use All-In Pricing Filters", body: "Both StubHub and Viagogo allow you to filter results to show the total price including fees. Always use this — it eliminates the sticker shock at checkout and makes real comparison easier." },
                  ].map((tip) => (
                    <div key={tip.n} className="flex gap-4">
                      <div className="w-8 h-8 bg-[#056bfa] text-white font-bold text-sm rounded-full flex-shrink-0 flex items-center justify-center mt-1">{tip.n}</div>
                      <div>
                        <h3 className="text-black font-bold text-lg mb-2">{tip.title}</h3>
                        <p className="text-[#4b5563] text-sm">{tip.body}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Section 10 */}
                <h2 id="final-verdict" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-4">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Final Verdict
                </h2>
                <p className="mb-4">Here's the honest bottom line:</p>
                <p className="mb-5">
                  <strong>For US fans buying tickets to domestic events</strong> — start with Ticketmaster for primary tickets (lower fees, face value). If those are sold out, move to StubHub (best US resale inventory, proven FanProtect guarantee). Use a{" "}
                  <Link href="/stores/stubhub-discount-code" className="text-[#056bfa] font-bold hover:underline">StubHub promo code</Link> to cut the fees down.
                </p>
                <p className="mb-5">
                  <strong>For international fans or international events</strong> — Viagogo is the stronger choice, with better multi-currency support and global inventory. Stack a{" "}
                  <Link href="/stores/viagogo-discount-code" className="text-[#056bfa] font-bold hover:underline">Viagogo discount code</Link> to offset the higher fees.
                </p>
                <p className="mb-5">
                  <strong>On fees alone,</strong> Ticketmaster wins when primary tickets are available. When they're not, StubHub and Viagogo are neck-and-neck — the difference often comes down to which platform has the specific listing you need at a better price.
                </p>
                <div className="bg-[#e8f6f8] border-l-4 border-[#056bfa] rounded-r-2xl p-5 mb-8">
                  <p className="text-[#056bfa] font-bold text-base">
                    The smartest move? <strong>Check all three</strong>, compare the all-in price (ticket + fees), and use a promo code from CouponsBit to bring that final number down.
                  </p>
                </div>

                {/* Section 11: FAQs */}
                <h2 id="faqs" className="flex items-center text-black font-extrabold text-2xl mt-10 mb-6">
                  <span className="w-1 h-7 bg-[#056bfa] rounded mr-3 inline-block"></span>
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3 mb-10">
                  {faqs.map((faq, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-[#f0f0f0] shadow-sm overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                      >
                        <span className="text-black font-bold text-sm pr-4">{faq.q}</span>
                        <div className={cn("shrink-0 w-7 h-7 rounded-xl flex items-center justify-center transition-all", openFaq === i ? "bg-[#056bfa]" : "bg-[#f0f0f0]")}>
                          <span className={cn("text-sm font-black transition-colors", openFaq === i ? "text-white" : "text-gray-500")}>
                            {openFaq === i ? "−" : "+"}
                          </span>
                        </div>
                      </button>
                      <div className={cn("overflow-hidden transition-all duration-300 px-6 bg-white", openFaq === i ? "max-h-[300px] pb-5 opacity-100" : "max-h-0 opacity-0 pb-0")}>
                        <p className="text-gray-500 font-medium text-sm leading-relaxed pt-2 border-t border-[#f0f0f0]">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Disclaimer */}
                <p className="text-gray-400 text-xs italic mb-2">
                  Last updated: December 2026. Fee percentages are approximate and may vary by event, timing, and demand. Always verify the final total price at checkout before completing any ticket purchase.
                </p>
                <p className="text-gray-400 text-xs italic mb-10">
                  CouponsBit may earn a commission when you use promo codes from this page. This doesn't affect our editorial assessments — we only recommend platforms and codes that offer genuine savings.
                </p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-[#6b7280] font-medium text-sm mr-1">Tags:</span>
                  {["StubHub", "Viagogo", "Ticketmaster", "Ticket Resale", "Promo Codes", "Event Tickets"].map((tag, i) => (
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
              <div className="bg-white rounded-2xl border border-[#f0f0f0] p-6 shadow-sm sticky top-24">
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

              {/* Quick Links */}
              <div className="bg-[#e8f6f8] rounded-2xl p-6 border border-[#056bfa]/10">
                <p className="text-black font-black text-sm uppercase tracking-widest mb-4">Get the Best Deals</p>
                <div className="space-y-3">
                  <Link href="/stores/stubhub-discount-code" className="flex items-center justify-between p-3 bg-white rounded-xl hover:border-[#056bfa] border border-transparent transition-all group">
                    <span className="text-black font-bold text-sm group-hover:text-[#056bfa] transition-colors">🎟️ StubHub Discount Code</span>
                    <span className="text-[#056bfa] text-xs font-bold">→</span>
                  </Link>
                  <Link href="/stores/viagogo-discount-code" className="flex items-center justify-between p-3 bg-white rounded-xl hover:border-[#056bfa] border border-transparent transition-all group">
                    <span className="text-black font-bold text-sm group-hover:text-[#056bfa] transition-colors">🎫 Viagogo Promo Code</span>
                    <span className="text-[#056bfa] text-xs font-bold">→</span>
                  </Link>
                </div>
              </div>

              {/* Popular Searches */}
              <div className="bg-white rounded-2xl border border-[#f0f0f0] p-6 shadow-sm">
                <p className="text-black font-black text-sm uppercase tracking-widest mb-4">Popular Searches</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "StubHub Discount Code",
                    "Viagogo Promo Code",
                    "Cheap Concert Tickets",
                    "NFL Tickets",
                    "Last-Minute Tickets",
                    "FanProtect Guarantee",
                    "FIFA World Cup 2026",
                    "Ticket Fees Comparison",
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
                  image: "https://res.cloudinary.com/zzlsqavg/image/upload/v1795154734/amd-vs-nvidia-ai-chip-war.webp",
                  date: "November 20, 2026",
                  readTime: "4 MIN READ",
                  title: "AMD vs NVIDIA: Is the AI Chip War Changing?",
                  desc: "Discover how AMD is challenging NVIDIA in AI chips and what their growing competition could mean for technology and consumers.",
                  href: "/blog/amd-vs-nvidia-ai-chip-war",
                },
                {
                  image: "https://res.cloudinary.com/zzlsqavg/image/upload/v1794915843/reasons-to-shop-black-friday-sale.webp",
                  date: "November 17, 2026",
                  readTime: "6 MIN READ",
                  title: "Top 5 Reasons to Shop During the Black Friday Sale",
                  desc: "Discover 5 reasons to shop during the Black Friday sale in the US. Find seasonal deals, save on gifts, compare prices, and use promo codes.",
                  href: "/blog/reasons-to-shop-black-friday-sale",
                },
                {
                  image: "/blog/reasons-to-use-promo-code-before-buying.webp",
                  date: "November 13, 2026",
                  readTime: "6 MIN READ",
                  title: "Top 5 Reasons to Use a Promo Code Before Buying Anything",
                  desc: "Five reasons to check a promo code before buying — save money, stretch your budget, discover hidden offers, and build smarter shopping habits.",
                  href: "/blog/reasons-to-use-promo-code-before-buying",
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
