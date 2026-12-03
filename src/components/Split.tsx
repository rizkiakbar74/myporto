"use client";

import { createElement, Fragment, useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type SplitProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** Rise into place when scrolled to. The hero drives its own letters instead. */
  animate?: boolean;
};

/**
 * Sets a heading as letters that can move one by one. Screen readers get the
 * sentence once, through aria-label; the letters themselves are hidden from them.
 */
export default function Split({ text, as = "h2", className, animate = true }: SplitProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!animate || !ref.current) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(ref.current!.querySelectorAll(".split__char"), {
          yPercent: 115,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.022,
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        });
      });
    },
    { scope: ref },
  );

  const words = text.split(" ");

  return createElement(
    as,
    { ref, className: `split ${className ?? ""}`.trim(), "aria-label": text },
    words.map((word, w) => (
      <Fragment key={`${word}-${w}`}>
      <span className="split__word" aria-hidden="true">
        {Array.from(word).map((char, c) => (
          <span className="split__char" key={`${char}-${c}`}>
            {char}
          </span>
        ))}
      </span>
      {w < words.length - 1 ? " " : null}
      </Fragment>
    )),
  );
}
