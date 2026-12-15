"use client";

import { useEffect, useState, useRef } from "react";
import { Share2, MessageCircle, Twitter, Facebook, Link as LinkIcon, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function FloatingShareButton() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const pageUrl = typeof window !== "undefined" ? window.location.href : "";
  const pageTitle = typeof window !== "undefined" ? document.title : "";

  const handleCopy = () => {
    navigator.clipboard.writeText(pageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div ref={panelRef} className="fixed bottom-20 right-6 z-40 flex flex-col items-end gap-2">
      {/* Share panel */}
      {open && (
        <div className="mb-2 bg-white rounded-2xl shadow-2xl border border-[#f0f0f0] p-3 flex flex-col gap-1 w-44 animate-in slide-in-from-bottom-2 duration-200">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(pageTitle + " " + pageUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#f5f5f5] transition-colors text-sm font-medium text-gray-700"
            onClick={() => setOpen(false)}
          >
            <span className="w-7 h-7 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
              <MessageCircle className="w-3.5 h-3.5 text-white fill-white" />
            </span>
            WhatsApp
          </a>
          <a
            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(pageTitle)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#f5f5f5] transition-colors text-sm font-medium text-gray-700"
            onClick={() => setOpen(false)}
          >
            <span className="w-7 h-7 rounded-full bg-black flex items-center justify-center shrink-0">
              <Twitter className="w-3.5 h-3.5 text-white fill-white" />
            </span>
            Twitter / X
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#f5f5f5] transition-colors text-sm font-medium text-gray-700"
            onClick={() => setOpen(false)}
          >
            <span className="w-7 h-7 rounded-full bg-[#1877F2] flex items-center justify-center shrink-0">
              <Facebook className="w-3.5 h-3.5 text-white fill-white" />
            </span>
            Facebook
          </a>
          <button
            onClick={handleCopy}
            className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#f5f5f5] transition-colors text-sm font-medium text-gray-700 w-full text-left"
          >
            <span className={cn("w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors", copied ? "bg-[#22c55e]" : "bg-[#e5e7eb]")}>
              {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <LinkIcon className="w-3.5 h-3.5 text-gray-600" />}
            </span>
            {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>
      )}

      {/* Share button */}
      <button
        type="button"
        aria-label="Share this page"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "h-12 w-12 rounded-full bg-[#1a1a2e] text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-[#2d2d4e] hover:scale-105 active:scale-95",
          visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        <Share2 className="w-5 h-5" />
      </button>
    </div>
  );
}
