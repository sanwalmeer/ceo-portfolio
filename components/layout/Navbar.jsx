"use client";

// Top navigation.
// - Transparent over the hero, turns into a slim blurred onyx bar after scrolling.
// - Hides when scrolling down, comes back when scrolling up.
// - Mobile: fullscreen menu + a sticky "Inquire" button at the bottom of the screen.
import { useEffect, useState } from "react";
import Button from "../ui/Button";
import { site } from "../../data/content";

const links = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Vision", href: "#vision" },
  { label: "Press", href: "#press" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > lastY && y > 200);
      setPastHero(y > window.innerHeight * 0.8);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled && !open ? "border-b border-gold/15 bg-onyx/80 backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="container-x flex h-20 items-center justify-between">
          <a href="#top" className="font-serif text-2xl tracking-wide text-ivory" onClick={() => setOpen(false)}>
            {site.name}
          </a>

          <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="label text-ivory/75 transition-colors duration-300 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href="#contact" variant="outline" className="px-6 py-3">
              Investor Inquiry
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="relative h-10 w-10 lg:hidden"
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
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-onyx px-6 pb-10 pt-32 transition-all duration-700 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-4">
          {[...links, { label: "Contact", href: "#contact" }].map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${150 + i * 70}ms` : "0ms" }}
              className={`font-serif text-5xl text-ivory transition-all duration-700 ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="space-y-2 border-t border-gold/20 pt-6 text-ivory/60">
          <p className="label text-gold">Private Office</p>
          <p>{site.email}</p>
          <p>{site.phone}</p>
        </div>
      </div>

      {/* Mobile sticky inquiry button (appears after the hero) */}
      <div
        className={`fixed inset-x-5 bottom-5 z-30 transition-all duration-500 lg:hidden ${
          pastHero && !open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <Button href="#contact" className="w-full shadow-2xl shadow-black/40">
          Inquire
        </Button>
      </div>
    </>
  );
}
