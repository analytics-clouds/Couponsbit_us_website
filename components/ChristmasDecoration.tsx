"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Snowflake, Volume2, VolumeX, X } from "lucide-react";

const LEFT_LAPTOP_IMAGE =
  "https://res.cloudinary.com/zzlsqavg/image/upload/v1796727730/christmas-laptop-left.png";
const RIGHT_LAPTOP_IMAGE =
  "https://res.cloudinary.com/zzlsqavg/image/upload/v1796728521/christmas-laptop-right.png";

const LEFT_MOBILE_IMAGE =
  "https://res.cloudinary.com/zzlsqavg/image/upload/v1796729509/christmas-mobile-left.png";
const RIGHT_MOBILE_IMAGE =
  "https://res.cloudinary.com/zzlsqavg/image/upload/v1796729509/christmas-mobile-right.png";

// const SANTA_POPUP_IMAGE =
//   "https://res.cloudinary.com/zzlsqavg/image/upload/v1796730974/Gemini_Generated_Image_16it2f16it2f16it.png";
const DECATHLON_POPUP_IMAGE =
  "https://res.cloudinary.com/zzlsqavg/image/upload/v1797499673/Decathlon.webp";
const DECATHLON_POPUP_LINK =
  "https://performance.gotrackier.com/click?campaign_id=4927&pub_id=1015";
const MUSIC_SRC = "/christmasmusic.mpeg";

const SNOWFLAKES = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  left: `${(i * 2.8 + (i % 5) * 3) % 100}%`,
  size: 10 + (i % 4) * 5,
  duration: 6 + (i % 6) * 1.6,
  delay: (i % 8) * 0.7,
  opacity: 0.45 + (i % 4) * 0.15,
}));

