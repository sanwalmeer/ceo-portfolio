"use client";

// 6. REAL ESTATE PROJECTS — "Selected Works" (Chapter V).
//
// Layout: an endless gallery ribbon. Tall portrait project images sit side by side (about four
// on a desktop screen) and the whole row drifts slowly to the right, looping forever. Each image
// is softly darkened with the project's name centred on it; hovering lifts the veil.
//
// Interaction:
//   • the row moves on its own and pauses while the pointer is over it (or a card has focus)
//   • drag with the mouse, or swipe on touch screens, to move it yourself
//   • the arrow buttons step one project at a time
//   • clicking a project opens its page (new tab for external links)
// Filters are created automatically from each project's "type". Content: `projects` in data/content.js.
//
// Motion: GSAP ticker drives the drift; arrow steps are GSAP tweens. The drift stops while the
// section is off screen. Reduced motion → no automatic drift (drag and arrows still work).
import { useCallback, useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Photo from "../ui/Photo";
import RevealText from "../ui/RevealText";
import SectionLabel from "../ui/SectionLabel";
import { projects } from "../../data/content";

gsap.registerPlugin(ScrollTrigger);

const SPEED = 38; // drift speed in px per second (positive = moving right)

function linkProps(url) {
  if (!url) return {};
  const external = url.startsWith("http");
  return { href: url, ...(external && { target: "_blank", rel: "noopener noreferrer" }) };
}

// Official-looking "DELIVERED" seal for projects that have been handed over (delivered: true in content.js).
// A rotated gold double-ring stamp with circular lettering and a check mark at its centre.
function DeliveredSeal() {
  const id = useId().replace(/:/g, "");
  return (
    <div
      role="img"
      aria-label="Delivered"
      className="pointer-events-none absolute right-4 top-4 z-10 h-24 w-24 -rotate-[14deg] drop-shadow-[0_6px_18px_rgba(0,0,0,0.55)] md:right-5 md:top-5 md:h-28 md:w-28"
    >
      <svg viewBox="0 0 120 120" className="h-full w-full text-gold" aria-hidden="true">
        <defs>
          <path id={`seal-${id}`} d="M60,60 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
        </defs>
        <circle cx="60" cy="60" r="57" fill="rgb(7 16 28 / 0.72)" />
        <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1.5 2.5" />
        <circle cx="60" cy="60" r="31" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <text fill="currentColor" fontSize="8.4" fontWeight="600" letterSpacing="2.6" fontFamily="var(--font-sans)">
          <textPath href={`#seal-${id}`} startOffset="0">MGC DEVELOPMENTS · HANDED OVER ·</textPath>
        </text>
        <path d="M49 54 l7 7 l14 -15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="60" y="76" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="700" letterSpacing="1.6" fontFamily="var(--font-sans)">
          DELIVERED
        </text>
      </svg>
    </div>
  );
}

function ProjectCard({ project, hidden, onClick }) {
  const Tag = project.url ? "a" : "div";
  return (
    <li data-card aria-hidden={hidden || undefined} className="w-[78vw] shrink-0 sm:w-[46vw] lg:w-[22.5vw]">
      <Tag
        {...linkProps(project.url)}
        tabIndex={hidden ? -1 : undefined}
        draggable={false}
        onClick={onClick}
        className="group relative block aspect-[3/4] overflow-hidden bg-navy focus-visible:outline-none"
      >
        <Photo
          src={project.image}
          alt={hidden ? "" : `${project.name}, ${project.location}`}
          caption={`Project photo — ${project.name}`}
          tone="dark"
          className="h-full w-full"
          imgClassName="pointer-events-none transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
          sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 78vw"
        />

        {/* veil — lifts on hover */}
        <div className="pointer-events-none absolute inset-0 bg-navy-deep/55 transition-colors duration-700 group-hover:bg-navy-deep/25 group-focus-visible:bg-navy-deep/25" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

        {project.delivered && <DeliveredSeal />}

        {/* centred title */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          {project.status && <p className="label text-gold">{project.status}</p>}
          <h3 className="mt-4 font-serif text-3xl leading-[1.05] text-ivory md:text-4xl xl:text-[2.6rem]">{project.name}</h3>
          <span className="mt-5 block h-px w-12 bg-gold transition-[width] duration-700 ease-luxe group-hover:w-24 group-focus-visible:w-24" />
          <p className="label mt-5 text-ivory/75">{project.location}</p>
        </div>

        {/* bottom: type + link, revealed on hover */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-3 items-center justify-between gap-4 p-5 opacity-0 transition-[opacity,translate] duration-700 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 lg:p-6">
          <span className="label text-ivory/70">{project.type}</span>
          {project.url && <span className="label text-ivory">View Project ↗</span>}
        </div>
      </Tag>
    </li>
  );
}

function ArrowButton({ dir, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous project" : "Next project"}
      className="group/arrow relative grid h-12 w-12 place-items-center overflow-hidden rounded-full border border-ivory/25 text-ivory transition-colors duration-500 hover:border-gold focus-visible:border-gold md:h-14 md:w-14"
    >
      <span className="absolute inset-0 scale-0 rounded-full bg-gold transition-transform duration-500 ease-luxe group-hover/arrow:scale-100 group-focus-visible/arrow:scale-100" />
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`relative h-5 w-5 transition-colors duration-500 group-hover/arrow:text-navy group-focus-visible/arrow:text-navy ${
          dir === "prev" ? "rotate-180" : ""
        }`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      >
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const rootRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const motion = useRef({ pos: 0, setW: 0, step: 0, hover: false, focus: false, dragging: false, stepping: false, visible: true });
  const drag = useRef(null);

  const items = projects.items.filter((p) => p.name);
  const types = ["All", ...new Set(items.map((p) => p.type).filter(Boolean))];
  const shown = filter === "All" ? items : items.filter((p) => p.type === filter);
  // Enough copies of the row to always cover the widest screens while looping.
  const copies = Math.max(3, Math.ceil(12 / Math.max(shown.length, 1)));

  const render = useCallback(() => {
    const m = motion.current;
    if (!trackRef.current || !m.setW) return;
    const x = gsap.utils.wrap(-m.setW, 0, m.pos);
    gsap.set(trackRef.current, { x });
  }, []);

  // Measure the width of one copy of the row (and one card step).
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll("[data-card]");
    if (!cards.length) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = cards[0].offsetWidth + gap;
    const m = motion.current;
    m.step = step;
    m.setW = step * shown.length;
    render();
  }, [shown.length, render]);

  // Drift loop
  useEffect(() => {
    const m = motion.current;
    m.pos = 0;
    measure();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tick = (_t, dt) => {
      if (!reduce.matches && m.visible && !m.hover && !m.focus && !m.dragging && !m.stepping) {
        m.pos += (SPEED * Math.min(dt, 64)) / 1000;
        render();
      }
    };
    gsap.ticker.add(tick);

    const io = new IntersectionObserver(([entry]) => (m.visible = entry.isIntersecting), { rootMargin: "100px" });
    if (viewportRef.current) io.observe(viewportRef.current);
    window.addEventListener("resize", measure);
    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
      window.removeEventListener("resize", measure);
      gsap.killTweensOf(m);
    };
  }, [filter, measure, render]);

  // Entrance: cards rise in one after another
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(root.querySelectorAll("[data-card] > *"), {
        yPercent: 12,
        opacity: 0,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.07,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: viewportRef.current, start: "top 85%", once: true },
      });
    });
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [filter]);

  // Arrow buttons: glide exactly one card
  const stepBy = (dir) => {
    const m = motion.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    m.stepping = true;
    gsap.to(m, {
      pos: Math.round(m.pos / m.step) * m.step + dir * m.step,
      duration: reduce ? 0 : 1,
      ease: "power3.inOut",
      overwrite: true,
      onUpdate: render,
      onComplete: () => (m.stepping = false),
    });
  };

  // Drag / swipe
  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    gsap.killTweensOf(motion.current);
    motion.current.stepping = false;
    drag.current = { x: e.clientX, y: e.clientY, last: e.clientX, moved: false, axis: null };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    if (!d.axis) {
      const dx = Math.abs(e.clientX - d.x);
      const dy = Math.abs(e.clientY - d.y);
      if (dx < 6 && dy < 6) return;
      d.axis = dx > dy ? "x" : "y";
      if (d.axis === "x") {
        motion.current.dragging = true;
        e.currentTarget.setPointerCapture?.(e.pointerId);
      }
    }
    if (d.axis !== "x") return;
    d.moved = true;
    motion.current.pos += e.clientX - d.last;
    d.last = e.clientX;
    render();
  };
  const endDrag = () => {
    motion.current.dragging = false;
    setTimeout(() => (drag.current = null), 0); // keep `moved` for the click that follows
  };
  const onCardClick = (e) => {
    if (drag.current?.moved) e.preventDefault();
  };

  if (!items.length) return null;

  return (
    <section
      id="projects"
      ref={rootRef}
      className="grain relative overflow-hidden border-t border-gold/15 bg-navy-deep pt-10 pb-8 text-ivory md:pt-12 md:pb-10 lg:pt-12 lg:pb-10"
    >
      {/* Header */}
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <SectionLabel chapter="V">Selected Works</SectionLabel>
            <RevealText as="h2" className="mt-5 max-w-2xl font-serif text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
              {projects.heading}
            </RevealText>
          </div>

          {/* Filters */}
          <div
            role="group"
            aria-label="Filter projects by type"
            className="no-scrollbar -mx-6 flex gap-x-7 gap-y-1 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:px-0 lg:max-w-[60%] lg:justify-end xl:max-w-none xl:shrink-0 xl:flex-nowrap"
          >
            {types.map((type) => {
              const on = filter === type;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(type)}
                  className={`label group/f relative shrink-0 py-2 transition-colors duration-300 ${
                    on ? "text-gold" : "text-ivory/55 hover:text-ivory"
                  }`}
                >
                  {type}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gold transition-transform duration-500 ease-luxe ${
                      on ? "scale-x-100" : "scale-x-0 group-hover/f:scale-x-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ribbon */}
      <div
        ref={viewportRef}
        role="region"
        aria-label="Projects — drag or swipe to browse"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onMouseEnter={() => (motion.current.hover = true)}
        onMouseLeave={() => (motion.current.hover = false)}
        onFocus={() => (motion.current.focus = true)}
        onBlur={() => (motion.current.focus = false)}
        className="mt-12 cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing lg:mt-16"
      >
        <ul ref={trackRef} className="flex w-max gap-4 will-change-transform md:gap-6">
          {Array.from({ length: copies }).flatMap((_, c) =>
            shown.map((project) => (
              <ProjectCard key={`${filter}-${c}-${project.name}`} project={project} hidden={c > 0} onClick={onCardClick} />
            ))
          )}
        </ul>
      </div>

      {/* Controls */}
      <div className="container-x mt-8 flex items-center justify-between gap-6 lg:mt-10">
        <p className="label text-ivory/50">
          <span className="text-gold">{String(shown.length).padStart(2, "0")}</span> Projects
          <span className="hidden sm:inline"> — drag to explore</span>
        </p>
        <div className="flex gap-3">
          <ArrowButton dir="prev" onClick={() => stepBy(1)} />
          <ArrowButton dir="next" onClick={() => stepBy(-1)} />
        </div>
      </div>
    </section>
  );
}
