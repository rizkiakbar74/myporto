"use client";

import { useRef } from "react";
import Split from "@/components/Split";
import { DESKTOP, gsap, useGSAP } from "@/lib/gsap";
import { experiences } from "@/data/experience";

const startYear = (period: string) => period.split(" — ")[0].split(" ").pop() ?? "";
const pad = (value: number) => String(value).padStart(2, "0");

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const current = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Pinned section: one screen, five jobs. Each scroll step turns the year and swaps the record.
      mm.add(DESKTOP, () => {
        const section = root.current!;
        const items = gsap.utils.toArray<HTMLElement>(".exp__item", section);
        section.classList.add("exp--stacked");

        const timeline = gsap.timeline({
          // Read from the timeline itself, so the counter stays right after the scrub settles.
          onUpdate: () => {
            const index = Math.min(items.length - 1, Math.round(timeline.time()));
            if (current.current) current.current.textContent = pad(index + 1);
          },
          scrollTrigger: {
            trigger: ".exp__pin",
            start: "top top",
            end: () => `+=${window.innerHeight * items.length * 0.75}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        items.forEach((item, index) => {
          if (index === 0) return;
          const previous = items[index - 1];
          timeline
            .to(previous.querySelector(".exp__year"), { yPercent: -70, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, index - 0.5)
            .to(previous.querySelector(".exp__copy"), { y: -40, autoAlpha: 0, duration: 0.4, ease: "power2.in" }, index - 0.5)
            .fromTo(item.querySelector(".exp__year"), { yPercent: 70, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: "power2.out" }, index)
            .fromTo(item.querySelector(".exp__copy"), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, ease: "power2.out" }, index);
        });
        timeline.to({}, { duration: 0.5 });
        timeline.fromTo(".exp__rail span", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: timeline.duration() }, 0);

        return () => {
          section.classList.remove("exp--stacked");
          if (current.current) current.current.textContent = pad(1);
        };
      });
    },
    { scope: root },
  );

  return (
    <section className="exp" id="pengalaman" ref={root}>
      <div className="exp__pin">
        <div className="container exp__inner">
          <header className="exp__head">
            <Split text="Experience" className="section-head" />
            <p className="exp__count">
              <span ref={current}>01</span> of {pad(experiences.length)}
            </p>
          </header>

          <ol className="exp__list">
            {experiences.map((item) => (
              <li className="exp__item" key={item.company}>
                <p className="figure exp__year">{startYear(item.period)}</p>
                <div className="exp__copy">
                  <h3>{item.company}</h3>
                  <p className="exp__role">{item.role}</p>
                  <p className="caption">
                    {item.period}
                    {item.location ? `, ${item.location}` : ""}
                  </p>
                  <ul className="exp__points">
                    {item.description.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  {item.href ? (
                    <a className="link" href={item.href} target="_blank" rel="noreferrer">
                      Visit {item.company.replace(/^(PT|CV) /, "")}
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>

          <div className="exp__rail" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}