export function ChristmasDecoration() {
  const [mounted, setMounted] = useState(false);
  const [effectsActive, setEffectsActive] = useState(true);
  const [showSanta, setShowSanta] = useState(true);
  const [widgetDismissed, setWidgetDismissed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  useEffect(() => {
    setMounted(true);

    const audio = new Audio(MUSIC_SRC);
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;

    let stopTimer: ReturnType<typeof setTimeout> | null = null;

    const stopAfter10s = () => {
      stopTimer = setTimeout(() => {
        audio.pause();
        userPausedRef.current = true;
        setIsPlaying(false);
      }, 10000);
    };

    const tryPlay = () => {
      if (userPausedRef.current) return;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          stopAfter10s();
        })
        .catch(() => {
          // browser blocked autoplay — music will start on first interaction
        });
    };

    tryPlay();

    const handleFirstInteraction = () => {
      if (!userPausedRef.current && audio.paused) {
        tryPlay();
      }
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
    };

    window.addEventListener("pointerdown", handleFirstInteraction, { once: true });
    window.addEventListener("touchstart", handleFirstInteraction, { once: true });
    window.addEventListener("keydown", handleFirstInteraction, { once: true });
    window.addEventListener("scroll", handleFirstInteraction, { once: true });

    return () => {
      if (stopTimer) clearTimeout(stopTimer);
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  if (!mounted) return null;

  return (
    <>
      <style jsx global>{`
        @keyframes christmas-snowfall {
          0% {
            transform: translateY(-10vh) translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateY(50vh) translateX(18px) rotate(180deg);
          }
          100% {
            transform: translateY(105vh) translateX(-12px) rotate(360deg);
          }
        }
      `}</style>

      {/* ── Side Border Overlays & Snowfall (toggled by Eye button) ── */}
      {effectsActive && (
        <>
          {/* Snowfall from top */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
          >
            {SNOWFLAKES.map((flake) => (
              <span
                key={flake.id}
                style={{
                  left: flake.left,
                  fontSize: `${flake.size}px`,
                  opacity: flake.opacity,
                  animation: `christmas-snowfall ${flake.duration}s linear ${flake.delay}s infinite`,
                }}
                className="absolute -top-6 text-white drop-shadow-[0_1px_3px_rgba(5,107,250,0.45)] select-none"
              >
                ❄
              </span>
            ))}
          </div>

          {/* Laptop Left Decoration (70% height from bottom) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none fixed bottom-0 z-40 hidden lg:block"
            style={{ left: "-160px" }}
          >
            <img
              src={LEFT_LAPTOP_IMAGE}
              alt=""
              className="h-[70vh] w-auto object-contain object-bottom"
            />
          </div>

          {/* Mobile Right Decoration (full viewport height from top) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none fixed right-0 top-0 z-40 lg:hidden"
          >
            <img
              src={RIGHT_MOBILE_IMAGE}
              alt=""
              className="h-screen w-auto object-cover object-top"
            />
          </div>
        </>
      )}

      {/* ── Centered Bouncing Popup (dismissible with X) — temporarily hidden
      <AnimatePresence>
        {showSanta && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSanta(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ y: 220, opacity: 0, scale: 0.75 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 180, opacity: 0, scale: 0.8 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 16,
                mass: 0.9,
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full"
            >
              <button
                type="button"
                onClick={() => setShowSanta(false)}
                aria-label="Close popup"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors shadow-md"
              >
                <X className="w-5 h-5" />
              </button>

              <a
                href={DECATHLON_POPUP_LINK}
                target="_blank"
                rel="nofollow noopener noreferrer"
              >
                <img
                  src={DECATHLON_POPUP_IMAGE}
                  alt="Decathlon Deal"
                  className="w-full h-auto object-cover block"
                />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      ── */}

      {/* Santa popup — temporarily hidden
      <AnimatePresence>
        {showSanta && (
          <motion.div ... >
            <img src={SANTA_POPUP_IMAGE} alt="Merry Christmas" ... />
          </motion.div>
        )}
      </AnimatePresence>
      */}

      {/* ── Bottom Floating Controls (Music + Christmas Season Bar) ── */}
      {!widgetDismissed && (
        <div className="fixed bottom-4 right-4 sm:right-6 z-50 flex flex-wrap items-center gap-2.5">
          {/* Music Toggle Pill */}
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isPlaying ? "Turn music off" : "Turn music on"}
            className="flex items-center gap-2 bg-[#0b1324]/95 hover:bg-[#0b1324] text-white px-4 py-2.5 rounded-full shadow-xl border border-white/10 transition-all text-xs font-bold"
          >
            {isPlaying ? (
              <Volume2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-gray-400" />
            )}
            <span>Music {isPlaying ? "On" : "Off"}</span>
          </button>

          {/* Christmas Season Control Pill */}
          <div className="flex items-center gap-3 bg-[#0b1324]/95 text-white pl-2.5 pr-3 py-2 rounded-full shadow-xl border border-white/10">
            <div className="w-8 h-8 rounded-full bg-[#056BFA] flex items-center justify-center shrink-0">
              <Snowflake className="w-4 h-4 text-white" />
            </div>

            <div className="leading-tight pr-1">
              <p className="text-[11px] font-black tracking-wider uppercase text-white">
                CHRISTMAS SEASON
              </p>
              <p className="text-[10px] font-medium text-gray-300">
                Holiday Deals Active
              </p>
            </div>

            <div className="h-5 w-px bg-white/15" />

            <button
              type="button"
              onClick={() => setEffectsActive((prev) => !prev)}
              aria-label={effectsActive ? "Turn effects off" : "Turn effects on"}
              title={effectsActive ? "Turn effects off" : "Turn effects on"}
              className="p-1.5 rounded-full hover:bg-white/10 text-gray-200 hover:text-white transition-colors"
            >
              {effectsActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4 text-gray-400" />}
            </button>

            <button
              type="button"
              onClick={() => setWidgetDismissed(true)}
              aria-label="Close Christmas controls"
              title="Close"
              className="p-1.5 rounded-full hover:bg-white/10 text-gray-200 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChristmasDecoration;
