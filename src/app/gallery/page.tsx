import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Gallery" };

const COUNTRIES = [
  { slug: "japan",   name: "Japan",   image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=900&q=80", count: 24 },
  { slug: "morocco", name: "Morocco", image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=900&q=80", count: 18 },
  { slug: "norway",  name: "Norway",  image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=900&q=80", count: 31 },
  { slug: "vietnam", name: "Vietnam", image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=900&q=80", count: 22 },
  { slug: "jordan",  name: "Jordan",  image: "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?w=900&q=80", count: 14 },
  { slug: "iceland", name: "Iceland", image: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=900&q=80", count: 27 },
];

export default function GalleryPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-28 pb-32">

      <div className="mb-16">
        <p className="text-[#999] text-xs tracking-[0.3em] uppercase mb-4">Gallery</p>
        <h1 className="font-[family-name:var(--font-heading)] text-5xl font-light text-[#1a1a1a]">
          By Country
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14">
        {COUNTRIES.map((c) => (
          <Link key={c.slug} href={`/gallery/${c.slug}`} className="group block">
            <div className="relative aspect-[3/2] overflow-hidden bg-[#f0f0ec]">
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <p className="font-[family-name:var(--font-heading)] text-xl text-[#1a1a1a] group-hover:opacity-60 transition-opacity duration-200">
                {c.name}
              </p>
              <p className="text-[#999] text-xs tracking-widest">{c.count} photographs</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
