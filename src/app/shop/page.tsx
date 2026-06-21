import type { Metadata } from "next";

export const metadata: Metadata = { title: "Print Shop" };

const TIERS = [
  {
    name:        "Open Edition",
    tag:         "POD",
    description: "Printed on demand via Gelato. Museum-quality giclée on Hahnemühle Photo Rag. Ships worldwide.",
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
    description: "One print exists. Certificate of authenticity auto-generated on purchase with a unique verification URL. Once sold, permanently retired.",
    priceFrom:   "$1,200",
  },
];

export default function ShopPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-28 pb-32">

      <div className="mb-20">
        <p className="text-[#999] text-xs tracking-[0.3em] uppercase mb-4">Print Shop</p>
        <h1 className="font-[family-name:var(--font-heading)] text-5xl font-light text-[#1a1a1a] max-w-lg">
          Own a piece of the journey.
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#e8e8e4]">
        {TIERS.map((tier) => (
          <div key={tier.name} className="bg-[#fafaf8] p-10 flex flex-col gap-8">
            <div>
              <p className="text-[#999] text-xs tracking-[0.2em] uppercase mb-3">{tier.tag}</p>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-light text-[#1a1a1a]">
                {tier.name}
              </h2>
            </div>
            <p className="text-[#999] text-sm leading-relaxed flex-1">{tier.description}</p>
            <div>
              <p className="text-[#999] text-xs mb-1">From</p>
              <p className="font-[family-name:var(--font-heading)] text-4xl text-[#1a1a1a]">
                {tier.priceFrom}
              </p>
            </div>
            <button className="text-xs tracking-[0.2em] uppercase text-[#1a1a1a] border border-[#1a1a1a] px-6 py-3 hover:bg-[#1a1a1a] hover:text-white transition-all duration-300 text-left">
              Browse Prints →
            </button>
          </div>
        ))}
      </div>

      <p className="text-[#999] text-xs mt-12 max-w-lg leading-relaxed">
        All prints are produced to archival standards. Secure Stripe payments.
        Licensing enquiries via the <a href="/contact" className="text-[#1a1a1a] underline underline-offset-2">contact page</a>.
      </p>
    </div>
  );
}
