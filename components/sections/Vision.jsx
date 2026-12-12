"use client";

// 7. BUSINESS VISION (Chapter VI) — where the CEO is heading next.
// Full-bleed image with gentle parallax on desktop.
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";
import RevealText from "../ui/RevealText";
import SectionLabel from "../ui/SectionLabel";
import { vision } from "../../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Vision() {
  const ref = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          "[data-parallax]",
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      },
      ref
    );
    return () => mm.revert();
  }, []);

  return (
    <section id="vision" ref={ref} className="relative overflow-hidden bg-navy pt-12 pb-12 md:pt-14 md:pb-14 lg:pt-16 lg:pb-16">
      <div data-parallax className="absolute inset-x-0 -top-[15%] h-[130%]">
        <Photo
          src={vision.image}
          alt="The vision ahead"
          caption="Vision image — skyline or future project render"
          tone="dark"
          className="h-full w-full"
        /> 
      </div>
      <div className="absolute inset-0 bg-navy/80" />
      <div className="absolute inset-0 bg-linear-to-b from-navy via-transparent to-navy" />

      <div className="container-x relative text-center">
        <div className="flex justify-center">
          <SectionLabel chapter="VI">The Vision</SectionLabel>
        </div>
        <RevealText
          as="h2"
          className="mx-auto mt-10 max-w-5xl font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.02] text-ivory"
        >
          {vision.statement}
        </RevealText>
        <Reveal as="p" delay={0.15} className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ivory/70">
          {vision.text}
        </Reveal>

        <div className="mt-24 grid gap-12 text-left md:grid-cols-3 md:gap-10">
          {vision.focus.map((item, i) => (
            <Reveal key={i} delay={i * 0.12} className="group border-t border-gold/30 pt-8 transition-colors duration-500 hover:border-gold">
              <span className="label text-gold">0{i + 1}</span>
              <h3 className="mt-6 font-serif text-3xl text-ivory">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-ivory/60">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
