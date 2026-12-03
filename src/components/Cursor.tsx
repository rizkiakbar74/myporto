"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Motion: a ring that trails the pointer on a spring. It widens over links and
 * turns into a labelled disc over anything carrying data-cursor. Mouse only.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"idle" | "link" | "label">("idle");
  const [label, setLabel] = useState("");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 420, damping: 32, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || calm.matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const tagged = target?.closest?.("[data-cursor]");
      if (tagged) {
        setLabel(tagged.getAttribute("data-cursor") ?? "");
        setMode("label");
        return;
      }
      setMode(target?.closest?.("a, button") ? "link" : "idle");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div className="cursor" style={{ x: springX, y: springY }} aria-hidden="true">
      <motion.span
        className={`cursor__ring cursor__ring--${mode}`}
        animate={{ scale: mode === "label" ? 1 : mode === "link" ? 0.5 : 0.16 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        <motion.span
          className="cursor__label"
          animate={{ opacity: mode === "label" ? 1 : 0 }}
          transition={{ duration: 0.15 }}
        >
          {label}
        </motion.span>
      </motion.span>
    </motion.div>
  );
}
