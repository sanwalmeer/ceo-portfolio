// 8. MEDIA & PRESS (Chapter VII) — scrolling publication logos and featured articles.
// If there is no press at all, the whole section is hidden.
import Image from "next/image";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import { press } from "../../data/content";

export default function Press() {
  const logos = press.logos.filter((l) => l.name);
  const articles = press.articles.filter((a) => a.headline);
  if (!logos.length && !articles.length) return null;

  return (
    <section id="press" className="overflow-hidden bg-ivory py-28 text-onyx md:py-40 lg:py-52">
      <div className="container-x">
        <SectionLabel chapter="VII" tone="light">
          In the Press
        </SectionLabel>
        <Reveal as="h2" className="mt-8 font-serif text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
          As featured in
        </Reveal>
      </div>

      {/* Logo strip — scrolls slowly, pauses on hover. The list is doubled for a seamless loop. */}
      {logos.length > 0 && (
        <div className="mt-16 border-y border-onyx/10 py-10">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[...logos, ...logos].map((logo, i) => (
              <div key={i} aria-hidden={i >= logos.length} className="flex items-center px-10 md:px-16">
                {logo.src ? (
                  <Image src={logo.src} alt={logo.name} width={160} height={48} className="h-8 w-auto opacity-50 grayscale" />
                ) : (
                  <span className="whitespace-nowrap font-serif text-3xl text-onyx/35 md:text-4xl">{logo.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {articles.length > 0 && (
        <div className="container-x">
          <div className="mt-20 grid gap-px border border-onyx/10 bg-onyx/10 md:grid-cols-3">
            {articles.map((article, i) => (
              <Reveal key={i} delay={i * 0.1} className="bg-ivory">
                <a
                  href={article.url || undefined}
                  target={article.url ? "_blank" : undefined}
                  rel={article.url ? "noopener noreferrer" : undefined}
                  className="group flex h-full min-h-[18rem] flex-col p-8 lg:p-10"
                >
                  <p className="label text-gold-deep">
                    {article.outlet} · {article.date}
                  </p>
                  <h3 className="mt-6 flex-1 font-serif text-2xl leading-snug md:text-3xl">{article.headline}</h3>
                  <span className="label mt-10 text-onyx/60 transition-colors group-hover:text-gold-deep">
                    Read Article →
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
