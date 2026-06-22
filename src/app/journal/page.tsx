import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Journal — Danny Jones" };

const ENTRIES = [
  {
    slug:    "ha-giang-loop",
    country: "Vietnam",
    date:    "June 2025",
    title:   "Six weeks on the Ha Giang Loop",
    excerpt: "Winding mountain passes, rice terraces in morning fog, and the kind of silence you only find far from anything familiar.",
    image:   "/photos/slideshow/P1056285.jpg",
    aspect:  "16/9",
  },
  {
    slug:    "wadi-rum",
    country: "Jordan",
    date:    "April 2025",
    title:   "Wadi Rum at 4am",
    excerpt: "Sleeping under the Milky Way in the red desert, then watching the first light turn the sandstone rose.",
    image:   "/photos/slideshow/P1091238.jpg",
    aspect:  "5/4",
  },
  {
    slug:    "tokyo-monsoon",
    country: "Japan",
    date:    "February 2025",
    title:   "Shooting Tokyo in the rain",
    excerpt: "Umbrellas, neon reflections, and the way a city slows down when the sky falls.",
    image:   "/photos/slideshow/IMG_5694.jpg",
    aspect:  "5/4",
  },
  {
    slug:    "atlas-mountains",
    country: "Morocco",
    date:    "November 2024",
    title:   "Over the Atlas, into the desert",
    excerpt: "Three days crossing the High Atlas by shared taxi, then five days on foot in the Sahara.",
    image:   "/photos/slideshow/P1078742.jpg",
    aspect:  "5/4",
  },
];

export default function JournalPage() {
  return (
    <>
      {/* ── Page header ──────────────────────────────────────────── */}
      <div className="pt-36 pb-20 px-6 text-center border-b border-[#e8e8e4]">
        <p className="text-[9px] tracking-[0.45em] uppercase text-[#bbb] mb-5">Journal</p>
        <h1
          className="font-[family-name:var(--font-heading)] text-5xl md:text-6xl font-light text-[#1a1a1a]"
          style={{ letterSpacing: "-0.01em" }}
        >
          Stories from the road
        </h1>
      </div>

      {/* ── Entry list ───────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 py-16 pb-32">
        <div className="space-y-0 divide-y divide-[#e8e8e4]">
          {ENTRIES.map((entry, i) => (
            <Link
              key={entry.slug}
              href={`/journal/${entry.slug}`}
              className="group grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-14 py-14 items-center"
            >
              {/* Lead image — alternates side on desktop */}
              <div
                className={[
                  "relative overflow-hidden bg-[#f0f0ec]",
                  i % 2 === 0 ? "" : "md:order-last",
                ].join(" ")}
                style={{ aspectRatio: entry.aspect }}
              >
                <Image
                  src={entry.image}
                  alt={entry.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              {/* Text */}
              <div className={i % 2 === 0 ? "" : "md:order-first"}>
                <p className="text-[9px] tracking-[0.35em] uppercase text-[#bbb] mb-4">
                  {entry.country} · {entry.date}
                </p>
                <h2
                  className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-light text-[#1a1a1a] group-hover:opacity-50 transition-opacity duration-300 mb-5"
                  style={{ letterSpacing: "-0.005em" }}
                >
                  {entry.title}
                </h2>
                <p className="text-[#999] text-sm leading-[1.85] mb-8 max-w-md">
                  {entry.excerpt}
                </p>
                <span className="text-[9px] tracking-[0.3em] uppercase text-[#bbb] group-hover:text-[#1a1a1a] transition-colors duration-200">
                  Read →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
