import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-28 pb-32">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

        <div className="relative aspect-[3/4] bg-[#f0f0ec] max-w-md">
          <Image
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=80"
            alt="Danny Jones — portrait placeholder"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-[#999] text-xs tracking-[0.3em] uppercase mb-6">About</p>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl font-light text-[#1a1a1a] mb-10">
            Danny Jones
          </h1>

          <div className="space-y-5 text-[#999] text-sm leading-[1.9] max-w-md">
            <p>[Your bio goes here — who you are, where you're from, what drives you to travel and photograph.]</p>
            <p>[A second paragraph about your photographic style — what you look for, what you try to capture.]</p>
            <p>[Publications, exhibitions, or clients worth mentioning.]</p>
          </div>

          <div className="mt-12 pt-10 border-t border-[#e8e8e4] flex flex-col gap-3">
            <Link href="/gear" className="text-[#999] hover:text-[#1a1a1a] transition-colors text-xs tracking-[0.15em] uppercase">
              View My Gear →
            </Link>
            <Link href="/contact" className="text-[#999] hover:text-[#1a1a1a] transition-colors text-xs tracking-[0.15em] uppercase">
              Commissions & Licensing →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
