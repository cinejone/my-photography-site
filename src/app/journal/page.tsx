import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Journal" };

const ENTRIES = [
  { slug: "ha-giang-loop",   country: "Vietnam", date: "June 2025",     title: "Six weeks on the Ha Giang Loop",   excerpt: "Winding mountain passes, rice terraces in morning fog, and the kind of silence you only find far from anything familiar." },
  { slug: "wadi-rum",        country: "Jordan",  date: "April 2025",    title: "Wadi Rum at 4am",                  excerpt: "Sleeping under the Milky Way in the red desert, then watching the first light turn the sandstone rose." },
  { slug: "tokyo-monsoon",   country: "Japan",   date: "February 2025", title: "Shooting Tokyo in the rain",       excerpt: "Umbrellas, neon reflections, and the way a city slows down when the sky falls." },
  { slug: "atlas-mountains", country: "Morocco", date: "November 2024", title: "Over the Atlas, into the desert",  excerpt: "Three days crossing the High Atlas by shared taxi, then five days on foot in the Sahara." },
];

export default function JournalPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-28 pb-32">

      <div className="mb-16">
        <p className="text-[#999] text-xs tracking-[0.3em] uppercase mb-4">Journal</p>
        <h1 className="font-[family-name:var(--font-heading)] text-5xl font-light text-[#1a1a1a]">
          Stories from the road
        </h1>
      </div>

      <div className="divide-y divide-[#e8e8e4]">
        {ENTRIES.map((entry) => (
          <Link
            key={entry.slug}
            href={`/journal/${entry.slug}`}
            className="group flex flex-col md:flex-row md:items-baseline justify-between gap-4 py-10"
          >
            <div className="flex-1 max-w-xl">
              <p className="text-[#999] text-xs tracking-[0.2em] uppercase mb-3">
                {entry.country} · {entry.date}
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-light text-[#1a1a1a] group-hover:opacity-50 transition-opacity duration-200 mb-3">
                {entry.title}
              </h2>
              <p className="text-[#999] text-sm leading-relaxed">{entry.excerpt}</p>
            </div>
            <span className="text-[#999] group-hover:text-[#1a1a1a] text-xs tracking-[0.15em] uppercase transition-colors shrink-0">
              Read →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
