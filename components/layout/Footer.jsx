// Site footer: closing line, navigation, contact, social links and a giant outlined wordmark.
import Reveal from "../ui/Reveal";
import { site } from "../../data/content";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Vision", href: "#vision" },
  { label: "Press", href: "#press" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-gold/15 bg-onyx pb-28 pt-24 lg:pb-10">
      <div className="container-x">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-sm font-serif text-3xl leading-tight text-ivory">{site.tagline}</p>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <p className="label text-gold">Navigate</p>
            <ul className="mt-6 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-ivory/65 transition-colors hover:text-gold">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="label text-gold">Contact</p>
            <ul className="mt-6 space-y-3 text-ivory/65">
              <li>{site.email}</li>
              <li>{site.phone}</li>
              <li>{site.address}</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="label text-gold">Follow</p>
            <ul className="mt-6 space-y-3">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url || "#"}
                    target={s.url ? "_blank" : undefined}
                    rel={s.url ? "noopener noreferrer" : undefined}
                    className="text-ivory/65 transition-colors hover:text-gold"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="text-outline mt-24 select-none whitespace-nowrap text-center font-serif text-[clamp(3rem,13vw,12rem)] leading-none"
        >
          {site.name}
        </p>

        <Reveal variant="line" className="mt-12 h-px bg-gold/40" />

        <div className="label mt-8 flex flex-col gap-4 text-stone md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name} · {site.company}
          </p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
            <a href="#top" className="hover:text-gold">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
