"use client";

// 2b. BUSINESS VENTURES — the two companies, side by side with equal weight
// (placed between Chapter I "The Founder" and Chapter II "Leadership Philosophy").
//
// Each column: logo panel (same 16:9 / 2:1 frame for both), sector, name, short introduction and a
// footer line. Two equal columns on tablet/desktop; stacked on phones.
// Content: `ventures` in data/content.js. Logos must be light versions (made for dark backgrounds).
//
// Motion (GSAP + ScrollTrigger, only when the visitor allows motion):
// - entrance, once per card as it enters the viewport (the second card follows ~0.2s later):
//   the panel rises and opens from a clipped mask → the logo scales up into place →
//   the corner marks appear → a soft light sweeps across from left to right
// - ambient: a very slow drifting glow inside the panel, playing only while the panel is on screen
// - hover (mouse only): the panel lifts and scales to 1.02, gains a warm gold glow, gold lines
//   draw along the top and bottom edges, and the light sweep passes once more
// The logo artwork itself is never altered — only its wrapper moves.
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "../ui/Reveal";
import RevealText from "../ui/RevealText";
import SectionLabel from "../ui/SectionLabel";
import { ventures } from "../../data/content";

gsap.registerPlugin(ScrollTrigger);

const CORNERS = [
  "left-3 top-3 border-l border-t md:left-4 md:top-4",
  "right-3 top-3 border-r border-t md:right-4 md:top-4",
  "bottom-3 left-3 border-b border-l md:bottom-4 md:left-4",
  "bottom-3 right-3 border-b border-r md:bottom-4 md:right-4",
];

// Two layers on purpose: [data-v-reveal] is moved by GSAP (entrance) and the inner panel is moved
// by CSS on hover — so the two transforms never fight each other.
function LogoPanel({ venture }) {
  return (
    <div data-v-reveal className="relative">
      <div className="relative aspect-[16/9] overflow-hidden border border-ivory/[0.08] bg-[linear-gradient(160deg,#162a45_0%,#0b1626_55%,#07101c_100%)] shadow-[0_30px_60px_-35px_rgb(0_0_0/0.7)] transition-[transform,border-color,box-shadow] duration-700 ease-luxe group-hover:-translate-y-1.5 group-hover:scale-[1.02] group-hover:border-gold/35 group-hover:shadow-[0_45px_80px_-35px_rgb(0_0_0/0.85),0_0_80px_-20px_rgb(201_139_80/0.4)] lg:aspect-[2/1]">
        {/* lighting: slow ambient drift + copper spotlight from the top + faint halo behind the logo */}
        <span
          data-v-ambient
          aria-hidden="true"
          className="absolute -inset-[25%] bg-[radial-gradient(circle_at_35%_40%,rgb(201_139_80/0.10),transparent_45%)] opacity-60"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgb(201_139_80/0.16),transparent_70%)] opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
        <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_45%_45%_at_50%_52%,rgb(247_243_236/0.06),transparent_75%)]" />
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/45 to-transparent" />

        {/* fine corner marks */}
        {CORNERS.map((c) => (
          <span key={c} data-v-corner aria-hidden="true" className={`absolute h-3.5 w-3.5 border-gold/45 transition-colors duration-700 group-hover:border-gold/80 md:h-4 md:w-4 ${c}`} />
        ))}

        {venture.logo ? (
          // outer box: hover scale (CSS) · inner box: entrance scale (GSAP)
          <div className="absolute left-1/2 top-1/2 h-[50%] w-[66%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.03]">
            <div data-v-logo className="relative h-full w-full drop-shadow-[0_12px_24px_rgb(0_0_0/0.45)]">
              <Image src={venture.logo} alt={`${venture.name} logo`} fill sizes="(min-width: 768px) 30vw, 70vw" className="object-contain" />
            </div>
          </div>
        ) : (
          <span data-v-logo className="absolute inset-0 flex items-center justify-center font-serif text-3xl uppercase tracking-[0.18em] text-ivory">
            {venture.name}
          </span>
        )}

        {/* light sweep (entrance + each hover) — hidden until GSAP plays it */}
        <span
          data-v-sweep
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[45%] opacity-0 mix-blend-screen bg-[linear-gradient(105deg,transparent_15%,rgb(247_243_236/0.07)_40%,rgb(232_190_140/0.22)_50%,rgb(247_243_236/0.07)_60%,transparent_85%)]"
        />

        {/* gold edge lines that draw in on hover (top from the right, bottom from the left) */}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-right scale-x-0 bg-gold/70 transition-transform duration-[1s] ease-luxe group-hover:scale-x-100" />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold/70 transition-transform duration-[1s] ease-luxe group-hover:scale-x-100" />
      </div>
    </div>
  );
}

