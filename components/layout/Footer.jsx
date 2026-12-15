// Site footer: closing line, navigation, contact, social links and a giant outlined wordmark.
import Image from "next/image";
import Reveal from "../ui/Reveal";
import { navigation, site } from "../../data/content";

const footerLinks = [...navigation, { label: "Contact", href: "#contact" }];

export default function Footer() {
  const year = new Date().getFullYear();
  const phoneDigits = site.phone.replace(/[^\d+]/g, "");

  return (
    <footer className="grain overflow-hidden border-t border-gold/15 bg-navy-deep pb-28 pt-12 md:pt-14 lg:pb-10">
      <div className="container-x">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-12 lg:col-span-4">
            {site.companyLogo ? (
              <div>
                <p className="label text-ivory/50">{site.title} of</p>
                <Image
                  src={site.companyLogo}
                  alt={site.company}
                  width={488}
                  height={258}
                  className="mt-4 h-14 w-auto md:h-16"
                />
              </div>
            ) : (
              <p className="label text-gold">{site.company}</p>
            )}
            <p className="mt-6 max-w-sm font-serif text-3xl italic leading-tight text-ivory md:text-4xl">{site.tagline}</p>
            {site.companyUrl && (
              <a
                href={site.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="label mt-8 inline-block border-b border-gold/40 pb-1 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
              >
                Visit {site.companyUrl.replace(/^https?:\/\//, "")} ↗
              </a>
            )}
          </div>

          <div className="md:col-span-3 lg:col-span-2 lg:col-start-6">
            <p className="label text-gold">Navigate</p>
            <ul className="mt-6 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-ivory/65 transition-colors hover:text-gold">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 lg:col-span-3">
            <p className="label text-gold">Contact</p>
            <ul className="mt-6 space-y-3 text-ivory/65">
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-gold">{site.email}</a>
              </li>
              <li>
                <a href={`tel:${phoneDigits}`} className="transition-colors hover:text-gold">{site.phone}</a>
              </li>
              <li>{site.address}</li>
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-span-2">
            <p className="label text-gold">Follow</p>
            <ul className="mt-6 space-y-3">
              {site.social
                .filter((s) => s.url)
                .map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ivory/65 transition-colors hover:text-gold"
                    >
                      {s.label} ↗
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="text-outline mt-16 select-none md:mt-24 whitespace-nowrap text-center font-serif text-[clamp(1.5rem,8.2vw,8rem)] leading-none [-webkit-text-stroke:1px_var(--color-gold)]"
        >
          {site.name}
        </p>

        <Reveal variant="line" className="mt-12 h-px bg-gold/40" />

        <div className="label mt-8 flex flex-col gap-4 text-stone md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name} · {site.company}
          </p>
          <a href="#top" className="hover:text-gold">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
