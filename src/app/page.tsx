import Image from "next/image";
import Link from "next/link";
import Slideshow from "@/components/Slideshow";

const HERO_IMAGE = "/photos/hero.jpg";

export default function HomePage() {
  return (
    <>
      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="relative w-full h-svh min-h-[560px]">
        <Image
          src={HERO_IMAGE}
          alt="Hero landscape"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Heavy bottom vignette bleeds into the dark section below */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-white/60 text-[10px] tracking-[0.4em] uppercase mb-5">
            Australian Travel Photographer
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl md:text-7xl font-light text-white tracking-tight leading-[1.05] max-w-xl">
            The world,<br />frame by frame.
          </h1>
          <Link
            href="/gallery"
            className="mt-10 text-[10px] tracking-[0.3em] uppercase text-white/80 border border-white/30 px-8 py-3 hover:bg-white hover:text-[#1a1a1a] hover:border-white transition-all duration-300"
          >
            View Gallery
          </Link>
        </div>
      </section>

      {/* ── SLIDESHOW — dark sandy/earthy textured section ──────── */}
      {/*
        Background: warm dark umber (#1e1912) with sandy grain overlay.
        Sits flush against the hero — no gap, no label.
      */}
      <section
        className="grain relative pb-16 pt-10"
        style={{ backgroundColor: "#1e1912" }}
      >
        {/* Soft top-blend so the hero vignette dissolves into this section */}
        <div
          className="absolute top-0 left-0 right-0 h-20 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, #000 0%, transparent 100%)" }}
        />

        <Slideshow dark />

        <div className="text-center mt-8">
          <Link
            href="/gallery"
            className="text-[10px] tracking-[0.3em] uppercase text-white/30 hover:text-white/70 transition-colors duration-200"
          >
            View All Countries →
          </Link>
        </div>
      </section>

      {/* ── PRINT CTA ────────────────────────────────────────────── */}
      <section className="py-20 px-6 text-center" style={{ backgroundColor: "#fafaf8" }}>
        <p className="text-[#999] text-[10px] tracking-[0.4em] uppercase mb-5">Print Shop</p>
        <p className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-light text-[#1a1a1a] mb-8">
          Own a piece of the journey.
        </p>
        <Link
          href="/shop"
          className="inline-block text-[10px] tracking-[0.3em] uppercase text-[#1a1a1a] border border-[#1a1a1a] px-8 py-3 hover:bg-[#1a1a1a] hover:text-white transition-all duration-300"
        >
          Shop Prints
        </Link>
      </section>
    </>
  );
}
