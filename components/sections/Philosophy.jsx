
"use client";

import { useEffect, useState } from "react";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import { philosophy, site } from "../../data/content";

export default function Philosophy() {
  const [displayedText, setDisplayedText] = useState(philosophy.quote);

  useEffect(() => {
    let index = 0;
    setDisplayedText("");

    const timer = setInterval(() => {
      index++;
      setDisplayedText(philosophy.quote.slice(0, index));

      if (index >= philosophy.quote.length) {
        clearInterval(timer);
      }
    }, 20);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="grain bg-navy pt-10 pb-8 md:pt-12 md:pb-10 lg:pt-12 lg:pb-10">
      <div className="container-x">
        <SectionLabel chapter="II">
          Leadership Philosophy
        </SectionLabel>

        <blockquote className="mt-8 w-full font-sans text-[clamp(1.25rem,2.1vw,2.125rem)] font-light leading-[1.5] tracking-[-0.01em] text-ivory">
          <span className="text-gold">“</span>
          {displayedText}
          <span className="ml-1 inline-block h-[0.9em] w-px animate-pulse bg-gold align-middle" />
          <span className="text-gold">”</span>
        </blockquote>

        <Reveal as="p" delay={0.15} className="label mt-6 text-stone">
          — {site.name}
        </Reveal>

        {/* Principles: open editorial columns (no boxes). Hover: gold line slides across, number fills with gold. */}
        <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-12">
          {philosophy.principles.map((item, i) => (
            <Reveal key={i} delay={i * 0.1} className="group relative pt-8">
              {/* thin top line + gold line that grows on hover */}
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-ivory/10" />
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-12 bg-gold transition-all duration-700 ease-luxe group-hover:w-full"
              />

              <div className="flex items-start justify-between">
                <span
                  aria-hidden="true"
                  className="text-outline font-serif text-7xl leading-none transition-colors duration-700 group-hover:text-gold lg:text-8xl"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="label mt-2 text-gold/60">{["I", "II", "III", "IV"][i]}</span>
              </div>

              <h3 className="mt-8 font-serif text-2xl leading-snug text-ivory transition-transform duration-700 ease-luxe group-hover:translate-x-1.5">
                {item.title}
              </h3>

              <p className="mt-3 max-w-xs leading-relaxed text-ivory/60">
                {item.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
