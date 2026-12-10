// 3. LEADERSHIP PHILOSOPHY (Chapter II) — a defining quote and guiding principles.
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import { philosophy, site } from "../../data/content";

const roman = ["I", "II", "III", "IV", "V", "VI"];

export default function Philosophy() {
  return (
    <section className="bg-onyx py-28 md:py-40 lg:py-52">
      <div className="container-x">
        <SectionLabel chapter="II">Leadership Philosophy</SectionLabel>

        <Reveal
          as="blockquote"
          className="mt-12 max-w-5xl font-serif text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.08] text-ivory"
        >
          <span className="text-gold">“</span>
          {philosophy.quote}
          <span className="text-gold">”</span>
        </Reveal>
        <Reveal as="p" delay={0.15} className="label mt-8 text-stone">
          — {site.name}
        </Reveal>

        {/* Principle cards. gap-px + gold background = thin gold dividing lines */}
        <div className="mt-24 grid gap-px border border-gold/15 bg-gold/15 sm:grid-cols-2 lg:grid-cols-4">
          {philosophy.principles.map((item, i) => (
            <Reveal key={i} delay={i * 0.1} className="group bg-onyx p-8 lg:p-10">
              <span className="font-serif text-3xl text-gold">{roman[i]}</span>
              <div className="mt-8 h-px w-10 bg-gold/40 transition-all duration-700 group-hover:w-full group-hover:bg-gold" />
              <h3 className="mt-8 font-serif text-2xl leading-snug text-ivory">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-ivory/60">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
