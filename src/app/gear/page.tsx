import type { Metadata } from "next";

export const metadata: Metadata = { title: "Gear" };

const GEAR: Record<string, { name: string; note: string; affiliateUrl: string }[]> = {
  Cameras: [
    { name: "Sony A7R V",        note: "Primary body. 61MP for landscapes and prints.",  affiliateUrl: "#" },
    { name: "Sony A7C II",       note: "Travel/street body. Compact and discreet.",       affiliateUrl: "#" },
  ],
  Lenses: [
    { name: "Sony 16-35mm f/2.8 GM II", note: "Wide-angle workhorse for landscapes.",   affiliateUrl: "#" },
    { name: "Sony 85mm f/1.4 GM",       note: "Portraits and street compression.",        affiliateUrl: "#" },
    { name: "Sony 24-70mm f/2.8 GM II", note: "Versatile travel lens.",                  affiliateUrl: "#" },
  ],
  Bags: [
    { name: "Peak Design Travel Backpack 45L", note: "Carry-on, camera-ready.",          affiliateUrl: "#" },
    { name: "Peak Design Capture Clip",        note: "Hip access while hiking.",          affiliateUrl: "#" },
  ],
  Accessories: [
    { name: "Kase Wolverine Filter System",    note: "ND and polariser for landscapes.", affiliateUrl: "#" },
    { name: "Gitzo Traveller Tripod GT1545T",  note: "Compact carbon tripod.",           affiliateUrl: "#" },
    { name: "DJI Osmo Pocket 3",               note: "Quick video and behind-the-scenes.", affiliateUrl: "#" },
  ],
  Editing: [
    { name: "Adobe Lightroom Classic", note: "Primary RAW editing and library.",         affiliateUrl: "#" },
    { name: "Adobe Photoshop",         note: "Compositing and fine retouching.",         affiliateUrl: "#" },
    { name: "Calibrite ColorChecker",  note: "Monitor colour calibration.",              affiliateUrl: "#" },
  ],
};

export default function GearPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-28 pb-32">

      <div className="mb-16">
        <p className="text-[#999] text-xs tracking-[0.3em] uppercase mb-4">What I shoot with</p>
        <h1 className="font-[family-name:var(--font-heading)] text-5xl font-light text-[#1a1a1a]">
          Gear List
        </h1>
        <p className="text-[#999] text-sm mt-4 max-w-md leading-relaxed">
          Links are affiliate links — they cost you nothing extra and help keep this site running.
        </p>
      </div>

      <div className="max-w-2xl space-y-16">
        {Object.entries(GEAR).map(([category, items]) => (
          <div key={category}>
            <h2 className="font-[family-name:var(--font-heading)] text-xl text-[#1a1a1a] mb-6 pb-4 border-b border-[#e8e8e4]">
              {category}
            </h2>
            <ul className="space-y-6">
              {items.map((item) => (
                <li key={item.name} className="flex items-start justify-between gap-6">
                  <div>
                    <a
                      href={item.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="text-[#1a1a1a] hover:opacity-50 transition-opacity text-sm"
                    >
                      {item.name}
                    </a>
                    <p className="text-[#999] text-xs mt-0.5">{item.note}</p>
                  </div>
                  <a
                    href={item.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="text-[#999] hover:text-[#1a1a1a] text-xs tracking-widest uppercase shrink-0 transition-colors"
                  >
                    Buy →
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
