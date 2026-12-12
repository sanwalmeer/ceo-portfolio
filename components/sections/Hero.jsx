"use client";

// 1. HERO — executive two-column composition.
//
// Desktop: a clear reading column on the left (label → name → gold rule → thesis → roles → buttons,
// with the flagship project as a small floating card over the portrait), and the CEO's portrait anchored to the
// right edge of the page, its edges dissolving into the charcoal background. A single vertical
// label runs along the right edge.
// Phones/tablets: the same content stacks — label, name, portrait, thesis, buttons.
//
// Motion (GSAP only; skipped entirely for visitors who prefer reduced motion):
//   • intro: navigation glides down, portrait rises through a mask and slowly settles from a zoom,
//     the name lines rise, details fade in, the flagship photograph wipes open
//   • scroll: the portrait lifts gently and the text column fades away
//   • mouse (desktop): the portrait shifts gently against the pointer; buttons lean toward it
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Photo from "../ui/Photo";
import { hero, introduction, projects, site } from "../../data/content";

gsap.registerPlugin(ScrollTrigger);

// Hero-only call-to-action. (The shared Button is left untouched for the other sections.)
function HeroCta({ href, children, solid = false }) {
  return (
    <a
      href={href}
      data-magnetic
      className={`group/cta label relative inline-flex items-center justify-center gap-3 overflow-hidden px-7 py-4 transition-colors duration-500 ease-luxe focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold ${
        solid ? "bg-gold text-navy" : "border border-ivory/30 text-ivory hover:border-gold hover:text-navy"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-700 ease-luxe group-hover/cta:scale-x-100 ${
          solid ? "bg-ivory" : "bg-gold"
        }`}
      />
      <span className="relative">{children}</span>
      <span aria-hidden="true" className="relative inline-block transition-transform duration-500 ease-luxe group-hover/cta:translate-x-1">
        →
      </span>
    </a>
  );
}

