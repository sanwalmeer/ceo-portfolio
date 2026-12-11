"use client";

// 6. REAL ESTATE PROJECTS — "Selected Works" (Chapter V).
//
// Layout: the first project opens full-bleed and cinematic; the rest follow as an
// asymmetric editorial sequence — alternating sides, different sizes and proportions,
// overlapping vertically, with oversized outlined numbers and a gold centre "thread".
// Filters are created automatically from each project's "type". Links open in a new tab.
//
// Motion (GSAP + ScrollTrigger; all skipped for visitors who prefer reduced motion):
//   • featured: the frame opens from an inset "aperture" as you scroll, image settles from a zoom
//   • each project: image unveils upward through a mask, gold SVG rule draws, captions rise
//   • parallax: images drift inside their frames; numbers and plates move at different speeds
//   • mouse (desktop): a gold "View" cursor follows, frames tilt slightly in perspective
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Photo from "../ui/Photo";
import RevealText from "../ui/RevealText";
import SectionLabel from "../ui/SectionLabel";
import { projects } from "../../data/content";

gsap.registerPlugin(ScrollTrigger);

// Placement of the non-featured projects on desktop (repeats every 4).
// col = grid columns, aspect = image proportion, pull = overlap with the plate above.
const PATTERN = [
  { side: "left", col: "lg:col-start-1 lg:col-span-6", aspect: "aspect-[4/5]", pull: "" },
  { side: "right", col: "lg:col-start-8 lg:col-span-5", aspect: "aspect-[3/4]", pull: "lg:-mt-[22%]" },
  { side: "left", col: "lg:col-start-2 lg:col-span-5", aspect: "aspect-square", pull: "lg:-mt-[20%]" },
  { side: "right", col: "lg:col-start-7 lg:col-span-6", aspect: "aspect-[4/5]", pull: "lg:-mt-[18%]" },
];
const DRIFT = [40, -30, 25, -40]; // parallax distance (px) per pattern slot

function linkProps(url) {
  if (!url) return {};
  const external = url.startsWith("http");
  return { href: url, ...(external && { target: "_blank", rel: "noopener noreferrer" }) };
}

const pad = (n) => String(n).padStart(2, "0");

function FeaturedProject({ project, total }) {
  const Wrapper = project.url ? "a" : "div";
  const words = project.name.split(" ");
  return (
    <div data-featured className="relative mt-14 lg:mt-20">
      <Wrapper {...linkProps(project.url)} className="group/feat block focus-visible:outline-none">
        <div data-mask className="relative h-[72svh] min-h-[440px] overflow-hidden lg:h-[88svh]">
          <div data-img-inner className="absolute inset-0">
            <Photo
              src={project.image}
              alt={`${project.name}, ${project.location}`}
              caption={`Project photo — ${project.name}`}
              tone="dark"
              className="h-full w-full"
              imgClassName="transition-transform duration-[1.6s] ease-luxe group-hover/feat:scale-[1.03]"
              sizes="100vw"
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-navy-deep via-navy-deep/25 to-transparent" />

          <div className="absolute inset-x-0 bottom-0">
            <div className="container-x flex items-end justify-between gap-8 pb-10 lg:pb-16">
              <div>
                <p data-feat-meta className="label text-gold">
                  {pad(1)} / {pad(total)}
                  {project.status && <span className="text-ivory/60"> — {project.status}</span>}
                </p>
                <h3 className="mt-4 font-serif text-[clamp(3rem,8vw,8rem)] leading-[0.95] tracking-[-0.02em] text-ivory">
                  {words.map((w, i) => (
                    <span key={i} className="mr-[0.2em] inline-block overflow-hidden pb-[0.06em] align-bottom">
                      <span data-feat-word className="inline-block">
                        {w}
                      </span>
                    </span>
                  ))}
                </h3>
                <p data-feat-meta className="label mt-5 text-ivory/70">
                  {[project.location, project.type, project.year].filter(Boolean).join(" · ")}
                </p>
              </div>
              {project.url && (
                <span
                  data-feat-meta
                  className="label hidden shrink-0 border border-ivory/40 px-6 py-3 text-ivory transition-colors duration-500 group-hover/feat:border-gold group-hover/feat:bg-gold group-hover/feat:text-navy group-focus-visible/feat:border-gold md:inline-block"
                >
                  View Project ↗
                </span>
              )}
            </div>
          </div>
        </div>
      </Wrapper>
    </div>
  );
}

