import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

/** Motion runs only for visitors who have not asked for less of it. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
/** Pinned and horizontal choreography needs room; small screens get the plain layout. */
export const DESKTOP = "(prefers-reduced-motion: no-preference) and (min-width: 60rem)";

export { gsap, ScrollTrigger, SplitText, useGSAP };
