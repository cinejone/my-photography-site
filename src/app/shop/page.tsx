import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "Print Shop — Danny Jones" };

const TIERS = [
  {
    name:        "Open Edition",
    tag:         "Print on demand",
    description: "Printed via Gelato. Museum-quality giclée on Hahnemühle Photo Rag. Ships worldwide.",
    priceFrom:   "$89",
  },
  {
    name:        "Limited Edition",
    tag:         "Numbered · Edition of 25",
    description: "Hand-numbered, signed editions of 25. Archival pigment ink on fine art paper. Certificate of authenticity included.",
    priceFrom:   "$349",
  },
  {
    name:        "1-of-1 Collector",
    tag:         "Unique · Never reprinted",
    description: "One print exists. Certificate of authenticity auto-generated on purchase. Once sold, permanently retired.",
    priceFrom:   "$1,200",
  },
];

export default function ShopPage() {
  return (
    <>
      {/* ── Page header ──────────────────────────────────────────── */}
      <div className="pt-36 pb-20 px-6 text-center border-b border-[#e8e8e4]">
        <p className="text-[9px] tracking-[0.45em] uppercase text-[#bbb] mb-5">Print Shop</p>
        <h1
          className="font-[family-name:var(--font-heading)] text-5xl md:text-6xl font-light text-[#1a1a1a]"
          style={{ letterSpacing: "-0.01em" }}
        >
          Own a piece of the journey.
        </h1>
        <p className="text-[#aaa] text-sm mt-6 max-w-xs mx-auto leading-relaxed">
          Archival standards. Signed and numbered. Printed to last a lifetime.
        </p>
      </div>

      {/* ── Featured image ───────────────────────────────────────── */}
      <div className="relative w-full overflow-hidden bg-[#f0f0ec]" style={{ aspectRatio: "21/6" }}>
        <Image
          src="/photos/slideshow/P1091238.jpg"
          alt="Print preview"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
      </div>

      {/* ── Tier grid ────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#e8e8e4]">
          {TIERS.map((tier) => (
            <div key={tier.name} className="bg-[#fafaf8] p-10 flex flex-col gap-8">
              <div>
                <p className="text-[9px] tracking-[0.3em] uppercase text-[#bbb] mb-4">{tier.tag}</p>
                <h2
                  className="font-[family-name:var(--font-heading)] text-2xl font-light text-[#1a1a1a]"
                  style={{ letterSpacing: "-0.005em" }}
                >
                  {tier.name}
                </h2>
              </div>
              <p className="text-[#999] text-sm leading-relaxed flex-1">{tier.description}</p>
              <div>
                <p className="text-[#ccc] text-[9px] tracking-[0.2em] uppercase mb-2">From</p>
                <p className="font-[family-name:var(--font-heading)] text-4xl text-[#1a1a1a]">
                  {tier.priceFrom}
                </p>
              </div>
              <button className="text-[9px] tracking-[0.3em] uppercase text-[#1a1a1a] border border-[#1a1a1a] px-6 py-3.5 hover:bg-[#1a1a1a] hover:text-white transition-all duration-300 text-left">
                Browse Prints →
              </button>
            </div>
          ))}
        </div>

        <p className="text-[#ccc] text-[10px] tracking-[0.05em] mt-12 max-w-lg leading-relaxed mx-auto text-center">
          All prints are produced to archival standards. Secure Stripe payments.
          Licensing enquiries via the <a href="/contact" className="text-[#999] hover:text-[#1a1a1a] transition-colors underline underline-offset-4">contact page</a>.
        </p>
      </div>
    </>
  );
}
