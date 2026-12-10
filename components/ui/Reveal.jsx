"use client";

// Wrap anything in <Reveal> to animate it in when it scrolls into view.
//
//   <Reveal>Text</Reveal>                     → slides up and fades in (default)
//   <Reveal variant="fade">                   → fades in
//   <Reveal variant="line" className="h-px bg-gold" />  → gold line draws left to right
//   <Reveal variant="image">                  → image unveils from the bottom
//   <Reveal delay={0.2} as="h2">              → wait 0.2s / render as an <h2>
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const animations = {
  up: { from: { y: 48, opacity: 0 }, to: { y: 0, opacity: 1 } },
  fade: { from: { opacity: 0 }, to: { opacity: 1 } },
  line: { from: { scaleX: 0, transformOrigin: "left center" }, to: { scaleX: 1 } },
  image: {
    from: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 },
    to: { clipPath: "inset(0% 0% 0% 0%)", scale: 1 },
  },
};

export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 1.1,
  as: Tag = "div",
  className = "",
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();

    // Only animate if the visitor hasn't asked for reduced motion
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const { from, to } = animations[variant] || animations.up;
      gsap.fromTo(el, from, {
        ...to,
        delay,
        duration: variant === "image" ? 1.6 : duration,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    return () => mm.revert();
  }, [variant, delay, duration]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
