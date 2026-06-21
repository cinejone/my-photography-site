import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sydney → London" };

const LEGS = [
  { from: "Sydney, AUS",         to: "Darwin, AUS",         km: 3900,  status: "planned" },
  { from: "Darwin, AUS",         to: "Dili, Timor-Leste",   km: 820,   status: "planned" },
  { from: "Dili, Timor-Leste",   to: "Bali, Indonesia",     km: 600,   status: "planned" },
  { from: "Bali, Indonesia",     to: "Singapore",            km: 2100,  status: "planned" },
  { from: "Singapore",           to: "Bangkok, Thailand",    km: 1500,  status: "planned" },
  { from: "Bangkok, Thailand",   to: "Mandalay, Myanmar",    km: 900,   status: "planned" },
  { from: "Mandalay, Myanmar",   to: "Kolkata, India",       km: 1400,  status: "planned" },
  { from: "Kolkata, India",      to: "Delhi, India",         km: 1500,  status: "planned" },
  { from: "Delhi, India",        to: "Islamabad, Pakistan",  km: 600,   status: "planned" },
  { from: "Islamabad, Pakistan", to: "Tehran, Iran",         km: 2200,  status: "planned" },
  { from: "Tehran, Iran",        to: "Istanbul, Turkey",     km: 2200,  status: "planned" },
  { from: "Istanbul, Turkey",    to: "Sofia, Bulgaria",      km: 550,   status: "planned" },
  { from: "Sofia, Bulgaria",     to: "Vienna, Austria",      km: 900,   status: "planned" },
  { from: "Vienna, Austria",     to: "London, UK",           km: 1400,  status: "planned" },
];

const TOTAL_KM = LEGS.reduce((sum, l) => sum + l.km, 0);

export default function TripPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-28 pb-32">

      <div className="mb-20">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#b8975a] animate-pulse" />
          <p className="text-[#999] text-xs tracking-[0.3em] uppercase">Upcoming Journey</p>
        </div>
        <h1 className="font-[family-name:var(--font-heading)] text-6xl md:text-8xl font-light text-[#1a1a1a] leading-none">
          Sydney<br />
          <span className="text-[#e8e8e4]">→</span><br />
          London
        </h1>
        <p className="text-[#999] text-sm mt-8 max-w-md leading-relaxed">
          A solo motorcycle journey across ~{Math.round(TOTAL_KM / 1000)}k km and 20+ countries.
          Updates, photos and stories will appear in the{" "}
          <a href="/journal" className="text-[#1a1a1a] underline underline-offset-2">Journal</a>{" "}
          as the journey unfolds.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-20 border-y border-[#e8e8e4] py-12">
        {[
          { label: "Total Distance", value: `~${Math.round(TOTAL_KM / 1000)}k km` },
          { label: "Countries",      value: "20+" },
          { label: "Completed",      value: "0%" },
          { label: "Departs",        value: "2026" },
        ].map((s) => (
          <div key={s.label}>
            <p className="text-[#999] text-xs tracking-[0.2em] uppercase mb-2">{s.label}</p>
            <p className="font-[family-name:var(--font-heading)] text-4xl font-light text-[#1a1a1a]">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Route */}
      <h2 className="font-[family-name:var(--font-heading)] text-2xl font-light text-[#1a1a1a] mb-8">
        The Route
      </h2>
      <div className="divide-y divide-[#e8e8e4]">
        {LEGS.map((leg, i) => (
          <div key={i} className="flex items-center justify-between py-4 gap-4">
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-[#e8e8e4] shrink-0" />
              <div>
                <p className="text-[#1a1a1a] text-sm">{leg.from}</p>
                <p className="text-[#999] text-xs">→ {leg.to}</p>
              </div>
            </div>
            <p className="text-[#999] text-xs shrink-0">{leg.km.toLocaleString()} km</p>
          </div>
        ))}
      </div>
    </div>
  );
}
