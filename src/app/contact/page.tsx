import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "Contact — Danny Jones" };

export default function ContactPage() {
  return (
    <>
      {/* ── Page header ──────────────────────────────────────────── */}
      <div className="pt-36 pb-20 px-6 text-center border-b border-[#e8e8e4]">
        <p className="text-[9px] tracking-[0.45em] uppercase text-[#bbb] mb-5">Contact</p>
        <h1
          className="font-[family-name:var(--font-heading)] text-5xl md:text-6xl font-light text-[#1a1a1a]"
          style={{ letterSpacing: "-0.01em" }}
        >
          Let&apos;s work together.
        </h1>
        <p className="text-[#aaa] text-sm mt-6 max-w-sm mx-auto leading-relaxed">
          Available for licensing, editorial commissions, and commercial projects. Response within 48 hours.
        </p>
      </div>

      {/* ── Form + photo ─────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 py-24 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Form */}
          <form className="space-y-10">
            {[
              { label: "Name",  name: "name",  type: "text",  placeholder: "Your name" },
              { label: "Email", name: "email", type: "email", placeholder: "your@email.com" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-[9px] tracking-[0.35em] uppercase text-[#bbb] mb-3">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  required
                  placeholder={field.placeholder}
                  className="w-full bg-transparent border-b border-[#e8e8e4] focus:border-[#1a1a1a] outline-none pb-3 text-[#1a1a1a] text-sm placeholder:text-[#ccc] transition-colors duration-200"
                />
              </div>
            ))}

            <div>
              <label className="block text-[9px] tracking-[0.35em] uppercase text-[#bbb] mb-3">
                Enquiry Type
              </label>
              <select
                name="type"
                className="w-full bg-transparent border-b border-[#e8e8e4] focus:border-[#1a1a1a] outline-none pb-3 text-[#999] text-sm transition-colors duration-200 cursor-pointer"
              >
                <option value="">Select one</option>
                <option value="licensing">Image Licensing</option>
                <option value="commission">Editorial Commission</option>
                <option value="commercial">Commercial Project</option>
                <option value="print">Print Enquiry</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-[9px] tracking-[0.35em] uppercase text-[#bbb] mb-3">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Tell me about your project…"
                className="w-full bg-transparent border-b border-[#e8e8e4] focus:border-[#1a1a1a] outline-none pb-3 text-[#1a1a1a] text-sm placeholder:text-[#ccc] transition-colors duration-200 resize-none"
              />
            </div>

            <button
              type="submit"
              className="text-[9px] tracking-[0.35em] uppercase text-[#1a1a1a] border border-[#1a1a1a] px-10 py-3.5 hover:bg-[#1a1a1a] hover:text-white transition-all duration-300"
            >
              Send Message
            </button>
          </form>

          {/* Side photo */}
          <div className="hidden lg:block sticky top-28">
            <div className="relative bg-[#f0f0ec]" style={{ aspectRatio: "4/5" }}>
              <Image
                src="/photos/slideshow/P1103026.jpg"
                alt="From the field"
                fill
                sizes="45vw"
                className="object-cover"
              />
            </div>
            <p className="text-[#ccc] text-[9px] tracking-[0.2em] uppercase mt-4">
              From the field
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
