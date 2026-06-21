"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const LEFT_LINKS  = [
  { href: "/gallery", label: "Gallery" },
  { href: "/shop",    label: "Shop"    },
  { href: "/journal", label: "Journal" },
];
const RIGHT_LINKS = [
  { href: "/about",   label: "About"   },
  { href: "/gear",    label: "Gear"    },
  { href: "/contact", label: "Contact" },
];
const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

export default function Nav() {
  const pathname    = usePathname();
  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const isHome      = pathname === "/";
  const transparent = isHome && !scrolled;
  const col         = transparent ? "text-white/80" : "text-[#1a1a1a]";
  const linkClass   = (href: string) =>
    [
      "text-[10px] tracking-[0.15em] uppercase transition-opacity duration-200 hover:opacity-100",
      pathname.startsWith(href) ? "opacity-100" : "opacity-40",
      col,
    ].join(" ");

  return (
    <>
      <header
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          transparent
            ? "bg-transparent"
            : "bg-[#fafaf8]/95 backdrop-blur-sm border-b border-[#e8e8e4]",
        ].join(" ")}
      >
        {/* Desktop — everything grouped in the centre */}
        <div className="hidden md:flex h-14 items-center justify-center gap-8">

          {/* Left links */}
          <nav className="flex items-center gap-6">
            {LEFT_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className={linkClass(href)}>{label}</Link>
            ))}
          </nav>

          {/* Wordmark */}
          <Link
            href="/"
            className={[
              "font-[family-name:var(--font-heading)] text-sm tracking-[0.25em] uppercase hover:opacity-40 transition-opacity duration-200 whitespace-nowrap px-4",
              col,
            ].join(" ")}
          >
            Danny Jones
          </Link>

          {/* Right links */}
          <nav className="flex items-center gap-6">
            {RIGHT_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className={linkClass(href)}>{label}</Link>
            ))}
          </nav>
        </div>

        {/* Mobile */}
        <div className="flex md:hidden items-center justify-between h-14 px-6">
          <Link
            href="/"
            className={["font-[family-name:var(--font-heading)] text-sm tracking-[0.2em] uppercase hover:opacity-40 transition-opacity", col].join(" ")}
          >
            Danny Jones
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className={["hover:opacity-40 transition-opacity", col].join(" ")}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 bg-[#fafaf8] flex flex-col items-center justify-center gap-10 md:hidden">
          {ALL_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="font-[family-name:var(--font-heading)] text-3xl font-light tracking-widest text-[#1a1a1a] hover:opacity-40 transition-opacity"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
