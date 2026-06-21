import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#e8e8e4] py-14 px-6">
      <div className="flex flex-col items-center gap-8 text-center">

        <Link
          href="/"
          className="font-[family-name:var(--font-heading)] text-sm tracking-[0.2em] uppercase text-[#1a1a1a] hover:opacity-50 transition-opacity"
        >
          Danny Jones
        </Link>

        <nav className="flex flex-wrap justify-center gap-x-7 gap-y-3">
          {[
            ["/gallery", "Gallery"],
            ["/shop",    "Shop"],
            ["/journal", "Journal"],
            ["/about",   "About"],
            ["/gear",    "Gear"],
            ["/contact", "Contact"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="text-[#999] hover:text-[#1a1a1a] transition-colors text-[10px] tracking-[0.15em] uppercase"
            >
              {label}
            </Link>
          ))}
        </nav>

        <p className="text-[#ccc] text-[10px] tracking-[0.1em]">
          © {year} Danny Jones Photography. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
