"use client";
import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface NotificationItemProps {
  text: string;
  image?: string;
  isRead?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
}

const NotificationItem = ({ text, image, isRead, ctaLabel, ctaHref }: NotificationItemProps) => (
  <div className="flex items-start gap-4 p-4 hover:bg-brand-gray cursor-pointer transition-colors border-b border-brand-primary-light/30 last:border-0 group">
    <div className="relative flex-shrink-0 w-[60px] h-[60px] rounded-lg bg-brand-gray overflow-hidden">
      <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${image || "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=100"})` }} />
      <div className="absolute top-1 left-1 bg-[#ef4444] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase leading-tight">
        LIVE NOW
      </div>
    </div>
    <div className="flex-1">
      <p className="text-[13px] font-bold text-black leading-snug group-hover:text-brand-primary transition-colors line-clamp-3">
        {text}
      </p>
      {ctaLabel && ctaHref && (
        <Link
          href={ctaHref}
          target={ctaHref.startsWith("http") ? "_blank" : undefined}
          rel={ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
          className="inline-block mt-2 bg-[#056bfa] hover:bg-[#0451c4] text-white text-[11px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wide transition-colors"
        >
          {ctaLabel}
        </Link>
      )}
    </div>
    {!isRead && (
      <div className="flex-shrink-0 w-2 h-2 rounded-full bg-green-500 mt-1.5" />
    )}
  </div>
);

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationPanel = ({ isOpen }: NotificationPanelProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          className="fixed sm:absolute top-20 sm:top-auto sm:mt-3 left-2 right-2 sm:left-auto sm:right-0 sm:w-[360px] bg-white rounded-xl shadow-2xl border border-brand-primary-light overflow-hidden z-[60]"
        >
          <div className="p-4 bg-white border-b border-brand-primary-light">
            <h4 className="text-base font-bold text-black uppercase tracking-tight">Notifications</h4>
          </div>
          <div className="max-h-[400px] overflow-y-auto">
            <NotificationItem
              text="🎄 Amazon Christmas Sale 2026 – Up to 70% OFF on Tech, Fashion, Toys & More. Grab Your Gifts Before They Sell Out!"
              image="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002074/amazon-logo_vt811s.webp"
              ctaLabel="Shop Now"
              ctaHref="/stores/amazon-discount-code"
            />
            <NotificationItem
              text="🎁 Nike Christmas Deals – Up to 60% OFF on Shoes, Apparel & Sportswear. Perfect Gifts for Everyone!"
              image="https://res.cloudinary.com/couponsbit/image/upload/v1787050069/nike-logo_loaadj.webp"
              ctaLabel="Shop Now"
              ctaHref="/stores/nike-discount-code"
            />
            <NotificationItem
              text="⛄ Adidas Christmas Sale – Save Up to 50% OFF on Sneakers, Clothing & Sports Gear This Holiday Season"
              image="https://res.cloudinary.com/couponsbit/image/upload/v1788783181/adidas-logo_brulmo.webp"
              ctaLabel="Shop Now"
              ctaHref="/stores/adidas-promo-code"
              isRead
            />
            <NotificationItem
              text="🦌 Christmas Feast Delivered – Get Up to 30% OFF on DoorDash Holiday Orders This Week"
              image="https://res.cloudinary.com/couponsbit/image/upload/f_auto,q_auto/v1786002074/doordash-logo_pjyf0k.webp"
              ctaLabel="Shop Now"
              ctaHref="/stores/doordash-promo-code"
            />
            <NotificationItem
              text="🎅 Apple Christmas Gifts – Save on iPhone, AirPods, iPad & MacBook. Best Tech Gifts of 2026!"
              image="https://res.cloudinary.com/couponsbit/image/upload/v1787124406/apple-logo_xjfpay.webp"
              ctaLabel="Shop Now"
              ctaHref="/stores/apple-discount-code"
              isRead
            />
            <NotificationItem
              text="🛷 Christmas Holiday Travel Deals – Up to 40% OFF on Hotels & Stays. Book Your Christmas Getaway Now!"
              image="https://res.cloudinary.com/couponsbit/image/upload/v1787201459/booking-logo_lxbxiz.webp"
              ctaLabel="Shop Now"
              ctaHref="/stores/booking-promo-code"
              isRead
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
