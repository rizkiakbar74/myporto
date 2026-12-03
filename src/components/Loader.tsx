"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { profile } from "@/data/profile";

/** The intro curtain: a counter develops to 100, then the sheet lifts off the page. */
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

      // Start only after the browser has painted twice: on a slow machine the first moments
      // after load are spent hydrating and building every ScrollTrigger, and a counter started
      // then would spend its whole run frozen at 000 and land on 100 in one jump.
      const progress = { value: 0 };
      const intro = gsap
        .timeline({ paused: true })
        .to(progress, {
          value: 100,
          duration: 1.7,
          ease: "power2.inOut",
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(progress.value)).padStart(3, "0");
          },
        })
        .to(".loader__bar span", { scaleX: 1, duration: 1.7, ease: "power2.inOut" }, 0)
        .to(".loader__inner", { yPercent: -30, autoAlpha: 0, duration: 0.45, ease: "power2.in" })
        .call(() => done.current())
        .to(el, { yPercent: -100, duration: 0.95, ease: "expo.inOut" })
        .set(el, { display: "none" });

      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => intro.play());
      });
      return () => cancelAnimationFrame(frame);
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
