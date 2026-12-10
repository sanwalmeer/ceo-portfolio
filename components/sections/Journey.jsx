"use client";

// 4. CAREER JOURNEY (Chapter III) — timeline of milestones.
// Desktop: the section pins and the timeline scrolls sideways as you scroll down.
// Mobile: a simple vertical timeline.
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import { journey } from "../../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current;
      const distance = () => track.scrollWidth - window.innerWidth;
      const scrollSettings = {
        trigger: sectionRef.current,
        start: "top top",
        end: () => "+=" + distance(),
        scrub: 1,
        invalidateOnRefresh: true,
      };

      gsap.set(wrapperRef.current, { overflow: "hidden" });
      gsap.to(track, { x: () => -distance(), ease: "none", scrollTrigger: { ...scrollSettings, pin: true } });
      gsap.fromTo(progressRef.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: scrollSettings });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="bg-ivory py-28 text-onyx md:py-40 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0"
    >
      <div className="container-x">
        <SectionLabel chapter="III" tone="light">
          The Journey
        </SectionLabel>
        <Reveal as="h2" className="mt-8 max-w-3xl font-serif text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
          {journey.heading}
        </Reveal>

        {/* Progress bar (desktop only) */}
        <div className="mt-12 hidden h-px w-full bg-onyx/10 lg:block">
          <div ref={progressRef} className="h-px w-full origin-left bg-gold-deep" />
        </div>
      </div>

      {/* Timeline */}
      <div ref={wrapperRef} className="no-scrollbar mt-16 lg:mt-20 lg:overflow-x-auto">
        <ol
          ref={trackRef}
          className="container-x relative flex flex-col gap-14 lg:w-max lg:max-w-none lg:flex-row lg:gap-0 lg:pl-[max(5rem,calc((100vw_-_1440px)/2_+_5rem))] lg:pr-20"
        >
          {/* The line: vertical on mobile, horizontal on desktop */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[calc(1.5rem+3px)] top-2 w-px bg-gold-deep/30 md:left-[calc(3rem+3px)] lg:bottom-auto lg:left-0 lg:right-0 lg:top-[3px] lg:h-px lg:w-auto"
          />

          {journey.milestones.map((m, i) => (
            <li key={i} className="relative pl-10 lg:w-[28rem] lg:shrink-0 lg:pl-0 lg:pr-16 lg:pt-12">
              <span aria-hidden="true" className="absolute left-0 top-2 h-[7px] w-[7px] rounded-full bg-gold-deep lg:top-0" />
              <Reveal>
                <p className="font-serif text-6xl leading-none text-gold-deep lg:text-7xl">{m.year}</p>
                <h3 className="mt-6 font-serif text-2xl md:text-3xl">{m.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-onyx/65">{m.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
