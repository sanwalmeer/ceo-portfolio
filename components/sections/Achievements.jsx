"use client";
// 5. ACHIEVEMENTS — "The Ledger" (Chapter IV). Verified stats that count up, plus honours.
// Stats with an empty value and awards with an empty name are hidden automatically.
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "../ui/Reveal";
import RevealText from "../ui/RevealText";
import SectionLabel from "../ui/SectionLabel";
import { achievements } from "../../data/content";

gsap.registerPlugin(ScrollTrigger);

const STAT_PATTERN = /^(\D*)([\d.,]+)(.*)$/;

// Counts a number up from 0, keeping any prefix/suffix: "$3.5B" → "$" + 3.5 + "B".
// The suffix (e.g. "+") can be styled separately with suffixClassName.
// Placeholders like "[XX]" contain no number, so they are shown as-is.
function StatValue({ value, suffixClassName = "" }) {
  const ref = useRef(null);
  const match = String(value).match(STAT_PATTERN);

  useEffect(() => {
    if (!match) return;

    const [, , num] = match;
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = (num.split(".")[1] || "").length;
    const el = ref.current;
    const counter = { v: 0 };
    const format = (n) =>
      n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      el.textContent = format(0);
      gsap.to(counter, {
        v: target,
        duration: 2.2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
        onUpdate: () => (el.textContent = format(counter.v)),
      });
      
      return () => (el.textContent = num);



    });
    return () => mm.revert();
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!match) return <span>{value}</span>;
  const [, prefix, num, suffix] = match;
  return (
    <span>
      {prefix}
      <span ref={ref}>{num}</span>
      {suffix && <span className={suffixClassName}>{suffix}</span>}
    </span>
  );
}

