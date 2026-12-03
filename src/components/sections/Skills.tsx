"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Split from "@/components/Split";
import { skillGroups, workflow } from "@/data/skills";

const pad = (value: number) => String(value).padStart(2, "0");
const ease = [0.16, 1, 0.3, 1] as const;

const list = { hidden: {}, shown: { transition: { staggerChildren: 0.09 } } };
const row = {
  hidden: { opacity: 0, y: 36, transition: { duration: 0 } },
  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};
const rule = {
  hidden: { scaleX: 0, transition: { duration: 0 } },
  shown: { scaleX: 1, transition: { duration: 1.1, ease } },
};

/**
 * The server sends the rows visible. Once scripting is running they are tucked
 * away off screen, then shown again, staggered, as the list scrolls into view.
 */
function useArrival<T extends Element>() {
  const ref = useRef<T>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [armed, setArmed] = useState(false);
  useEffect(() => setArmed(true), []);
  return { ref, state: !armed || reduce || inView ? "shown" : "hidden" };
}

/** Motion (framer-motion) owns this section: variants, stagger and useInView. */
export default function Skills() {
  const sheet = useArrival<HTMLUListElement>();
  const steps = useArrival<HTMLOListElement>();

  return (
    <section className="skills well grained" id="keahlian">
      <div className="container">
        <Split text="Skills" className="section-head" />

        <motion.ul className="sheet sheet--skills" ref={sheet.ref} variants={list} initial={false} animate={sheet.state}>
          {skillGroups.map((group) => (
            <motion.li className="sheet__row" key={group.title} variants={row}>
              <motion.span className="sheet__rule" variants={rule} aria-hidden="true" />
              <span className="sheet__label">
                {group.title}
                <span className="sheet__hint">{group.description}</span>
              </span>
              <span className="sheet__value">{group.skills.join(", ")}</span>
            </motion.li>
          ))}
        </motion.ul>

        <h3 className="skills__subhead">How the work goes</h3>
        <motion.ol className="steps" ref={steps.ref} variants={list} initial={false} animate={steps.state}>
          {workflow.map((step, index) => (
            <motion.li className="steps__item" key={step} variants={row}>
              <span className="figure steps__num">{pad(index + 1)}</span>
              <span>{step}</span>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
