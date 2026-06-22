import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "About — Danny Jones" };

export default function AboutPage() {
  return (
    <>
      {/* ── Page header ──────────────────────────────────────────── */}
      <div className="pt-36 pb-20 px-6 text-center border-b border-[#e8e8e4]">
        <p className="text-[9px] tracking-[0.45em] uppercase text-[#bbb] mb-5">About</p>
        <h1
          className="font-[family-name:var(--font-heading)] text-5xl md:text-6xl font-light text-[#1a1a1a]"
          style={{ letterSpacing: "-0.01em" }}
        >
          Danny Jones
        </h1>
      </div>

      {/* ── Bio section ──────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Portrait */}
          <div className="relative bg-[#f0f0ec]" style={{ aspectRatio: "4/5" }}>
            <Image
              src="/photos/slideshow/P1056457.jpg"
              alt="Danny Jones"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Bio text */}
          <div className="flex flex-col justify-center">
            <div className="space-y-5 text-[#888] text-sm leading-[1.9]">
              <p>[Your bio goes here — who you are, where you're from, what drives you to travel and photograph.]</p>
              <p>[A second paragraph about your photographic style — what you look for, what you try to capture.]</p>
              <p>[Publications, exhibitions, or clients worth mentioning.]</p>
            </div>

            <div className="mt-14 pt-10 border-t border-[#e8e8e4] flex flex-col gap-4">
              <Link
                href="/gear"
                className="text-[9px] tracking-[0.3em] uppercase text-[#999] hover:text-[#1a1a1a] transition-colors duration-200"
              >
                View My Gear →
              </Link>
              <Link
                href="/contact"
                className="text-[9px] tracking-[0.3em] uppercase text-[#999] hover:text-[#1a1a1a] transition-colors duration-200"
              >
                Commissions &amp; Licensing →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Selected work strip ───────────────────────────────────── */}
      <div className="border-t border-[#e8e8e4] py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-[9px] tracking-[0.45em] uppercase text-[#bbb] mb-14 text-center">Selected Work</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { src: "/photos/slideshow/P1056285.jpg", aspect: "16/9" },
              { src: "/photos/slideshow/P1078742.jpg", aspect: "5/4" },
              { src: "/photos/slideshow/P1103026.jpg", aspect: "5/4" },
            ].map((photo) => (
              <div
                key={photo.src}
                className="relative bg-[#f0f0ec] overflow-hidden"
                style={{ aspectRatio: photo.aspect }}
              >
                <Image
                  src={photo.src}
                  alt="Selected work"
                  fill
                  sizes="33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/gallery"
              className="inline-block text-[9px] tracking-[0.35em] uppercase text-[#1a1a1a] border border-[#1a1a1a] px-10 py-3.5 hover:bg-[#1a1a1a] hover:text-white transition-all duration-300"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
