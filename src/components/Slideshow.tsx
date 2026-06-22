"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Slide = { src: string; aspect: string };

export const SLIDES: Slide[] = [
  { src: "/photos/slideshow/P1056285.jpg", aspect: "16/9" },
  { src: "/photos/slideshow/P1056457.jpg", aspect: "4/5"  },
  { src: "/photos/slideshow/IMG_5694.jpg", aspect: "5/4"  },
  { src: "/photos/slideshow/P1078742.jpg", aspect: "5/4"  },
  { src: "/photos/slideshow/P1091238.jpg", aspect: "5/4"  },
  { src: "/photos/slideshow/P1056476.jpg", aspect: "5/4"  },
  { src: "/photos/slideshow/P1102329.jpg", aspect: "5/4"  },
  { src: "/photos/slideshow/P1103026.jpg", aspect: "5/4"  },
];

const INTERVAL      = 10000;
const FADE_DURATION = 700;

type Props = {
  dark?: boolean;
  hideDots?: boolean;
  onIndexChange?: (i: number) => void;
  onGoTo?: (fn: (i: number) => void) => void;
};

export default function Slideshow({ dark = false, hideDots = false, onIndexChange, onGoTo }: Props) {
  const [current, setCurrent]   = useState(0);
  const [progress, setProgress] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* ── Timers ─────────────────────────────────────────────────── */
  const clearTimers = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
  };

  const startTimers = useCallback(() => {
    clearTimers();
    setProgress(0);
    const step = (50 / INTERVAL) * 100;
    progressRef.current = setInterval(() => setProgress((p) => Math.min(p + step, 100)), 50);
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length);
      setProgress(0);
    }, INTERVAL);
  }, []);

  useEffect(() => {
    startTimers();
    return clearTimers;
  }, [current, startTimers]);

  /* ── Navigation ──────────────────────────────────────────────── */
  const goTo = useCallback((index: number) => {
    setCurrent(index);
    setProgress(0);
  }, []);

  /* ── Expose goTo to parent ───────────────────────────────────── */
  useEffect(() => {
    onGoTo?.(goTo);
  }, [onGoTo, goTo]);

  /* ── Notify parent of index changes ─────────────────────────── */
  useEffect(() => {
    onIndexChange?.(current);
  }, [current, onIndexChange]);

  const prev = () => goTo((current - 1 + SLIDES.length) % SLIDES.length);
  const next = () => goTo((current + 1) % SLIDES.length);

  /* ── Click-zone handler ──────────────────────────────────────── */
  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - left) / width;
    if (ratio < 0.33)      prev();
    else if (ratio > 0.67) next();
    else                   setLightbox(true);
  };

  /* ── Close lightbox on Escape ───────────────────────────────── */
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  /* ── Colour tokens ───────────────────────────────────────────── */
  const progressBg  = dark ? "bg-white/15"  : "bg-[#e8e8e4]";
  const progressFg  = dark ? "bg-white"     : "bg-[#1a1a1a]";
  const dotActive   = dark ? "bg-white"     : "bg-[#1a1a1a]";
  const dotInactive = dark ? "bg-white/25 hover:bg-white/60" : "bg-[#d0d0d0] hover:bg-[#999]";
  const arrowCol    = dark ? "text-white"   : "text-[#1a1a1a]";

  return (
    <>
      <div className="relative w-full flex flex-col items-center">

        {/* ── Bubble arrows — fixed at 30 % from each edge ──────── */}
        {[
          { side: "left",  pct: "30%", action: prev, Icon: ChevronLeft  },
          { side: "right", pct: "30%", action: next, Icon: ChevronRight },
        ].map(({ side, pct, action, Icon }) => (
          <button
            key={side}
            onClick={action}
            aria-label={side === "left" ? "Previous photo" : "Next photo"}
            className={[
              "absolute z-10 top-[42%] -translate-y-1/2",
              "w-11 h-11 rounded-full flex items-center justify-center",
              "bg-white/10 backdrop-blur-md border border-white/20",
              "opacity-30 hover:opacity-80 hover:bg-white/20",
              "transition-all duration-300",
              arrowCol,
            ].join(" ")}
            style={{ [side]: pct, transform: "translateY(-50%)" }}
          >
            <Icon size={20} strokeWidth={1.5} />
          </button>
        ))}

        {/* ── Fixed-height stage with click zones ────────────────── */}
        <div
          className="relative w-full flex items-center justify-center cursor-pointer"
          style={{ height: "clamp(320px, 62vh, 640px)" }}
          onClick={handleStageClick}
          aria-label="Click left to go back, right to go forward, centre to zoom"
        >
          {SLIDES.map((slide, i) => (
            <div
              key={slide.src}
              className="absolute inset-0 flex items-center justify-center"
              style={{
                opacity:       i === current ? 1 : 0,
                transition:    `opacity ${FADE_DURATION}ms ease`,
                pointerEvents: i === current ? "auto" : "none",
              }}
            >
              <div
                className="relative h-full"
                style={{
                  aspectRatio:  slide.aspect,
                  maxWidth:     "100%",
                  borderRadius: "3px",
                  boxShadow:    dark
                    ? "0 8px 60px rgba(0,0,0,0.7)"
                    : "0 4px 40px rgba(0,0,0,0.08)",
                }}
              >
                <Image
                  src={slide.src}
                  alt={`Photo ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 90vw, 65vw"
                  className="object-cover"
                  style={{ borderRadius: "3px" }}
                  priority={i === 0}
                />
              </div>
            </div>
          ))}
        </div>

        {/* ── Progress bar ─────────────────────────────────────── */}
        <div className={`mt-6 w-36 h-px overflow-hidden ${progressBg}`}>
          <div className={`h-full ${progressFg}`} style={{ width: `${progress}%`, transition: "none" }} />
        </div>

        {/* ── Dot indicators (hidden when parent takes over) ─────── */}
        {!hideDots && (
          <div className="flex items-center gap-2.5 mt-4">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={[
                  "rounded-full transition-all duration-300",
                  i === current ? `w-5 h-1.5 ${dotActive}` : `w-1.5 h-1.5 ${dotInactive}`,
                ].join(" ")}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Lightbox ─────────────────────────────────────────────── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(false)}
        >
          <button
            className="absolute top-5 right-6 text-white/40 hover:text-white transition-colors duration-200 z-10"
            onClick={() => setLightbox(false)}
            aria-label="Close"
          >
            <X size={24} strokeWidth={1.2} />
          </button>

          <div
            className="relative max-h-[90vh] max-w-[90vw]"
            style={{ aspectRatio: SLIDES[current].aspect }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={SLIDES[current].src}
              alt={`Photo ${current + 1} fullscreen`}
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
          </div>

          <button
            className="absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 text-white opacity-50 hover:opacity-100 transition-opacity duration-200"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>
          <button
            className="absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 text-white opacity-50 hover:opacity-100 transition-opacity duration-200"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/30 text-[10px] tracking-[0.3em] uppercase">
            {current + 1} / {SLIDES.length} — click outside or press Esc to close
          </p>
        </div>
      )}
    </>
  );
}
