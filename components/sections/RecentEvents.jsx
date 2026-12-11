"use client";

// RECENT EVENTS — shown inside the Media section (Chapter VII).
//
// Layout: the newest event opens as a large editorial feature (image + oversized date);
// the rest sit in an interactive "film strip": on desktop, hovering or focusing a panel
// widens it to reveal the title and date; on mobile, the panels scroll sideways.
//
// Photos: set `image` (and `imageAlt`, optional `imagePosition`) on an event in data/content.js (media.events).
// Events without a photo show a branded placeholder (gold frame, year, MGC mark).
//
// Motion (GSAP + ScrollTrigger, skipped for visitors who prefer reduced motion):
// wipe-in image reveal with a settling zoom, parallax, rising date type, drawn gold rules,
// staggered panel reveals.
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const pad = (n) => String(n).padStart(2, "0");

function splitDate(date = "") {
  const parts = date.trim().split(/\s+/);
  const year = /^\d{4}$/.test(parts.at(-1)) ? parts.pop() : "";
  return { month: parts.join(" "), year };
}

// Branded stand-in for a missing event photo.
function EventPlaceholder({ year, large = false, yearClassName = "" }) {
  return (
    <div className="absolute inset-0 bg-charcoal">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_15%,color-mix(in_srgb,var(--color-gold)_20%,transparent),transparent_60%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_45%,color-mix(in_srgb,var(--color-gold)_7%,transparent)_50%,transparent_55%)]" />
      <div className={`absolute border border-gold/20 ${large ? "inset-5 lg:inset-8" : "inset-3 lg:inset-4"}`} />
      <Image
        src="/images/mgc-logo.png"
        alt=""
        width={488}
        height={258}
        className={`absolute left-1/2 top-[38%] h-auto -translate-x-1/2 -translate-y-1/2 opacity-[0.14] ${
          large ? "w-40 lg:w-56" : "w-24"
        }`}
      />
      {year && (
        <span
          aria-hidden="true"
          className={`text-outline absolute -bottom-[0.14em] right-[0.08em] select-none font-serif leading-none lining-nums transition-opacity duration-700 ${yearClassName} ${
            large ? "text-[clamp(7rem,16vw,15rem)]" : "text-[8rem] lg:text-[9rem]"
          }`}
        >
          {year}
        </span>
      )}
    </div>
  );
}

function EventMedia({ event, year, large, sizes, yearClassName, imgClassName = "" }) {
  return event.image ? (
    <Image
      src={event.image}
      alt={event.imageAlt || event.title}
      fill
      sizes={sizes}
      quality={80}
      style={event.imagePosition ? { objectPosition: event.imagePosition } : undefined}
      className={`object-cover ${imgClassName}`}
    />
  ) : (
    <EventPlaceholder year={year} large={large} yearClassName={yearClassName} />
  );
}

function ExploreLink({ href }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group/x inline-flex items-center gap-5 focus-visible:outline-none">
      <span className="label relative py-1.5 text-navy">
        Explore All Events
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-navy/20" />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold-deep transition-transform duration-700 ease-luxe group-hover/x:scale-x-100 group-focus-visible/x:scale-x-100"
        />
      </span>
      <span
        aria-hidden="true"
        className="relative grid h-14 w-14 place-items-center overflow-hidden rounded-full border border-navy/25 transition-colors duration-500 group-hover/x:border-gold group-focus-visible/x:border-gold"
      >
        <span className="absolute inset-0 scale-0 rounded-full bg-gold transition-transform duration-500 ease-luxe group-hover/x:scale-100 group-focus-visible/x:scale-100" />
        <span className="relative block h-5 w-5 overflow-hidden text-lg leading-5">
          <span className="absolute inset-0 text-center transition-transform duration-500 ease-luxe group-hover/x:translate-x-full group-hover/x:-translate-y-full">
            ↗
          </span>
          <span className="absolute inset-0 -translate-x-full translate-y-full text-center transition-transform duration-500 ease-luxe group-hover/x:translate-x-0 group-hover/x:translate-y-0">
            ↗
          </span>
        </span>
      </span>
    </a>
  );
}

