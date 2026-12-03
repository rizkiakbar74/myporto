"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/scroll";
import { profile } from "@/data/profile";

const links = [
  { label: "About", href: "#tentang" },
  { label: "Experience", href: "#pengalaman" },
  { label: "Projects", href: "#projek" },
  { label: "Gallery", href: "#galeri" },
  { label: "Skills", href: "#keahlian" },
  { label: "Contact", href: "#kontak" },
];

export default function Nav() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  // GSAP ScrollTrigger: the bar slides away going down and returns going up.
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          el.classList.toggle("is-solid", self.scroll() > 80);
          el.classList.toggle("is-away", self.direction === 1 && self.scroll() > 400);
        },
      });
      gsap.to(".progress span", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });
    },
    { scope: root },
  );

  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav" ref={root}>
      <div className="progress" aria-hidden="true">
        <span />
      </div>
      <div className="container nav__inner">
        <a className="nav__brand" href="#beranda" aria-label="Back to home">
          {profile.brandName}
        </a>
        <nav className="nav__links" aria-label="Primary">
          {links.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--small nav__cv" href={profile.cv} download>
          Download CV
        </a>
        <button
          className="nav__toggle"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Motion: the small-screen menu wipes down and its links arrive one after another. */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu"
            className="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="menu__links" aria-label="Menu">
              {links.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 48, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.18 + index * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <a className="btn btn--primary" href={profile.cv} download onClick={() => setOpen(false)}>
              Download CV
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
