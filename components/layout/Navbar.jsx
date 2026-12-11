"use client";

// Top navigation.
// - Transparent over the hero, turns into a slim blurred navy bar after scrolling.
// - Hides when scrolling down, comes back when scrolling up.
// - A thin gold line at the very top shows how far down the page you are.
// - The link of the section you are reading is highlighted.
// - Mobile: fullscreen menu (page behind it is locked) + a sticky "Inquire" button.
import { useEffect, useRef, useState } from "react";
import Button from "../ui/Button";
import { navigation as navLinks, site } from "../../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const progressRef = useRef(null);

  // Scroll state + reading progress
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > lastY && y > 200);
      setPastHero(y > window.innerHeight * 0.8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in the middle of the screen
  useEffect(() => {
    const sections = [...navLinks, { href: "#contact" }]
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock the page behind the open mobile menu
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => (document.documentElement.style.overflow = "");
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-luxe ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid ? "border-b border-gold/15 bg-navy/90 backdrop-blur-md" : "border-b border-transparent bg-transparent"}`}
      >
        {/* Reading progress */}
        <span
          ref={progressRef}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold"
        />

        <div className={`container-x flex items-center justify-between transition-[height] duration-500 ${solid ? "h-[72px]" : "h-24"}`}>
          <a href="#top" className="group flex flex-col leading-none" onClick={() => setOpen(false)}>
            <span className="font-serif text-2xl tracking-wide text-ivory">{site.name}</span>
            <span className="label mt-1.5 text-[9px] text-gold/80 transition-colors group-hover:text-gold">{site.company}</span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`label group relative py-2 transition-colors duration-300 hover:text-gold ${
                    isActive ? "text-gold" : "text-ivory/75"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ease-luxe group-hover:scale-x-100 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button href="#contact" className="px-6 py-3 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)]">
              Investor Inquiry
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="relative h-11 w-11 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <span
              className={`absolute left-2 right-2 h-px bg-ivory transition-all duration-500 ${
                open ? "top-1/2 rotate-45" : "top-[42%]"
              }`}
            />
            <span
              className={`absolute left-2 right-2 h-px bg-ivory transition-all duration-500 ${
                open ? "top-1/2 -rotate-45" : "top-[58%]"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <div
        id="mobile-menu"
        data-lenis-prevent
        className={`grain fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-navy px-6 pb-10 pt-32 transition-all duration-700 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-3">
          {[...navLinks, { label: "Contact", href: "#contact" }].map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${150 + i * 70}ms` : "0ms" }}
              className={`flex items-baseline gap-5 font-serif text-5xl text-ivory transition-all duration-700 ease-luxe ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              <span className="label text-gold/70">0{i + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mt-12 space-y-2 border-t border-gold/20 pt-6 text-ivory/60">
          <p className="label text-gold">Private Office</p>
          <a href={`mailto:${site.email}`} className="block">{site.email}</a>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="block">{site.phone}</a>
        </div>
      </div>

      {/* Mobile sticky inquiry button (appears after the hero) */}
      <div
        className={`fixed inset-x-5 bottom-5 z-30 transition-all duration-500 lg:hidden ${
          pastHero && !open && active !== "#contact" ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <Button href="#contact" className="w-full shadow-2xl shadow-black/40">
          Inquire
        </Button>
      </div>
    </>
  );
}
