import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Gallery — Danny Jones" };

const COUNTRIES = [
  { slug: "japan",     name: "Japan",     image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=900&q=80", count: 24 },
  { slug: "morocco",   name: "Morocco",   image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=900&q=80", count: 18 },
  { slug: "norway",    name: "Norway",    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=900&q=80", count: 31 },
  { slug: "vietnam",   name: "Vietnam",   image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=900&q=80", count: 22 },
  { slug: "jordan",    name: "Jordan",    image: "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?w=900&q=80", count: 14 },
  { slug: "iceland",   name: "Iceland",   image: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=900&q=80", count: 27 },
];

export default function GalleryPage() {
  return (
    <>
      {/* ── Page header ──────────────────────────────────────────── */}
      <div className="pt-36 pb-20 px-6 text-center border-b border-[#e8e8e4]">
        <p className="text-[9px] tracking-[0.45em] uppercase text-[#bbb] mb-5">Gallery</p>
        <h1
          className="font-[family-name:var(--font-heading)] text-5xl md:text-6xl font-light text-[#1a1a1a]"
          style={{ letterSpacing: "-0.01em" }}
        >
          By Country
        </h1>
      </div>

      {/* ── Preview strip — real photos ───────────────────────────── */}
      <div className="grid grid-cols-3 gap-px bg-[#e8e8e4]">
        {[
          { src: "/photos/slideshow/P1056476.jpg", aspect: "5/4" },
          { src: "/photos/slideshow/P1102329.jpg", aspect: "5/4" },
          { src: "/photos/slideshow/P1056285.jpg", aspect: "16/9" },
        ].map((photo) => (
          <div
            key={photo.src}
            className="relative bg-[#f0f0ec] overflow-hidden"
            style={{ aspectRatio: photo.aspect }}
          >
            <Image
              src={photo.src}
              alt="Gallery preview"
              fill
              sizes="33vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* ── Country grid ─────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 py-20 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {COUNTRIES.map((c) => (
            <Link key={c.slug} href={`/gallery/${c.slug}`} className="group block">
              <div className="relative overflow-hidden bg-[#f0f0ec]" style={{ aspectRatio: "3/2" }}>
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between">
                <p
                  className="font-[family-name:var(--font-heading)] text-xl text-[#1a1a1a] group-hover:opacity-50 transition-opacity duration-200"
                  style={{ letterSpacing: "-0.005em" }}
                >
                  {c.name}
                </p>
                <p className="text-[#ccc] text-[9px] tracking-[0.25em] uppercase">{c.count} photographs</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
