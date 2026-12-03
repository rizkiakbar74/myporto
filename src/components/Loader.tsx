"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { profile } from "@/data/profile";

/**
 * The intro curtain. The count from 000 to 100 and the bar under it are plain CSS
 * animations, so they start with the first paint and keep going while the page's
 * JavaScript is still downloading or hydrating. GSAP only lifts the sheet once the
 * count has finished.
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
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

      const counter = el.querySelector<HTMLElement>(".loader__count")!;
      const cssCounts = "registerProperty" in CSS && CSS.supports("width", "mod(10px, 3px)");
      let finished: Promise<unknown>;

      if (cssCounts) {
        const runs = counter.getAnimations();
        finished = runs.length ? Promise.all(runs.map((run) => run.finished)) : Promise.resolve();
      } else {
        // Older browsers cannot count in CSS; GSAP writes the digits instead, picking up
        // from however far the bar has already run.
        el.classList.add("loader--js");
        const progress = { value: 0 };
        const elapsed = Number(counter.getAnimations()[0]?.currentTime ?? 0) / 1000;
        finished = gsap
          .to(progress, {
            value: 100,
            duration: Math.max(0.3, 1.95 - elapsed),
            ease: "power1.out",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(progress.value)).padStart(3, "0");
            },
          })
          .then();
      }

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
          <span ref={count}>000</span>
        </p>
        <div className="loader__bar">
          <span />
        </div>
      </div>
    </div>
  );
}
