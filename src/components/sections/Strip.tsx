"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const top = ["Web development", "IT operations", "Campus information systems", "User support"];
const bottom = ["Information systems", "Responsive interfaces", "Troubleshooting", "Trail running"];

function Row({ words, className }: { words: string[]; className: string }) {
  // The list repeats so the row never runs out while it slides; only the first run is read aloud.
  return (
    <div className={`strip__row ${className}`}>
      {[0, 1, 2].map((run) => (
        <ul key={run} aria-hidden={run > 0 ? true : undefined}>
          {words.map((word) => (
            <li key={word}>{word}</li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** Two rows of what the work is, pulled in opposite directions by the scroll itself. */
export default function Strip() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const scrollTrigger = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 };
        gsap.fromTo(".strip__row--a", { xPercent: 0 }, { xPercent: -22, ease: "none", scrollTrigger });
        gsap.fromTo(".strip__row--b", { xPercent: -22 }, { xPercent: 0, ease: "none", scrollTrigger });
      });
    },
    { scope: root },
  );

  return (
    <div className="strip" ref={root}>
      <Row words={top} className="strip__row--a" />
      <Row words={bottom} className="strip__row--b" />
    </div>
  );
}
