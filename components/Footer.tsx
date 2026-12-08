"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Ticket,
  Users,
  BadgeCheck,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  MessageCircle,
  Linkedin,
  Gift,
  Headset,
  Mail,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "./Navbar";
import { ScrollToTopButton } from "./ScrollToTopButton";

type TranslateLanguage = { code: string; label: string };

const TRANSLATE_LANGUAGES: TranslateLanguage[] = [
  { code: "en", label: "English" },
  { code: "zh-CN", label: "Chinese (Simplified)" },
  { code: "vi", label: "Vietnamese" },
  { code: "ko", label: "Korean" },
  { code: "tl", label: "Tagalog" },
  { code: "hi", label: "Hindi" },
  { code: "ja", label: "Japanese" },
  { code: "es", label: "Spanish" },
  { code: "fr", label: "French" },
  { code: "de", label: "German" },
  { code: "it", label: "Italian" },
  { code: "pt", label: "Portuguese" },
  { code: "nl", label: "Dutch" },
  { code: "pl", label: "Polish" },
  { code: "ro", label: "Romanian" },
  { code: "el", label: "Greek" },
  { code: "sv", label: "Swedish" },
  { code: "da", label: "Danish" },
  { code: "fi", label: "Finnish" },
  { code: "no", label: "Norwegian" },
  { code: "cs", label: "Czech" },
  { code: "hu", label: "Hungarian" },
  { code: "uk", label: "Ukrainian" },
  { code: "ru", label: "Russian" },
  { code: "tr", label: "Turkish" },
  { code: "ar", label: "Arabic" },
];

