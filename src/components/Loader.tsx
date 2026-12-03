"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { profile } from "@/data/profile";

const DIGITS = Array.from("0123456789");

/** One place of the odometer: a strip of digits behind a window one digit tall. */
function Place({ place, digits }: { place: "h" | "t" | "o"; digits: string[] }) {
  return (
    <span className={`loader__place loader__place--${place}`}>
      <span className="loader__strip">
        {digits.map((digit) => (
          <span key={digit}>{digit}</span>
        ))}
      </span>
    </span>
  );
}

/**
 * The intro curtain. The count from 000 to 100 and the bar under it are CSS transform
 * animations on one curve, so they start with the first paint and stay together while the
 * page's JavaScript is still loading. GSAP only lifts the sheet once both have finished.
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const done = useRef(onDone);
  done.current = onDone;

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(el, { display: "none" });
        done.current();
        return;
      }

      const exit = gsap
        .timeline({ paused: true })
        .to(".loader__inner", { yPercent: -30, autoAlpha: 0, duration: 0.45, ease: "power2.in" })
        .call(() => done.current())
        .to(el, { yPercent: -100, duration: 0.95, ease: "expo.inOut" })
        .set(el, { display: "none" });

      // The count and the bar; not the sheet's own failsafe that hides it after eight seconds.
      const runs = el
        .getAnimations({ subtree: true })
        .filter((run) => run instanceof CSSAnimation && run.animationName !== "loader-leave");
      const finished = Promise.all(runs.map((run) => run.finished));

      let alive = true;
      const lift = () => {
        if (alive) exit.play();
      };
      finished.then(lift, lift);
      return () => {
        alive = false;
      };
    },
    { scope: root },
  );

  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="loader__inner">
        <p className="loader__name">{profile.name}</p>
        <p className="loader__count figure">
          <Place place="h" digits={["0", "1"]} />
          <Place place="t" digits={DIGITS} />
          <Place place="o" digits={DIGITS} />
        </p>
        <div className="loader__bar">
          <span />
        </div>
      </div>
    </div>
  );
}
