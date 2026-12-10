"use client";

// 1. HERO — full-screen cinematic opening with the CEO's name and thesis.
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Button from "../ui/Button";
import Photo from "../ui/Photo";
import { hero, site } from "../../data/content";

export default function Hero() {
  const ref = useRef(null);
  const words = site.name.split(" ");

  // Opening animation: image settles, name rises word by word, details fade in
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from("[data-hero-bg]", { scale: 1.12, duration: 2.4, ease: "power2.out" })
          .from("[data-hero-word]", { yPercent: 110, duration: 1.3, stagger: 0.08 }, 0.2)
          .from("[data-hero-fade]", { opacity: 0, y: 20, duration: 1, stagger: 0.12 }, 0.7);
      },
      ref
    );
    return () => mm.revert();
  }, []);

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-onyx">
      {/* Background image */}
      <div data-hero-bg className="absolute inset-0">
        <Photo
          src={hero.image}
          alt={`Flagship project by ${site.company}`}
          caption="Hero image — flagship project (wide, cinematic)"
          tone="dark"
          className="h-full w-full"
          priority
        />
      </div>
      {/* Dark gradient so text is always readable */}
      <div className="absolute inset-0 bg-linear-to-t from-onyx via-onyx/40 to-onyx/30" />

      <div className="container-x relative z-10 flex h-full flex-col justify-end pb-16 lg:pb-24">
        <p data-hero-fade className="label text-gold">
          {hero.label}
        </p>

        <h1 className="mt-6 font-serif text-[clamp(3.5rem,11vw,10rem)] leading-[0.9] tracking-[-0.02em] text-ivory">
          {words.map((word, i) => (
            <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
              <span data-hero-word className="inline-block">
                {word}
              </span>
            </span>
          ))}
        </h1>

        <p data-hero-fade className="mt-8 max-w-xl text-lg text-ivory/75 md:text-xl">
          {hero.thesis}
        </p>

        <div data-hero-fade className="mt-10 flex flex-wrap gap-4">
          <Button href="#about">Discover the Journey</Button>
          <Button href="#contact" variant="outline">
            Investor Inquiry
          </Button>
        </div>
      </div>

      {/* Scroll indicator (desktop) */}
      <div className="absolute bottom-10 right-12 z-10 hidden flex-col items-center gap-4 md:flex">
        <span className="label text-ivory/50 [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-16 w-px overflow-hidden bg-ivory/15">
          <span className="absolute inset-0 animate-scroll-line bg-gold" />
        </span>
      </div>
    </section>
  );
}
