"use client";

// Elegant headline reveal: each word rises out of an invisible mask, one after another,
// when the heading scrolls into view. Pass plain text as children.
//
//   <RevealText as="h2" className="font-serif text-5xl">A legacy built on trust.</RevealText>
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RevealText({ children, as: Tag = "h2", className = "", delay = 0, stagger = 0.045 }) {
  const ref = useRef(null);
  const text = typeof children === "string" ? children : String(children ?? "");
  const words = text.split(" ").filter(Boolean);

  useEffect(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(el.querySelectorAll("[data-word]"), {
        yPercent: 115,
        duration: 1.15,
        delay,
        stagger,
        ease: "power4.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
    return () => mm.revert();
  }, [text, delay, stagger]);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i}>
          <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <span data-word className="inline-block">
              {word}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
