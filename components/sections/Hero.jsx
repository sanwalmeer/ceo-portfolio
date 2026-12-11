"use client";

// 1. HERO — full-screen cinematic opening with the CEO's name and thesis.
//
// Motion (GSAP only; skipped entirely for visitors who prefer reduced motion):
//   • intro: the image opens from a framed "aperture" to full screen, gradients settle in,
//     the gold rule draws, the name rises word by word, then thesis, buttons and scroll cue
//   • scroll: the image drifts slower than the page (parallax) while the text lifts and fades
//   • buttons (mouse only): a fill sweeps across on hover and the button leans toward the cursor
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Photo from "../ui/Photo";
import { hero, site } from "../../data/content";

gsap.registerPlugin(ScrollTrigger);

// Hero-only call-to-action. (The shared Button is left untouched for the other sections.)
function HeroCta({ href, children, solid = false }) {
  return (
    <a
      href={href}
      data-magnetic
      className={`group/cta label relative inline-flex items-center justify-center gap-3 overflow-hidden px-7 py-4 transition-colors duration-500 ease-luxe focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold ${
        solid ? "bg-gold text-navy" : "border border-gold/70 text-gold hover:text-navy"
      }`}
    >
      {/* fill that sweeps in from the left on hover */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-700 ease-luxe group-hover/cta:scale-x-100 ${
          solid ? "bg-ivory" : "bg-gold"
        }`}
      />
      <span className="relative">{children}</span>
      <span
        aria-hidden="true"
        className="relative inline-block transition-transform duration-500 ease-luxe group-hover/cta:translate-x-1"
      >
        →
      </span>
    </a>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const words = site.name.split(" ");

  useEffect(() => {
    const root = ref.current;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        fine: "(hover: hover) and (pointer: fine)",
      },
      (ctx) => {
        const { motion, fine } = ctx.conditions;
        if (!motion) return;

        // 1. Cinematic intro
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .fromTo(
            q("[data-hero-bg]"),
            { clipPath: "inset(14% 12% 14% 12%)", scale: 1.22 },
            { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.9, ease: "expo.inOut" }
          )
          .from(q("[data-hero-shade]"), { opacity: 0, duration: 1.6, ease: "power2.out" }, 0.5)
          .from(q("[data-hero-rule]"), { scaleX: 0, duration: 1.2, ease: "expo.out" }, 0.6)
          .from(q("[data-hero-label]"), { yPercent: 110, duration: 1 }, 0.7)
          .from(q("[data-hero-word]"), { yPercent: 115, skewY: 6, duration: 1.4, stagger: 0.09 }, 0.75)
          .from(q("[data-hero-thesis]"), { yPercent: 105, duration: 1.2 }, 1.15)
          .from(q("[data-hero-cta]"), { y: 24, opacity: 0, duration: 1, stagger: 0.12 }, 1.4)
          .from(q("[data-hero-cue]"), { opacity: 0, y: 12, duration: 1 }, 1.8);

        // start values are now applied, so the text can be shown
        root.removeAttribute("data-hero-init");

        // 2. Scroll: image drifts (parallax), text lifts and fades
        gsap
          .timeline({
            scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
            defaults: { ease: "none" },
          })
          .to(q("[data-hero-parallax]"), { yPercent: 12, duration: 1 }, 0)
          .to(q("[data-hero-content]"), { y: -90, duration: 1 }, 0)
          .to(q("[data-hero-content]"), { opacity: 0, duration: 0.55 }, 0.15);

        // 3. Magnetic buttons (mouse only)
        if (fine) {
          const cleanups = q("[data-magnetic]").map((el) => {
            const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
            const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
            const move = (e) => {
              const r = el.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.2);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            el.addEventListener("mousemove", move);
            el.addEventListener("mouseleave", leave);
            return () => {
              el.removeEventListener("mousemove", move);
              el.removeEventListener("mouseleave", leave);
            };
          });
          return () => cleanups.forEach((fn) => fn());
        }
      }
    );
    return () => mm.revert();
  }, []);

  return (
    <section id="top" ref={ref} data-hero-init="" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-navy">
      {/* Keep the text hidden until the intro starts (prevents a flash before JavaScript loads).
          Safety net: if the script never runs, the text appears by itself after 3 seconds.
          Visitors with reduced motion or without JavaScript always see it immediately. */}
      <style>{`@media (prefers-reduced-motion: no-preference){[data-hero-init] [data-hero-content],[data-hero-init] [data-hero-cue]{visibility:hidden;animation:hero-text-fallback 0s linear 3s forwards}}@keyframes hero-text-fallback{to{visibility:visible}}`}</style>
      <noscript>
        <style>{`[data-hero-init] [data-hero-content],[data-hero-init] [data-hero-cue]{visibility:visible !important}`}</style>
      </noscript>
      {/* Background image. On phones it is aligned right so the flagship tower stays in view.
          Outer layer = intro reveal; inner (taller) layer = scroll parallax. */}
      <div data-hero-bg className="absolute inset-0 overflow-hidden">
        <div data-hero-parallax className="absolute inset-x-0 top-0 h-[115%]">
          <Photo
            src={hero.image}
            alt={`Flagship project by ${site.company}`}
            caption="Hero image — flagship project (wide, cinematic)"
            tone="dark"
            className="h-full w-full"
            imgClassName="object-[66%_center] md:object-center"
            priority
          />
        </div>
      </div>
      {/* Gradients so text is always readable: from the bottom, and from the left where the name sits */}
      <div data-hero-shade className="absolute inset-0 bg-linear-to-t from-navy via-navy/45 to-navy/25" />
      <div data-hero-shade className="absolute inset-0 bg-linear-to-r from-navy/75 via-navy/25 to-transparent" />

      <div data-hero-content className="container-x relative z-10 flex h-full flex-col justify-end pb-16 lg:pb-24">
        <div className="flex items-center gap-4">
          <span data-hero-rule aria-hidden="true" className="h-px w-10 origin-left bg-gold/70" />
          <span className="block overflow-hidden">
            <p data-hero-label className="label text-gold">
              {hero.label}
            </p>
          </span>
        </div>

        <h1 className="mt-6 font-serif text-[clamp(3.25rem,10vw,9rem)] leading-[0.92] tracking-[-0.02em] text-ivory">
          {words.map((word, i) => (
            <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
              <span data-hero-word className="inline-block origin-bottom-left">
                {word}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-8 overflow-hidden pb-[0.1em]">
          <p data-hero-thesis className="max-w-xl font-serif text-2xl italic text-ivory/85 md:text-3xl">
            {hero.thesis}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <span data-hero-cta className="inline-block">
            <HeroCta href="#about" solid>
              Discover the Journey
            </HeroCta>
          </span>
          <span data-hero-cta className="inline-block">
            <HeroCta href="#contact">Investor Inquiry</HeroCta>
          </span>
        </div>
      </div>

      {/* Scroll indicator (desktop) */}
      <div data-hero-cue className="absolute bottom-10 right-12 z-10 hidden flex-col items-center gap-4 md:flex">
        <span className="label text-ivory/50 [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-16 w-px overflow-hidden bg-ivory/15">
          <span className="absolute inset-0 animate-scroll-line bg-gold" />
        </span>
      </div>
    </section>
  );
}