export const Footer = () => {
  const currentYear = 2026;
  const [selectedLang, setSelectedLang] = useState("en");

  useEffect(() => {
    const match = document.cookie.match(/googtrans=\/en\/([a-zA-Z-]+)/);
    if (match && match[1]) {
      setSelectedLang(match[1]);
    }
  }, []);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const code = e.target.value;
    if (code === "en") {
      document.cookie = "googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
    } else {
      document.cookie = `googtrans=/en/${code}; path=/`;
    }
    window.location.reload();
  };

  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/people/Couponsbit/61596112703314/", name: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/couponsbit_/", name: "Instagram" },
    { icon: Twitter, href: "https://x.com/Couponsbit26", name: "Twitter" },
    { icon: Youtube, href: "https://www.youtube.com/channel/UCr9e22fOvzGJQ4HG7lsKYyg", name: "YouTube" },
    { icon: Linkedin, href: "https://www.linkedin.com/company/couponsbit/", name: "LinkedIn" },
  ];

  const quickLinks = [
    { name: "Categories", href: "/categories" },
    { name: "Stores", href: "/stores" },
    { name: "Deals of the Day", href: "/deals-of-the-day" },
    { name: "Deals of the Week", href: "/deals-of-the-week" },
    { name: "Feedback", href: "/feedback" },
  ];

  const festiveOffers = [
    { name: "Christmas Offers", href: "/christmas-offers" },
    { name: "New Year Offers",  href: "/newyear-offers" },
    { name: "Super Bowl Offers", href: "/superbowl-offers" },
    { name: "Valentine's Day Offers", href: "/valentinesday-offers" },
    { name: "Easter Offers", href: "/easter-offers" },
    { name: "Mother's Day Offers", href: "/mothersday-offers" },
    { name: "Memorial Day Offers", href: "/memorialday-offers" },
  ];
  const topStores = [
    { name: "StubHub",        href: "/stores/stubhub-discount-code" },
    { name: "Viagogo",        href: "/stores/viagogo-discount-code" },
    { name: "LATAM Airlines", href: "/stores/latam-airlines-discount-code" },
    { name: "Driffle",        href: "/stores/driffle-discount-code" },
    { name: "Bluehost",       href: "/stores/bluehost-discount-code" },
    { name: "Lyca Mobile",    href: "/stores/lyca-mobile-discount-code" },
    { name: "Reolink",        href: "/stores/reolink-discount-code" },
    { name: "Sintra",         href: "/stores/sintra-discount-code" },
  ];
  
  const companyLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
    { name: "Careers", href: "/careers" },
    { name: "Blog", href: "/blog" },
    { name: "Partner With Us", href: "/partner" }
  ];

  const stats = [
    { icon: ShoppingBag, value: "2000+", label: "Stores" },
    { icon: Ticket, value: "15K+", label: "Coupons" },
    { icon: Users, value: "500K+", label: "Shoppers" },
    { icon: BadgeCheck, value: "100%", label: "Verified" },
    { icon: Headset, value: "24/7", label: "Support" },
  ];

  return (
    <footer className="w-full">
      {/* Layer 1: Newsletter Banner Strip */}
      {/* <div className="bg-brand-primary py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="hidden sm:flex p-4 bg-white/10 rounded-2xl">
                <Gift className="w-10 h-10 text-white" />
              </div>
              <div className="text-center lg:text-left">
                <h3 className="text-2xl md:text-3xl font-extrabold text-white">Never Miss a Great Deal!</h3>
                <p className="text-white/90 mt-1 font-medium max-w-lg">
                  Subscribe to get the latest coupons, deals & exclusive offers straight to your inbox.
                </p>
              </div>
            </div>
            
            <div className="w-full lg:w-auto">
              <div className="flex flex-col gap-4 w-full max-w-md mx-auto lg:mx-0">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-brand-primary" />
                  </div>
                  <Input 
                    placeholder="Enter your email address" 
                    className="h-14 pl-12 pr-40 rounded-full bg-white border-transparent focus-visible:ring-offset-0 focus-visible:ring-brand-primary-dark text-black font-medium"
                  />
                  <Button className="absolute right-1.5 top-1.5 bottom-1.5 rounded-full bg-black hover:bg-zinc-900 text-white px-6 font-bold transition-all shadow-lg active:scale-95">
                    Subscribe Now
                  </Button>
                </div>
                <p className="text-white/90 text-xs font-semibold text-center lg:text-left pl-2">
                  No spam. Unsubscribe anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Layer 2: Main Footer Body */}
      <div className="bg-[#051a33] pt-20 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            {/* Column 1: Brand */} 
            <div className="lg:col-span-1">
              <div className="flex flex-col items-start leading-none gap-0 mb-6">
                 <Link href="/" className="flex flex-col items-start leading-none gap-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-extrabold text-2xl tracking-tighter text-white">COUPONSBIT</span>
                  </div>
                </Link>
              </div>
              <p className="text-gray-400 font-medium leading-relaxed mb-8">
                Striving to make the world a better place to shop with great savings!
              </p>
              <div className="flex flex-nowrap gap-3 mb-8">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-brand-primary hover:border-brand-primary transition-all duration-300 group"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                  </a>
                ))}
                <a
                  href="https://in.pinterest.com/supportcouponsbit/"
                  className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-brand-primary hover:border-brand-primary transition-all duration-300 group"
                  aria-label="Pinterest"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
                  </svg>
                </a>
              </div>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                We may earn a commission if you buy through links on Couponsbit.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex flex-col gap-2">
                Quick Links
                <span className="w-10 h-0.5 bg-brand-primary rounded-full"></span>
              </h4>
              <ul className="flex flex-col gap-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-400 font-medium hover:text-brand-primary transition-colors flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-primary scale-0 group-hover:scale-100 transition-transform"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Festive Offers */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex flex-col gap-2">
                Festive Offers
                <span className="w-10 h-0.5 bg-brand-primary rounded-full"></span>
              </h4>
              <ul className="flex flex-col gap-3">
                {festiveOffers.map((offer) => (
                  <li key={offer.name}>
                    <Link href={offer.href} className="text-gray-400 font-medium hover:text-brand-primary transition-colors flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-primary scale-0 group-hover:scale-100 transition-transform"></span>
                      {offer.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Top Stores */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex flex-col gap-2">
                Top Stores
                <span className="w-10 h-0.5 bg-brand-primary rounded-full"></span>
              </h4>
              <ul className="flex flex-col gap-3">
                {topStores.map((store) => (
                  <li key={store.name}>
                    <Link href={store.href} className="text-gray-400 font-medium hover:text-brand-primary transition-colors flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-primary scale-0 group-hover:scale-100 transition-transform"></span>
                      {store.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5: Company */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex flex-col gap-2">
                Company
                <span className="w-10 h-0.5 bg-brand-primary rounded-full"></span>
              </h4>
              <ul className="flex flex-col gap-3">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-400 font-medium hover:text-brand-primary transition-colors flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-primary scale-0 group-hover:scale-100 transition-transform"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Layer 3: Bottom Stats Bar */}
      <div className="bg-[#0a2545] py-8 border-y border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 items-center">
            {stats.map((stat, idx) => (
              <React.Fragment key={stat.label}>
                <div className="flex items-center justify-center gap-4 group">
                  <div className="p-2.5 bg-brand-primary/10 rounded-xl text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-extrabold text-xl leading-none">{stat.value}</span>
                    <span className="text-gray-400 text-[13px] font-bold mt-1 uppercase tracking-wider">{stat.label}</span>
                  </div>
                </div>
                {idx < stats.length - 1 && (
                  <div className="hidden lg:block w-px h-10 bg-white/10" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Layer 4: Copyright Bar */}
      <div className="bg-[#030f20] py-8">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-300 text-sm font-semibold tracking-wide">
            © {currentYear} Couponsbit. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-gray-300">
            <Link href="/privacy-policy" className="text-sm font-bold hover:text-brand-primary transition-colors">Privacy Policy</Link>
            <span className="text-gray-500">|</span>
            <Link href="/terms-of-use" className="text-sm font-bold hover:text-brand-primary transition-colors">Terms of Use</Link>
            <span className="text-gray-500">|</span>
            <Link href="/faqs" className="text-sm font-bold hover:text-brand-primary transition-colors">FAQs</Link>
            <span className="text-gray-500">|</span>
            <Link href="/sitemap" className="text-sm font-bold hover:text-brand-primary transition-colors">Sitemap</Link>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Globe className="w-4 h-4 text-gray-400" />
            <select
              onChange={handleLanguageChange}
              value={selectedLang}
              aria-label="Select language"
              className="notranslate bg-transparent border border-gray-700 rounded-full text-gray-300 text-xs font-semibold px-3 py-1.5 focus:outline-none focus:border-brand-primary cursor-pointer max-w-[150px]"
            >
              {TRANSLATE_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-[#051a33] text-gray-300">
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
          <div id="google_translate_element" className="notranslate fixed -top-[9999px] -left-[9999px]" />
        </div>
      </div>

      <ScrollToTopButton />
    </footer>
  );
};

export default Footer;
