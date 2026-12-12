// 2b. BUSINESS VENTURES — the two companies, side by side with equal weight
// (placed between Chapter I "The Founder" and Chapter II "Leadership Philosophy").
//
// Each column: image (same 4:3 frame), logo or wordmark, sector, name, short introduction and a
// footer line. Two equal columns on tablet/desktop; stacked on phones.
// Content: `ventures` in data/content.js. A company without a photo shows a branded panel.
import Image from "next/image";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";
import RevealText from "../ui/RevealText";
import SectionLabel from "../ui/SectionLabel";
import { ventures } from "../../data/content";

// Shown when a company has no photo yet: a quiet charcoal panel with a fine gold frame and the
// company's initials — clearly a brand panel, not a stand-in photograph.
function BrandPanel({ name, sector }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div role="img" aria-label={`${name} — ${sector}`} className="placeholder-dark absolute inset-0 flex items-center justify-center">
      <span aria-hidden="true" className="absolute inset-4 border border-gold/25 md:inset-5" />
      <span aria-hidden="true" className="text-outline select-none font-serif text-[clamp(5rem,12vw,10rem)] leading-none tracking-[-0.02em]">
        {initials}
      </span>
      <span className="label absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-gold/80 md:bottom-10">{sector}</span>
    </div>
  );
}

function VentureCard({ venture, index }) {
  const external = venture.url?.startsWith("http");
  return (
    <Reveal as="article" delay={index * 0.12} className="group flex flex-col">
      {/* image — identical frame for both companies */}
      <div className="relative aspect-[4/3] overflow-hidden bg-navy">
        {venture.image ? (
          <Photo
            src={venture.image}
            alt={venture.imageAlt || venture.name}
            caption={venture.name}
            tone="dark"
            className="h-full w-full"
            imgClassName="transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.05]"
            sizes="(min-width: 768px) 45vw, 100vw"
          />
        ) : (
          <BrandPanel name={venture.name} sector={venture.sector} />
        )}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-charcoal/40 via-transparent to-transparent" />
      </div>

      {/* logo row — fixed height so both columns line up */}
      <div className="mt-8 flex h-14 items-center md:h-16">
        {venture.logo ? (
          <Image
            src={venture.logo}
            alt={`${venture.name} logo`}
            width={venture.logoSize?.[0] ?? 488}
            height={venture.logoSize?.[1] ?? 258}
            // wide (horizontal) logos are drawn a little shorter so both logos carry similar weight
            className={`w-auto ${(venture.logoSize?.[0] ?? 2) / (venture.logoSize?.[1] ?? 1) > 3 ? "h-11 md:h-12" : "h-full"}`}
          />
        ) : (
          <span className="flex h-full items-center gap-4">
            <span aria-hidden="true" className="h-full w-px bg-gold/60" />
            <span className="font-serif text-2xl font-medium uppercase leading-none tracking-[0.18em] text-ivory md:text-[1.7rem]">
              {venture.name}
            </span>
          </span>
        )}
      </div>

      <p className="label mt-6 text-gold">{venture.sector}</p>
      <h3 className="mt-3 font-serif text-3xl leading-tight text-ivory md:text-4xl">{venture.name}</h3>
      <p className="mt-4 max-w-xl leading-relaxed text-ivory/65">{venture.text}</p>

      {/* footer line */}
      <div className="mt-auto pt-8">
        <div className="flex items-center justify-between gap-6 border-t border-ivory/10 pt-5">
          <span className="label text-ivory/50">{venture.meta}</span>
          {venture.url && (
            <a
              href={venture.url}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="label shrink-0 whitespace-nowrap text-ivory/70 transition-colors duration-300 hover:text-gold"
            >
              Visit website ↗
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Ventures() {
  if (!ventures?.items?.length) return null;
  return (
    <section id="ventures" className="grain bg-charcoal text-ivory pt-10 pb-8 md:pt-12 md:pb-10 lg:pt-12 lg:pb-10">
      <div className="container-x">
        <SectionLabel>Business Ventures</SectionLabel>
        <RevealText as="h2" className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
          {ventures.heading}
        </RevealText>

        <div className="mt-12 grid gap-16 md:grid-cols-2 md:gap-10 lg:mt-14 lg:gap-16">
          {ventures.items.map((v, i) => (
            <VentureCard key={v.name} venture={v} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