function ProjectPlate({ project, number, slot, first }) {
  const p = PATTERN[slot];
  const pull = slot === 0 && !first ? "lg:-mt-[14%]" : p.pull;
  const Wrapper = project.url ? "a" : "div";
  return (
    <article data-plate data-slot={slot} className={`relative lg:grid lg:grid-cols-12 lg:gap-x-8 ${pull}`}>
      <div className={`relative ${p.col}`}>
        {/* oversized outlined number, half over the image edge (desktop) */}
        <span
          data-num
          aria-hidden="true"
          className={`text-outline pointer-events-none absolute top-[18%] z-10 hidden select-none font-serif text-[clamp(7rem,12vw,12rem)] leading-none lining-nums lg:block ${
            p.side === "left" ? "-right-[0.45em]" : "-left-[0.55em]"
          }`}
        >
          {pad(number)}
        </span>

        <Wrapper {...linkProps(project.url)} className="group block focus-visible:outline-none">
          <div data-plate-body>
            <div data-mask className={`relative overflow-hidden ${p.aspect}`}>
              <div data-img-inner className="absolute -inset-[7%]">
                <Photo
                  src={project.image}
                  alt={`${project.name}, ${project.location}`}
                  caption={`Project photo — ${project.name}`}
                  tone="dark"
                  className="h-full w-full"
                  imgClassName="transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.04]"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
              {/* hover: details rise from the bottom */}
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-4 items-end justify-between gap-4 p-6 opacity-0 transition-[opacity,translate] duration-700 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 lg:p-8">
                <div>
                  {project.status && <p className="label text-gold">{project.status}</p>}
                  <p className="mt-2 text-sm text-ivory/85">{project.location}</p>
                </div>
                {project.url && <span className="label text-ivory">View ↗</span>}
              </div>
            </div>

            {/* caption */}
            <div className="mt-6 flex items-start gap-5">
              <span data-cap className="label pt-0.5 text-gold">
                {pad(number)}
              </span>
              <div className="min-w-0 flex-1">
                <svg aria-hidden="true" className="block h-px w-full overflow-visible" viewBox="0 0 100 1" preserveAspectRatio="none">
                  <line
                    data-line
                    x1="0"
                    y1="0.5"
                    x2="100"
                    y2="0.5"
                    pathLength="1"
                    strokeDasharray="1"
                    strokeDashoffset="0"
                    className="stroke-gold/40 transition-[stroke] duration-500 group-hover:stroke-gold"
                  />
                </svg>
                <div className="flex items-start justify-between gap-4">
                  <div className="overflow-hidden">
                    <h3
                      data-cap
                      className="mt-5 font-serif text-3xl leading-tight text-ivory transition-colors duration-500 group-hover:text-gold lg:text-4xl"
                    >
                      {project.name}
                    </h3>
                  </div>
                  {project.status && (
                    <span data-cap className="label mt-7 shrink-0 text-gold/80">
                      {project.status}
                    </span>
                  )}
                </div>
                <div className="overflow-hidden">
                  <p data-cap className="label mt-3 text-stone">
                    {[project.location, project.type, project.year].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const rootRef = useRef(null);
  const cursorRef = useRef(null);

  const items = projects.items.filter((p) => p.name);
  const types = ["All", ...new Set(items.map((p) => p.type).filter(Boolean))];
  const [featured, ...others] = items;
  const showFeatured = filter === "All";
  const plates = showFeatured ? others : items.filter((p) => p.type === filter);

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
        const cleanups = [];

        // 1. Featured: aperture opens with scroll, image settles from a zoom, title rises
        const feat = q("[data-featured]")[0];
        if (feat) {
          gsap.fromTo(
            feat.querySelector("[data-mask]"),
            { clipPath: "inset(16% 10% 16% 10%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: { trigger: feat, start: "top 95%", end: "top 20%", scrub: 0.6 },
            }
          );
          gsap.fromTo(
            feat.querySelector("[data-img-inner]"),
            { scale: 1.28 },
            { scale: 1, ease: "none", scrollTrigger: { trigger: feat, start: "top bottom", end: "bottom top", scrub: true } }
          );
          const titleTrigger = { trigger: feat, start: "top 35%", once: true };
          gsap.from(feat.querySelectorAll("[data-feat-word]"), {
            yPercent: 110,
            duration: 1.3,
            ease: "power4.out",
            stagger: 0.08,
            scrollTrigger: titleTrigger,
          });
          gsap.from(feat.querySelectorAll("[data-feat-meta]"), {
            opacity: 0,
            y: 16,
            duration: 1,
            delay: 0.25,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { ...titleTrigger },
          });
        }

        // 2. Each project plate
        q("[data-plate]").forEach((plate) => {
          const slot = Number(plate.dataset.slot) || 0;
          const mask = plate.querySelector("[data-mask]");
          const inner = plate.querySelector("[data-img-inner]");

          gsap
            .timeline({ scrollTrigger: { trigger: plate, start: "top 85%", once: true } })
            .fromTo(mask, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" })
            .from(inner, { scale: 1.3, duration: 2, ease: "expo.out" }, 0.15)
            .from(plate.querySelectorAll("[data-line]"), { strokeDashoffset: 1, duration: 1.4, ease: "expo.out" }, 0.7)
            .from(plate.querySelectorAll("[data-cap]"), { yPercent: 100, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out" }, 0.8);

          const scrub = { trigger: plate, start: "top bottom", end: "bottom top", scrub: true };
          // image drifts inside its frame
          gsap.fromTo(inner, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: scrub });

          if (desktop) {
            // plates and numbers move at different speeds → layered depth
            gsap.fromTo(plate.querySelector("[data-plate-body]"), { y: DRIFT[slot] }, { y: -DRIFT[slot], ease: "none", scrollTrigger: { ...scrub } });
            const num = plate.querySelector("[data-num]");
            if (num) gsap.fromTo(num, { yPercent: 35 }, { yPercent: -35, ease: "none", scrollTrigger: { ...scrub } });
          }
        });

        // 3. Gold centre thread draws as you move through the projects (desktop)
        if (desktop) {
          const thread = q("[data-thread]")[0];
          if (thread) {
            gsap.fromTo(
              thread,
              { scaleY: 0 },
              { scaleY: 1, ease: "none", scrollTrigger: { trigger: q("[data-plates]")[0], start: "top 75%", end: "bottom 75%", scrub: true } }
            );
          }
        }

        // 4. Mouse: "View" cursor + subtle perspective tilt (desktop, mouse only)
        if (desktop && fine) {
          const cursor = cursorRef.current;
          gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
          const cx = gsap.quickTo(cursor, "x", { duration: 0.5, ease: "power3.out" });
          const cy = gsap.quickTo(cursor, "y", { duration: 0.5, ease: "power3.out" });

          // The cursor shows only while the pointer is really over a project image in this section.
          // Checked on mouse move AND on scroll, so it never stays stuck on screen (e.g. after
          // scrolling with the wheel, or returning from a project opened in a new tab).
          let px = -1;
          let py = -1;
          let visible = false;
          const setVisible = (v) => {
            if (v === visible) return;
            visible = v;
            gsap.to(cursor, { scale: v ? 1 : 0, opacity: v ? 1 : 0, duration: v ? 0.45 : 0.3, ease: "power3.out", overwrite: "auto" });
          };
          const overImage = (el) => Boolean(el && root.contains(el) && el.closest("[data-mask]"));
          const onMove = (e) => {
            px = e.clientX;
            py = e.clientY;
            if (!visible) gsap.set(cursor, { x: px, y: py });
            cx(px);
            cy(py);
            setVisible(overImage(e.target));
          };
          let raf = 0;
          const onScroll = () => {
            if (raf || px < 0) return;
            raf = requestAnimationFrame(() => {
              raf = 0;
              setVisible(overImage(document.elementFromPoint(px, py)));
            });
          };
          const hide = () => setVisible(false);
          const onVisibility = () => document.hidden && hide();
          window.addEventListener("mousemove", onMove, { passive: true });
          window.addEventListener("scroll", onScroll, { passive: true });
          window.addEventListener("blur", hide);
          document.addEventListener("visibilitychange", onVisibility);
          document.documentElement.addEventListener("mouseleave", hide);
          cleanups.push(() => {
            cancelAnimationFrame(raf);
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("blur", hide);
            document.removeEventListener("visibilitychange", onVisibility);
            document.documentElement.removeEventListener("mouseleave", hide);
            gsap.set(cursor, { scale: 0, opacity: 0 });
          });

          q("[data-mask]").forEach((mask) => {
            const inner = mask.querySelector("[data-img-inner]");
            const opts = { duration: 0.8, ease: "power3.out" };
            const rx = gsap.quickTo(mask, "rotationX", opts);
            const ry = gsap.quickTo(mask, "rotationY", opts);
            const ix = gsap.quickTo(inner, "x", opts);
            const iy = gsap.quickTo(inner, "y", opts);
            gsap.set(mask, { transformPerspective: 1200 });
            const tilt = mask.closest("[data-featured]") ? 1.2 : 3; // the big frame tilts less

            const move = (e) => {
              const r = mask.getBoundingClientRect();
              const dx = (e.clientX - r.left) / r.width - 0.5;
              const dy = (e.clientY - r.top) / r.height - 0.5;
              ry(dx * tilt);
              rx(-dy * tilt);
              ix(-dx * 18);
              iy(-dy * 18);
            };
            const leave = () => {
              rx(0);
              ry(0);
              ix(0);
              iy(0);
            };
            mask.addEventListener("mousemove", move);
            mask.addEventListener("mouseleave", leave);
            cleanups.push(() => {
              mask.removeEventListener("mousemove", move);
              mask.removeEventListener("mouseleave", leave);
            });
          });
        }

        return () => cleanups.forEach((fn) => fn());
      }
    );

    // The section's height changes with the filter, so later sections' triggers need fresh positions.
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [filter]);

  if (!items.length) return null;

  return (
    <section
      id="projects"
      ref={rootRef}
      className="grain relative overflow-hidden border-t border-gold/15 bg-navy-deep pt-12 pb-10 text-ivory md:pt-14 md:pb-12 lg:pt-16 lg:pb-12"
    >
      {/* Header */}
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel chapter="V">Selected Works</SectionLabel>
            <RevealText as="h2" className="mt-5 max-w-2xl font-serif text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
              {projects.heading}
            </RevealText>
          </div>

          <div className="lg:max-w-[50%] lg:text-right">
            <p className="label text-stone">
              <span className="text-gold">{pad(items.length)}</span> Projects
            </p>
            {/* Filters */}
            <div
              role="group"
              aria-label="Filter projects by type"
              className="no-scrollbar -mx-6 mt-5 flex gap-x-7 gap-y-1 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:px-0 lg:justify-end"
            >
              {types.map((type) => {
                const active = filter === type;
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(type)}
                    className={`label group/f relative shrink-0 py-2 transition-colors duration-300 ${
                      active ? "text-gold" : "text-ivory/50 hover:text-ivory"
                    }`}
                  >
                    {type}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gold transition-transform duration-500 ease-luxe ${
                        active ? "scale-x-100" : "scale-x-0 group-hover/f:scale-x-100"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Featured — full bleed */}
      {showFeatured && featured && <FeaturedProject project={featured} total={items.length} />}

      {/* The sequence */}
      <div data-plates className="container-x relative mt-20 lg:mt-32">
        <span
          data-thread
          aria-hidden="true"
          className="absolute left-1/2 top-0 hidden h-full w-px origin-top bg-gold/15 lg:block"
        />
        <div className="flex flex-col gap-16 lg:gap-0">
          {plates.map((project, i) => (
            <ProjectPlate
              key={`${filter}-${project.name}`}
              project={project}
              number={items.indexOf(project) + 1}
              slot={i % PATTERN.length}
              first={i === 0}
            />
          ))}
        </div>
      </div>

      {/* Custom cursor (desktop, mouse only — positioned by GSAP) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 hidden h-24 w-24 items-center justify-center rounded-full bg-gold text-navy opacity-0 lg:flex"
      >
        <span className="label">View</span>
      </div>
    </section>
  );
}
