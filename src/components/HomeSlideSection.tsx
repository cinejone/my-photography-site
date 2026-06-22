"use client";

import { useState, useRef, useCallback } from "react";
import Slideshow, { SLIDES } from "./Slideshow";

export default function HomeSlideSection() {
  const [slide, setSlide] = useState(0);
  const goToRef = useRef<(i: number) => void>(() => {});

  const handleGoTo = useCallback((fn: (i: number) => void) => {
    goToRef.current = fn;
  }, []);

  return (
    <section
      className="relative pb-20 pt-0"
      style={{ backgroundColor: "#000" }}
    >
      {/* Thin blend at top — just enough to kiss the hero vignette */}
      <div
        className="absolute top-0 left-0 right-0 h-8 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, #000 0%, transparent 100%)" }}
      />

      <Slideshow
        dark
        hideDots
        onIndexChange={setSlide}
        onGoTo={handleGoTo}
      />

      {/* Dots — external, with generous space below the progress bar */}
      <div className="flex items-center justify-center gap-3 mt-8">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goToRef.current(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={[
              "rounded-full transition-all duration-300",
              i === slide
                ? "w-5 h-1.5 bg-white"
                : "w-1.5 h-1.5 bg-white/25 hover:bg-white/55",
            ].join(" ")}
          />
        ))}
      </div>
    </section>
  );
}
