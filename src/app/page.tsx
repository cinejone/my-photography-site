import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import HomeSlideSection from "@/components/HomeSlideSection";

export default function HomePage() {
  return (
    <>
      {/* ── HERO VIDEO ─────────────────────────────────────────────── */}
      <section className="relative w-full h-svh min-h-[560px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/photos/hero.jpg"
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-white/50 text-[9px] tracking-[0.5em] uppercase mb-6">
            Australian Travel Photographer
          </p>
          <h1
            className="font-[family-name:var(--font-heading)] text-5xl md:text-[5.5rem] font-light text-white leading-[1.02] max-w-xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            The world,<br />frame by frame.
          </h1>
          <Link
            href="/gallery"
            style={{ marginTop: "5rem" }}
            className="text-[9px] tracking-[0.35em] uppercase text-white/70 border border-white/25 px-10 py-3.5 hover:bg-white hover:text-[#1a1a1a] hover:border-white transition-all duration-300"
          >
            View Gallery
          </Link>

          {/* Social icons */}
          <div className="flex items-center gap-5" style={{ marginTop: "3rem" }}>
            {/* Instagram */}
            <a href="https://instagram.com/justjone" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="text-white/40 hover:text-white/90 transition-colors duration-300">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4.5"/>
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            {/* YouTube */}
            <a href="https://youtube.com/@cinejone" target="_blank" rel="noopener noreferrer" aria-label="YouTube"
              className="text-white/40 hover:text-white/90 transition-colors duration-300">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="5" width="20" height="14" rx="4"/>
                <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            {/* TikTok */}
            <a href="https://tiktok.com/@cinejone" target="_blank" rel="noopener noreferrer" aria-label="TikTok"
              className="text-white/40 hover:text-white/90 transition-colors duration-300">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
              </svg>
            </a>
            {/* Mail */}
            <a href="mailto:mops.bph1@gmail.com" aria-label="Email"
              className="text-white/40 hover:text-white/90 transition-colors duration-300">
              <Mail size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-px h-10 overflow-hidden"
          style={{ background: "rgba(255,255,255,0.12)" }}
        >
          <div
            className="absolute inset-x-0 top-0 h-1/2"
            style={{
              background: "rgba(255,255,255,0.55)",
              animation: "scroll-hint 2.2s ease-in-out infinite",
            }}
          />
        </div>
      </section>

      {/* ── HERO PHOTO — with intro text on the right ─────────────── */}
      <section className="relative w-full" style={{ aspectRatio: "16/9" }}>
        <Image
          src="/photos/hero.jpg"
          alt="Danny Jones — hero"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />

        {/* Top/bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />

        {/* Subtle right-side fade for text readability */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to left, rgba(0,0,0,0.50) 0%, transparent 55%)",
          }}
        />

        {/* Intro text — sits at 2/3 of the screen, close to subject */}
        <div className="absolute top-0 bottom-0 flex flex-col justify-center px-10 max-w-[300px]" style={{ left: "63%" }}>
          <p className="text-white/40 text-[8px] tracking-[0.45em] uppercase mb-5">
            About
          </p>
          <p
            className="font-[family-name:var(--font-heading)] text-xl md:text-2xl font-light text-white leading-[1.45] mb-7"
            style={{ letterSpacing: "-0.005em" }}
          >
            [Born in Sydney. Lives on the road. Documents the world one frame at a time.]
          </p>
          <Link
            href="/about"
            className="text-[8px] tracking-[0.35em] uppercase text-white/40 hover:text-white/80 transition-colors duration-300"
          >
            Read More →
          </Link>
        </div>
      </section>

      {/* ── SLIDESHOW ─────────────────────────────────────────────── */}
      <HomeSlideSection />

      {/* ── PRINT CTA ────────────────────────────────────────────── */}
      <section
        className="py-28 px-6 text-center"
        style={{ backgroundColor: "#fafaf8", borderTop: "1px solid #e8e8e4" }}
      >
        <p className="text-[#bbb] text-[9px] tracking-[0.45em] uppercase mb-6">Print Shop</p>
        <p
          className="font-[family-name:var(--font-heading)] text-3xl md:text-[2.6rem] font-light text-[#1a1a1a] mb-3 leading-[1.15]"
          style={{ letterSpacing: "-0.01em" }}
        >
          Own a piece of the journey.
        </p>
        <p className="text-[#bbb] text-[10px] tracking-[0.1em] mb-10">
          Open editions · Limited runs · One-of-one originals
        </p>
        <Link
          href="/shop"
          className="inline-block text-[9px] tracking-[0.35em] uppercase text-[#1a1a1a] border border-[#1a1a1a] px-10 py-3.5 hover:bg-[#1a1a1a] hover:text-white transition-all duration-300"
        >
          Shop Prints
        </Link>
      </section>
    </>
  );
}
