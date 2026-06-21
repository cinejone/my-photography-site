import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-28 pb-32">

      <div className="max-w-lg">
        <p className="text-[#999] text-xs tracking-[0.3em] uppercase mb-4">Contact</p>
        <h1 className="font-[family-name:var(--font-heading)] text-5xl font-light text-[#1a1a1a] mb-4">
          Let&apos;s work together.
        </h1>
        <p className="text-[#999] text-sm leading-relaxed mb-16">
          Available for licensing, editorial commissions, and commercial projects.
          Response within 48 hours.
        </p>

        <form className="space-y-10">
          {[
            { label: "Name",    name: "name",    type: "text",  placeholder: "Your name" },
            { label: "Email",   name: "email",   type: "email", placeholder: "your@email.com" },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-xs tracking-[0.2em] uppercase text-[#999] mb-3">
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
            <label className="block text-xs tracking-[0.2em] uppercase text-[#999] mb-3">
              Enquiry Type
            </label>
            <select
              name="type"
              className="w-full bg-[#fafaf8] border-b border-[#e8e8e4] focus:border-[#1a1a1a] outline-none pb-3 text-[#999] text-sm transition-colors duration-200"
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
            <label className="block text-xs tracking-[0.2em] uppercase text-[#999] mb-3">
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
            className="text-xs tracking-[0.25em] uppercase text-[#1a1a1a] border border-[#1a1a1a] px-8 py-4 hover:bg-[#1a1a1a] hover:text-white transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