export default function RecentEvents({ events, url }) {
  const rootRef = useRef(null);
  const [active, setActive] = useState(0);
  const [latest, ...rest] = events;
  const { month, year } = splitDate(latest.date);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Heading
      gsap.from(q("[data-ev-head]"), {
        yPercent: 110,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root, start: "top 85%", once: true },
      });

      // Featured: wipe-in reveal, zoom settles, date rises, rule draws, details fade up
      const feat = q("[data-ev-feat]")[0];
      gsap
        .timeline({ scrollTrigger: { trigger: feat, start: "top 75%", once: true } })
        .fromTo(
          q("[data-ev-mask]"),
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" }
        )
        .from(q("[data-ev-zoom]"), { scale: 1.35, duration: 2.2, ease: "expo.out" }, 0.1)
        .from(q("[data-ev-big]"), { yPercent: 110, duration: 1.3, ease: "power4.out", stagger: 0.1 }, 0.5)
        .from(q("[data-ev-rule]"), { scaleX: 0, duration: 1.2, ease: "expo.out" }, 0.8)
        .from(q("[data-ev-fade]"), { y: 20, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out" }, 0.9);

      // Parallax: image drifts inside its frame, date column moves against it
      const scrub = { trigger: feat, start: "top bottom", end: "bottom top", scrub: true };
      gsap.fromTo(q("[data-ev-par]"), { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: scrub });
      gsap.fromTo(q("[data-ev-col]"), { y: 30 }, { y: -30, ease: "none", scrollTrigger: { ...scrub } });

      // Strip: gold line draws, panels rise one by one
      const strip = q("[data-ev-strip]")[0];
      if (strip) {
        gsap
          .timeline({ scrollTrigger: { trigger: strip, start: "top 85%", once: true } })
          .from(q("[data-ev-line]"), { strokeDashoffset: 1, duration: 1.6, ease: "expo.out" })
          .fromTo(
            q("[data-ev-panel]"),
            { clipPath: "inset(100% 0% 0% 0%)", y: 40 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              duration: 1.3,
              ease: "expo.out",
              stagger: 0.09,
              clearProps: "clipPath,transform",
            },
            0.15
          );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className="mt-20 lg:mt-28">
      {/* Heading */}
      <div className="container-x flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="overflow-hidden">
            <p data-ev-head className="label text-gold-deep">
              {pad(events.length)} Moments
            </p>
          </div>
          <div className="overflow-hidden pb-[0.08em]">
            <h3 data-ev-head className="mt-4 font-serif text-4xl leading-none md:text-5xl lg:text-6xl">
              Recent Events
            </h3>
          </div>
        </div>
        {url && <ExploreLink href={url} />}
      </div>

      {/* Featured — the newest event */}
      <article data-ev-feat className="container-x mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <div data-ev-mask className="group relative aspect-[4/5] overflow-hidden sm:aspect-[4/3]">
            <div data-ev-par className="absolute -inset-y-[7%] inset-x-0">
              <div data-ev-zoom className="absolute inset-0 transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.04]">
                <EventMedia event={latest} year={year} large sizes="(min-width: 1024px) 58vw, 100vw" />
              </div>
            </div>
            <span className="label absolute left-6 top-6 bg-gold px-3 py-1.5 text-navy lg:left-8 lg:top-8">Latest</span>
          </div>
        </div>

        <div data-ev-col className="flex flex-col justify-end lg:col-span-5 lg:pb-4 lg:pl-6">
          <p data-ev-fade className="label text-gold-deep">
            01 — {latest.date}
          </p>
          <div className="mt-6 font-serif leading-[0.9] tracking-[-0.02em] lining-nums">
            <div className="overflow-hidden pb-[0.06em]">
              <span data-ev-big className="block text-[clamp(4rem,9vw,8.5rem)]">
                {month}
              </span>
            </div>
            {year && (
              <div className="overflow-hidden pb-[0.06em]">
                <span
                  data-ev-big
                  className="block text-[clamp(4rem,9vw,8.5rem)] text-transparent [-webkit-text-stroke:1px_var(--color-gold-deep)]"
                >
                  {year}
                </span>
              </div>
            )}
          </div>
          <span data-ev-rule aria-hidden="true" className="mt-8 block h-px w-full origin-left bg-gold" />
          <h4 data-ev-fade className="mt-8 font-serif text-3xl leading-tight md:text-4xl">
            {latest.title}
          </h4>
        </div>
      </article>

      {/* The strip — remaining events */}
      {rest.length > 0 && (
        <div data-ev-strip className="mt-20 lg:mt-28">
          <div className="container-x">
            <div className="flex items-center gap-6">
              <p className="label shrink-0 text-navy/55">Earlier</p>
              <svg aria-hidden="true" className="block h-px flex-1 overflow-visible" viewBox="0 0 100 1" preserveAspectRatio="none">
                <line data-ev-line x1="0" y1="0.5" x2="100" y2="0.5" pathLength="1" strokeDasharray="1" strokeDashoffset="0" className="stroke-gold" />
              </svg>
              <p className="label hidden shrink-0 text-navy/40 lg:block">Hover to explore</p>
            </div>
          </div>

          <ul
            className="no-scrollbar container-x mt-8 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto md:scroll-px-12 lg:h-[34rem] lg:gap-3 lg:overflow-visible"
          >
            {rest.map((event, i) => {
              const isActive = active === i;
              const { year: y } = splitDate(event.date);
              return (
                <li
                  key={`${event.date}-${event.title}`}
                  data-ev-panel
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  style={{ flexGrow: isActive ? 4.5 : 1 }}
                  className="group relative aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden bg-charcoal text-ivory outline-none focus-visible:ring-1 focus-visible:ring-gold sm:w-[46%] lg:aspect-auto lg:w-auto lg:shrink lg:basis-0 lg:transition-[flex-grow] lg:duration-700 lg:ease-luxe"
                >
                  {/* media */}
                  <div className="absolute inset-0 transition-transform duration-[1.4s] ease-luxe group-hover:scale-[1.06]">
                    <EventMedia event={event} year={y} sizes="(min-width: 1024px) 45vw, 80vw" yearClassName={isActive ? "" : "lg:opacity-0"}
                      imgClassName={`transition-[filter] duration-700 ${isActive ? "" : "lg:grayscale-[70%] lg:brightness-75"}`}
                    />
                  </div>
                  <div
                    className={`absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent transition-opacity duration-700 ${
                      isActive ? "opacity-100" : "opacity-100 lg:opacity-40"
                    }`}
                  />

                  <div aria-hidden="true" className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/55 to-transparent" />
                  <span className="label absolute left-5 top-5 text-gold lg:left-6 lg:top-6">{pad(i + 2)}</span>

                  {/* collapsed: vertical date (desktop) */}
                  <span
                    aria-hidden="true"
                    className={`label absolute bottom-6 left-1/2 hidden -translate-x-1/2 rotate-180 whitespace-nowrap text-ivory/75 transition-opacity duration-500 [writing-mode:vertical-rl] lg:block ${
                      isActive ? "opacity-0" : "opacity-100 delay-200"
                    }`}
                  >
                    {event.date}
                  </span>

                  {/* details */}
                  <div
                    className={`absolute inset-x-0 bottom-0 p-5 transition-[opacity,translate] duration-700 ease-luxe lg:right-auto lg:w-[26rem] lg:p-8 ${
                      isActive ? "lg:translate-y-0 lg:opacity-100 lg:delay-200" : "lg:translate-y-6 lg:opacity-0"
                    }`}
                  >
                    <p className="label text-gold">{event.date}</p>
                    <span
                      aria-hidden="true"
                      className={`mt-4 block h-px w-16 origin-left bg-gold transition-transform duration-700 ease-luxe ${
                        isActive ? "scale-x-100 lg:delay-300" : "scale-x-100 lg:scale-x-0"
                      }`}
                    />
                    <h4 className="mt-4 font-serif text-2xl leading-tight lg:text-[2rem]">{event.title}</h4>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