function VentureCard({ venture, index }) {
  const external = venture.url?.startsWith("http");
  return (
    <article data-v-card className="group flex flex-col">
      <LogoPanel venture={venture} />

      <Reveal delay={0.3 + index * 0.18} className="flex flex-1 flex-col">
        <p className="label mt-7 flex items-center gap-3 text-gold md:mt-8">
          <span aria-hidden="true" className="h-px w-6 bg-gold/60 transition-[width] duration-700 ease-luxe group-hover:w-10" />
          {venture.sector}
        </p>
        <h3 className="mt-3 font-serif text-[1.75rem] font-normal leading-tight tracking-[-0.01em] text-ivory md:text-[2.125rem]">{venture.name}</h3>
        <p className="mt-3 max-w-xl text-[0.95rem] leading-[1.75] text-ivory/60 md:text-base">{venture.text}</p>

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
    </article>
  );
}

export default function Ventures() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const removers = [];

        gsap.utils.toArray("[data-v-card]", el).forEach((card, i) => {
          const q = gsap.utils.selector(card);
          const [reveal] = q("[data-v-reveal]");
          const [logo] = q("[data-v-logo]");
          const [sweep] = q("[data-v-sweep]");
          const [ambient] = q("[data-v-ambient]");
          const corners = q("[data-v-corner]");

          const playSweep = (duration) =>
            gsap.fromTo(
              sweep,
              { xPercent: -130, autoAlpha: 1 },
              { xPercent: 260, duration, ease: "power2.inOut", overwrite: true, onComplete: () => gsap.set(sweep, { autoAlpha: 0 }) },
            );

          // cinematic entrance — plays once
          const tl = gsap.timeline({
            delay: i * 0.18,
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          });
          tl.fromTo(
            reveal,
            { y: 56, autoAlpha: 0, clipPath: "inset(14% 8% 14% 8%)" },
            { y: 0, autoAlpha: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.out", clearProps: "clipPath,transform" },
          )
            .fromTo(logo, { scale: 0.86, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.4, ease: "expo.out" }, 0.35)
            .fromTo(corners, { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, ease: "power3.out", stagger: 0.08 }, 0.6)
            .add(() => playSweep(1.6), 0.75);

          // ambient light — very slow drift, paused whenever the panel is off screen
          const drift = gsap.to(ambient, {
            xPercent: 14,
            yPercent: 8,
            opacity: 1,
            duration: 8,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            paused: true,
          });
          ScrollTrigger.create({
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? drift.play() : drift.pause()),
          });

          // hover — one light pass each time the pointer enters (CSS handles lift, glow and lines)
          const onEnter = () => {
            if (!tl.isActive()) playSweep(1.1);
          };
          card.addEventListener("mouseenter", onEnter);
          removers.push(() => card.removeEventListener("mouseenter", onEnter));
        });

        return () => removers.forEach((r) => r());
      },
      el,
    );

    return () => mm.revert();
  }, []);

  if (!ventures?.items?.length) return null;
  return (
    <section ref={root} id="ventures" className="grain bg-charcoal text-ivory pt-10 pb-8 md:pt-12 md:pb-10 lg:pt-12 lg:pb-10">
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