// One line of the name; each rises out of its own mask during the intro.
function NameLine({ text, second = false }) {
  if (!text) return null;
  return (
    <span data-hero-name={second ? "2" : "1"} className="block overflow-hidden pb-[0.08em]">
      <span
        data-hero-line
        className={`block whitespace-nowrap ${second ? "font-light italic text-ivory/90" : "font-semibold text-ivory"}`}
      >
        {text}
      </span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const parts = site.name.split(" ");
  const lines = parts.length > 1 ? [parts.slice(0, -1).join(" "), parts.at(-1)] : [site.name];
  const flagship = projects.items[0];

  useEffect(() => {
    const root = ref.current;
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
        const cleanups = [];
        const header = document.querySelector("header");

        // 1. Intro
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        if (header) tl.from(header, { yPercent: -100, opacity: 0, duration: 1.2, ease: "expo.out", clearProps: "transform,opacity" }, 1.1);
        tl.fromTo(
          q("[data-hero-mask]"),
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut" },
          0
        )
          .fromTo(q("[data-hero-zoom]"), { scale: 1.18 }, { scale: 1, duration: 5, ease: "power2.out" }, 0.1)
          .from(q("[data-hero-name=\"1\"] [data-hero-line]"), { yPercent: 105, duration: 1.4 }, 0.6)
          .from(q("[data-hero-name=\"2\"] [data-hero-line]"), { yPercent: 105, duration: 1.4 }, 0.75)
          .from(q("[data-hero-fade]"), { opacity: 0, y: 18, duration: 1.1, stagger: 0.1 }, 1.0)
          .from(q("[data-hero-rule]"), { scaleX: 0, transformOrigin: "left center", duration: 1.2, ease: "expo.inOut" }, 1.05)
          .from(q("[data-hero-thesis]"), { yPercent: 105, duration: 1.2 }, 1.15)
          .from(q("[data-hero-cta]"), { y: 20, opacity: 0, duration: 1, stagger: 0.1 }, 1.4)
          .fromTo(
            q("[data-hero-inset]"),
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" },
            1.5
          );

        // start values are applied, so the content can be shown
        root.removeAttribute("data-hero-init");

        // 2. Scroll: portrait lifts, text column fades away
        gsap
          .timeline({
            scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
            defaults: { ease: "none" },
          })
          .to(q("[data-hero-figure]"), { yPercent: desktop ? -6 : -4 }, 0)
          .to(q("[data-hero-details]"), { opacity: 0, y: -50, duration: 0.6 }, 0);

        // 3. Mouse depth + magnetic buttons
        if (desktop && fine) {
          const fx = gsap.quickTo(q("[data-hero-drift]"), "x", { duration: 1.4, ease: "power3.out" });
          const fy = gsap.quickTo(q("[data-hero-drift]"), "y", { duration: 1.4, ease: "power3.out" });
          const onMove = (e) => {
            fx((e.clientX / window.innerWidth - 0.5) * -14);
            fy((e.clientY / window.innerHeight - 0.5) * -8);
          };
          root.addEventListener("mousemove", onMove);
          cleanups.push(() => root.removeEventListener("mousemove", onMove));

          q("[data-magnetic]").forEach((el) => {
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
            cleanups.push(() => {
              el.removeEventListener("mousemove", move);
              el.removeEventListener("mouseleave", leave);
            });
          });
        }
        return () => cleanups.forEach((fn) => fn());
      }
    );
    return () => mm.revert();
  }, []);

  // Portrait edges dissolve into the page (top, bottom and both sides).
  const dissolve = {
    WebkitMaskImage:
      "linear-gradient(to bottom, transparent 0%, #000 18%, #000 66%, transparent 98%), linear-gradient(to right, transparent 0%, #000 18%, #000 86%, transparent 100%)",
    WebkitMaskComposite: "source-in",
    maskImage:
      "linear-gradient(to bottom, transparent 0%, #000 18%, #000 66%, transparent 98%), linear-gradient(to right, transparent 0%, #000 18%, #000 86%, transparent 100%)",
    maskComposite: "intersect",
  };

  const roles = introduction.roles?.join(", ").replace(/, ([^,]*)$/, " & $1");

  return (
    <section
      id="top"
      ref={ref}
      data-hero-init=""
      className="grain relative overflow-hidden bg-charcoal text-ivory lg:h-[85svh] lg:min-h-[640px]"
    >
      {/* Keep the content hidden until the intro starts (prevents a flash before JavaScript loads).
          Safety net: if the script never runs, it appears by itself after 3 seconds.
          Visitors with reduced motion or without JavaScript always see it immediately. */}
      <style>{`@media (prefers-reduced-motion: no-preference){[data-hero-init] [data-hero-hide]{visibility:hidden;animation:hero-text-fallback 0s linear 3s forwards}}@keyframes hero-text-fallback{to{visibility:visible}}`}</style>
      <noscript>
        <style>{`[data-hero-init] [data-hero-hide]{visibility:visible !important}`}</style>
      </noscript>

      {/* Vertical edge label (desktop) */}
      <p data-hero-fade data-hero-hide className="label absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 text-ivory/40 [writing-mode:vertical-rl] lg:block">
        {site.company} — Rawalpindi · Islamabad
      </p>

      <div className="container-x relative flex flex-col pb-16 pt-28 sm:pt-32 lg:h-full lg:pb-12 lg:pt-28">
        {/* Text column */}
        <div data-hero-details className="relative z-20 flex flex-col lg:h-full lg:max-w-[52%]">
          <div className="lg:my-auto">
            {/* label */}
            <div data-hero-fade data-hero-hide className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              <p className="label text-gold">{hero.label}</p>
            </div>

            {/* name */}
            <h1
              data-hero-hide
              className="mt-7 font-serif text-[clamp(2.6rem,11vw,4.5rem)] leading-[1.02] tracking-[-0.035em] lg:mt-8 lg:text-[clamp(3.25rem,4.6vw,5.25rem)]"
            >
              <NameLine text={lines[0]} />
              <NameLine text={lines[1]} second />
            </h1>

            {/* portrait (phones/tablets — on desktop it is anchored to the right edge, below) */}
            {introduction.portrait && (
              <div data-hero-hide className="relative mx-auto mt-8 w-full max-w-[460px] lg:hidden">
                <div data-hero-mask className="relative aspect-[4/5] w-full overflow-hidden" style={dissolve}>
                  <div data-hero-zoom className="absolute inset-0">
                    <Photo
                      src={introduction.portrait}
                      alt={`Portrait of ${site.name}, ${site.title} of ${site.company}`}
                      caption="CEO portrait"
                      tone="dark"
                      className="h-full w-full"
                      imgClassName="object-[center_15%]"
                      priority
                      sizes="(min-width: 1024px) 1px, 100vw"
                    />
                  </div>
                </div>
              </div>
            )}

            <span data-hero-rule data-hero-hide aria-hidden="true" className="mt-8 block h-px w-14 bg-gold lg:mt-10" />

            <div data-hero-hide className="mt-6 max-w-[28rem] lg:mt-7 lg:max-w-[24rem] xl:max-w-[28rem]">
              <div className="overflow-hidden pb-[0.1em]">
                <p data-hero-thesis className="text-xl font-light leading-snug text-ivory md:text-2xl">
                  {hero.thesis}
                </p>
              </div>
              {roles && (
                <p data-hero-fade className="mt-4 text-sm leading-relaxed text-ivory/60">
                  {roles} of {site.company}.
                </p>
              )}
            </div>

            <div data-hero-hide className="mt-9 flex flex-wrap gap-3 lg:mt-10">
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

        </div>

        {/* Portrait — aligned to the right edge of the content (desktop) */}
        {introduction.portrait && (
          <figure
            data-hero-figure
            data-hero-hide
            className="absolute bottom-0 right-14 z-10 hidden h-[84%] aspect-[4/5] lg:block"
          >
            <div data-hero-drift className="h-full w-full">
              <div data-hero-mask className="relative h-full w-full overflow-hidden" style={dissolve}>
                <div data-hero-zoom className="absolute inset-0">
                  <Photo
                    src={introduction.portrait}
                    alt={`Portrait of ${site.name}, ${site.title} of ${site.company}`}
                    caption="CEO portrait"
                    tone="dark"
                    className="h-full w-full"
                    imgClassName="object-[center_15%]"
                    priority
                    sizes="(min-width: 1024px) 40vw, 1px"
                  />
                </div>
              </div>
            </div>
          </figure>
        )}
      </div>
    </section>
  );
}
