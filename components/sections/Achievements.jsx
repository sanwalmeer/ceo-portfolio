"use client";

// 5. ACHIEVEMENTS — "The Ledger" (Chapter IV). Verified stats that count up, plus honours.
// Stats with an empty value and awards with an empty name are hidden automatically.
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import { achievements } from "../../data/content";

gsap.registerPlugin(ScrollTrigger);

// Counts a number up from 0, keeping any prefix/suffix: "$3.5B" → "$" + 3.5 + "B".
// Placeholders like "[XX]" contain no number, so they are shown as-is.
function StatValue({ value }) {
  const ref = useRef(null);

  useEffect(() => {
    const match = String(value).match(/^(\D*)([\d.,]+)(.*)$/);
    if (!match) return;

    const [, prefix, num, suffix] = match;
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = (num.split(".")[1] || "").length;
    const el = ref.current;
    const counter = { v: 0 };
    const format = (n) =>
      prefix + n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;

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
      return () => (el.textContent = value);
    });
    return () => mm.revert();
  }, [value]);

  return <span ref={ref}>{value}</span>;
}

export default function Achievements() {
  const stats = achievements.stats.filter((s) => s.value);
  const awards = achievements.awards.filter((a) => a.name);
  if (!stats.length && !awards.length) return null;

  return (
    <section className="bg-onyx py-28 md:py-40 lg:py-52">
      <div className="container-x">
        <SectionLabel chapter="IV">The Ledger</SectionLabel>
        <Reveal as="h2" className="mt-8 max-w-3xl font-serif text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
          {achievements.heading}
        </Reveal>

        {stats.length > 0 && (
          <div className="mt-20 grid grid-cols-2 gap-px border border-gold/20 bg-gold/20 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={i} delay={i * 0.1} className="bg-onyx p-6 md:p-10 lg:p-12">
                <p className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-none text-ivory">
                  <StatValue value={stat.value} />
                </p>
                <p className="label mt-6 text-stone">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        )}

        {awards.length > 0 && (
          <div className="mt-24">
            <p className="label text-gold">Honours &amp; Recognition</p>
            <ul className="mt-8">
              {awards.map((award, i) => (
                <Reveal
                  as="li"
                  key={i}
                  className="grid gap-2 border-t border-ivory/10 py-6 last:border-b md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <span className="font-serif text-2xl text-ivory md:col-span-6 md:text-3xl">{award.name}</span>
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
