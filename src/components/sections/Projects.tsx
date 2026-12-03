"use client";

import { useRef } from "react";
import Image from "next/image";
import Split from "@/components/Split";
import { DESKTOP, gsap, useGSAP } from "@/lib/gsap";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const pad = (value: number) => String(value).padStart(2, "0");
const numerals = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const count = numerals[projects.length] ?? String(projects.length);

export default function Projects() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Horizontal scroll: the section pins and the vertical scroll drives the row sideways.
      mm.add(DESKTOP, () => {
        const section = root.current!;
        const track = section.querySelector<HTMLElement>(".work__track")!;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        section.classList.add("work--rail");

        const lean = gsap.quickTo(".work__plate", "skewX", { duration: 0.5, ease: "power3.out" });
        const rest = () => lean(0);
        window.addEventListener("scrollend", rest);

        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".work__pin",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            // The plates lean with the speed of the scroll and settle when it stops.
            onUpdate: (self) => lean(gsap.utils.clamp(-5, 5, self.getVelocity() / -450)),
          },
        });

        // Parallax inside each plate: the screenshot drifts against the frame that holds it.
        gsap.utils.toArray<HTMLElement>(".work__plate", section).forEach((plate) => {
          gsap.fromTo(
            plate.querySelector(".work__shot"),
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: "none",
              scrollTrigger: { trigger: plate, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
            },
          );
        });

        gsap.fromTo(
          ".work__bar span",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".work__pin", start: "top top", end: () => `+=${distance()}`, scrub: 0.3 } },
        );

        return () => {
          window.removeEventListener("scrollend", rest);
          section.classList.remove("work--rail");
        };
      });

      // Without the rail the plates stack, and each one rises once as it arrives.
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 59.99rem)", () => {
        gsap.utils.toArray<HTMLElement>(".work__plate").forEach((plate) => {
          gsap.from(plate, {
            y: 48,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: plate, start: "top 88%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="work" id="projek" ref={root}>
      <div className="work__pin">
        <div className="work__track">
          <header className="work__intro">
            <Split text="Selected work" className="section-head" />
            <p className="lead">
              {count} sites and applications, from campus systems to side projects. Keep scrolling, they pass
              sideways.
            </p>
          </header>

          {projects.map((project, index) => (
            <article className="work__plate" key={project.title}>
              <a
                className="work__media"
                href={project.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="Open"
                aria-label={`Open ${project.title}`}
              >
                <span className="work__shot">
                  <Image
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    fill
                    sizes="(min-width: 60rem) 48vw, 92vw"
                  />
                </span>
              </a>
              <div className="work__meta">
                <p className="figure work__num">{pad(index + 1)}</p>
                <div>
                  <h3>{project.title}</h3>
                  <p className="caption">
                    {project.category}, {project.status.toLowerCase()}
                  </p>
                  <p className="work__desc">{project.description}</p>
                  <p className="caption">{project.stack.join(", ")}</p>
                </div>
              </div>
            </article>
          ))}

          <div className="work__end">
            <p className="section-head work__end-head">More on GitHub</p>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
              Open GitHub
            </a>
          </div>
        </div>

        <div className="work__bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
