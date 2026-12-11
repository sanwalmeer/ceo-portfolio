"use client";

// 9. CONTACT & INVESTOR INQUIRY — "The Private Office" (Chapter VIII).
// A tabbed form that asks different questions depending on who is reaching out.
//
// HOW SENDING WORKS (for now): on submit, the visitor's email app opens with the
// inquiry already written and addressed to site.email. No server is needed.
// Later this can be upgraded to send automatically via app/api/contact/route.js.
import { useState } from "react";
import Button from "../ui/Button";
import SectionLabel from "../ui/SectionLabel";
import Reveal from "../ui/Reveal";
import RevealText from "../ui/RevealText";
import { contact, site } from "../../data/content";

// Which fields each tab shows
const tabs = [
  { id: "investor", label: "Investor / LP", fields: ["name", "email", "company", "range", "region", "message"] },
  { id: "partnership", label: "Joint Venture / Land", fields: ["name", "email", "company", "location", "message"] },
  { id: "media", label: "Media / Speaking", fields: ["name", "email", "outlet", "date", "message"] },
  { id: "general", label: "General", fields: ["name", "email", "message"] },
];

// How each field looks
const fieldConfig = {
  name: { label: "Full name", type: "text", required: true, autoComplete: "name" },
  email: { label: "Email address", type: "email", required: true, autoComplete: "email" },
  company: { label: "Company / Fund", type: "text", autoComplete: "organization" },
  range: { label: "Investment range", type: "select", options: contact.investmentRanges },
  region: { label: "Region of interest", type: "text" },
  location: { label: "Location of opportunity", type: "text" },
  outlet: { label: "Publication / Event", type: "text" },
  date: { label: "Preferred date", type: "date" },
  message: { label: "Message", type: "textarea", required: true },
};

const inputClasses =
  "peer w-full border-b border-ivory/20 bg-transparent pb-3 pt-7 text-ivory outline-none transition-colors duration-300 focus:border-gold";
const floatingLabel =
  "pointer-events-none absolute left-0 transition-all duration-300 text-ivory/50 top-7 " +
  "peer-focus:top-0 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-gold " +
  "peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.2em]";
const fixedLabel = "label pointer-events-none absolute left-0 top-0 text-ivory/50";

function Field({ name }) {
  const f = fieldConfig[name];
  const id = `field-${name}`;
  const labelText = f.label + (f.required ? " *" : "");

  return (
    <div className={`relative ${f.type === "textarea" ? "md:col-span-2" : ""}`}>
      {f.type === "textarea" && (
        <textarea id={id} name={name} rows={4} required={f.required} placeholder=" " className={`${inputClasses} resize-none`} />
      )}
      {f.type === "select" && (
        <select id={id} name={name} defaultValue="" className={`${inputClasses} cursor-pointer`}>
          <option value="" disabled className="bg-navy">Select a range</option>
          {f.options.map((o) => (
            <option key={o} value={o} className="bg-navy">{o}</option>
          ))}
        </select>
      )}
      {!["textarea", "select"].includes(f.type) && (
        <input
          id={id}
          name={name}
          type={f.type}
          required={f.required}
          autoComplete={f.autoComplete}
          placeholder=" "
          className={`${inputClasses} ${f.type === "date" ? "[color-scheme:dark]" : ""}`}
        />
      )}
      <label htmlFor={id} className={f.type === "select" || f.type === "date" ? fixedLabel : floatingLabel}>
        {labelText}
      </label>
    </div>
  );
}

export default function Contact() {
  const [activeTab, setActiveTab] = useState("investor");
  const [sent, setSent] = useState(false);
  const tab = tabs.find((t) => t.id === activeTab);
  // Hide the investment-range field until ranges are added in content.js
  const fields = tab.fields.filter((name) => name !== "range" || contact.investmentRanges.length > 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [`Inquiry type: ${tab.label}`, ""];
    for (const name of fields) {
      const value = String(data.get(name) || "").trim();
      if (value) lines.push(name === "message" ? `\n${value}` : `${fieldConfig[name].label}: ${value}`);
    }
    const subject = `${tab.label} inquiry — ${data.get("name")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  };

  const phoneDigits = site.phone.replace(/[^\d+]/g, "");
  const details = [
    { label: "Office", value: site.address },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Phone", value: site.phone, href: `tel:${phoneDigits}` },
    { label: "WhatsApp", value: "Message the office", href: `https://wa.me/${phoneDigits.replace("+", "")}`, external: true },
  ];

  return (
    <section id="contact" className="grain bg-navy pt-12 pb-10 md:pt-14 md:pb-12 lg:pt-16 lg:pb-12">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-8">
        {/* Left: heading + contact details */}
        <div className="min-w-0 lg:col-span-5">
          <SectionLabel chapter="VIII">The Private Office</SectionLabel>
          <RevealText as="h2" className="mt-5 font-serif text-5xl leading-[1.02] text-ivory md:text-6xl lg:text-7xl">
            {contact.heading}
          </RevealText>
          <Reveal as="p" delay={0.1} className="mt-6 max-w-md text-lg leading-relaxed text-ivory/65">
            {contact.intro}
          </Reveal>

          <dl className="mt-10 space-y-5">
            {details.map((d) => (
              <div key={d.label} className="border-t border-ivory/10 pt-5">
                <dt className="label text-gold">{d.label}</dt>
                <dd className="mt-2 text-ivory/80">
                  {d.href ? (
                    <a
                      href={d.href}
                      {...(d.external && { target: "_blank", rel: "noopener noreferrer" })}
                      className="transition-colors hover:text-gold"
                    >
                      {d.value}
                      {d.external && " ↗"}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          {site.bookingUrl && (
            <Button href={site.bookingUrl} variant="outline" className="mt-10" target="_blank" rel="noopener noreferrer">
              Book a Call
            </Button>
          )}
        </div>

        {/* Right: the inquiry form */}
        <div className="min-w-0 lg:col-span-6 lg:col-start-7">
          {sent ? (
            <div className="flex h-full min-h-[24rem] flex-col justify-center border border-gold/25 p-10 md:p-14" role="status">
              <p className="label text-gold">Almost there</p>
              <p className="mt-6 font-serif text-4xl leading-tight text-ivory md:text-5xl">Thank you.</p>
              <p className="mt-4 max-w-md text-ivory/65">
                Your email app has opened with your inquiry addressed to{" "}
                <a href={`mailto:${site.email}`} className="text-gold underline-offset-4 hover:underline">{site.email}</a>.
                Press send to deliver it.
                {contact.responseTime && ` The office will respond within ${contact.responseTime} business day(s).`}
              </p>
              <button type="button" onClick={() => setSent(false)} className="label mt-10 self-start text-ivory/60 hover:text-gold">
                ← Back to the form
              </button>
            </div>
          ) : (
            <>
              <div role="group" aria-label="Inquiry type" className="no-scrollbar flex gap-1 overflow-x-auto border-b border-ivory/10">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={activeTab === t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`label -mb-px shrink-0 border-b px-4 py-4 transition-colors duration-300 ${
                      activeTab === t.id ? "border-gold text-gold" : "border-transparent text-ivory/50 hover:text-ivory"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-2">
                {fields.map((name) => (
                  <Field key={name} name={name} />
                ))}

                <label className="flex items-start gap-3 text-sm text-ivory/55 md:col-span-2">
                  <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-gold" />
                  I agree that my details may be used to respond to this inquiry.
                </label>

                <div className="md:col-span-2">
                  <Button type="submit" className="w-full md:w-auto">
                    Send Inquiry →
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