// The statistics: one oversized "hero" figure + the rest as a ruled list (no boxes).
// Motion (all GSAP, skipped for visitors who prefer reduced motion):
//   • entrance: numbers rise out of a mask, gold rules draw in, labels fade — staggered
//   • parallax (desktop): hero figure and list drift at different speeds while scrolling
//   • mouse (desktop, fine pointer): the hero figure leans gently toward the cursor
function LedgerStats({ hero, rest }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 1024px)",
        fine: "(hover: hover) and (pointer: fine)",
      },
      (ctx) => {
        const { motion, desktop, fine } = ctx.conditions;
        if (!motion) return;

        // 1. Staggered entrance
        gsap
          .timeline({
            scrollTrigger: { trigger: root, start: "top 80%", once: true },
            defaults: { ease: "power4.out" },
            // once everything has risen, open the masks so hover/mouse movement is never clipped
            onComplete: () => q("[data-mask]").forEach((m) => (m.style.overflow = "visible")),
          })
          .from(q("[data-hero-num]"), { yPercent: 110, duration: 1.4 })
          .from(q("[data-hero-line]"), { scaleX: 0, duration: 1.2, ease: "expo.out" }, 0.5)
          .from(q("[data-hero-label]"), { opacity: 0, x: -12, duration: 0.9 }, 0.7)
          .from(q("[data-vline]"), { scaleY: 0, duration: 1.4, ease: "expo.inOut" }, 0.15)
          .from(q("[data-rule]"), { scaleX: 0, duration: 1.1, ease: "expo.out", stagger: 0.12 }, 0.3)
          .from(q("[data-row-num]"), { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.45)
          .from(q("[data-row-label]"), { opacity: 0, y: 10, duration: 0.8, stagger: 0.12 }, 0.65);

        // 2. Subtle parallax (desktop only)
        if (desktop) {
          const scrub = { trigger: root, start: "top bottom", end: "bottom top", scrub: true };
          gsap.fromTo(q("[data-hero]"), { y: 30 }, { y: -30, ease: "none", scrollTrigger: scrub });
          gsap.fromTo(q("[data-list]"), { y: -15 }, { y: 15, ease: "none", scrollTrigger: { ...scrub } });
        }

        // 3. Mouse: hero figure leans gently toward the cursor
        if (desktop && fine) {
          const heroEl = q("[data-hero]")[0];
          const opts = { duration: 0.9, ease: "power3.out" };
          const numX = gsap.quickTo(q("[data-hero-num]")[0], "x", opts);
          const numY = gsap.quickTo(q("[data-hero-num]")[0], "y", opts);

          const onMove = (e) => {
            const r = heroEl.getBoundingClientRect();
            const dx = (e.clientX - r.left) / r.width - 0.5;
            const dy = (e.clientY - r.top) / r.height - 0.5;
            numX(dx * 16);
            numY(dy * 10);
          };
          const onLeave = () => {
            numX(0);
            numY(0);
          };
          heroEl.addEventListener("mousemove", onMove);
          heroEl.addEventListener("mouseleave", onLeave);
          return () => {
            heroEl.removeEventListener("mousemove", onMove);
            heroEl.removeEventListener("mouseleave", onLeave);
          };
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:items-center lg:gap-0">
      {/* Hero figure */}
      <div data-hero className="group relative lg:col-span-6 lg:pr-12">
        <div data-mask className="relative overflow-hidden">
          <p
            data-hero-num
            className="font-serif text-[clamp(6rem,15vw,13rem)] leading-none tracking-[-0.03em] text-ivory lining-nums"
          >
            <StatValue value={hero.value} suffixClassName="text-gold" />
          </p>
        </div>

        <div className="relative mt-8 flex items-center gap-5">
          <span
            data-hero-line
            aria-hidden="true"
            className="h-px w-16 origin-left bg-gold transition-[width] duration-700 ease-luxe group-hover:w-28"
          />
          <p data-hero-label className="label text-gold">
            {hero.label}
          </p>
        </div>
      </div>

      {/* Supporting figures */}
      {rest.length > 0 && (
        <ul data-list className="relative lg:col-span-5 lg:col-start-8 lg:pl-12">
          {/* vertical gold divider that draws downward (desktop) */}
          <span
            data-vline
            aria-hidden="true"
            className="absolute left-0 top-0 hidden h-full w-px origin-top bg-gold/25 lg:block"
          />

          {rest.map((stat, i) => (
            <li key={stat.label} className="group relative flex items-baseline justify-between gap-6 py-6 md:py-7">
              {/* rules (draw in on entrance) */}
              <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-gold/20" />
              {i === rest.length - 1 && (
                <span data-rule aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold/20" />
              )}
              {/* gold line that sweeps across on hover */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-0 bg-gold transition-[width] duration-700 ease-luxe group-hover:w-full"
              />

              <span data-mask className="inline-block overflow-hidden">
                <span
                  data-row-num
                  className="inline-block font-serif text-5xl leading-none text-ivory lining-nums transition-[color,translate] duration-500 ease-luxe group-hover:translate-x-2 group-hover:text-gold md:text-6xl"
                >
                  <StatValue value={stat.value} suffixClassName="text-gold" />
                </span>
              </span>
              <span
                data-row-label
                className="label text-right text-stone transition-colors duration-500 group-hover:text-ivory"
              >
                {stat.label}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Achievements() {
  const stats = achievements.stats.filter((s) => s.value);
  const awards = achievements.awards.filter((a) => a.name);
  if (!stats.length && !awards.length) return null;

  // The stat marked `featured: true` in content.js is shown large; otherwise the first one.
  const heroIndex = Math.max(0, stats.findIndex((s) => s.featured));
  const hero = stats[heroIndex];
  const rest = stats.filter((_, i) => i !== heroIndex);

  return (
    <section className="grain overflow-hidden bg-charcoal pt-10 pb-8 md:pt-12 md:pb-10 lg:pt-12 lg:pb-10">
      <div className="container-x">
        <SectionLabel chapter="IV">The Ledger</SectionLabel>
        <RevealText as="h2" className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
          {achievements.heading}
        </RevealText>

        {hero && <LedgerStats hero={hero} rest={rest} />}

        {awards.length > 0 && (
          <div className="mt-12 md:mt-14">
            <p className="label text-gold">Honours &amp; Recognition</p>
            <ul className="mt-6">
              {awards.map((award, i) => (
                <Reveal
                  as="li"
                  key={i}
                  className="group grid gap-2 border-t border-ivory/10 py-7 transition-colors duration-500 last:border-b hover:bg-ivory/[0.02] md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <span className="font-serif text-2xl text-ivory transition-colors duration-500 group-hover:text-gold md:col-span-6 md:text-3xl">{award.name}</span>
                  <span className="text-ivory/60 md:col-span-4">{award.issuer}</span>
                  <span className="label text-gold md:col-span-2 md:text-right">{award.year}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
