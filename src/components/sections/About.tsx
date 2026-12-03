"use client";

import { useRef } from "react";
import Image from "next/image";
import { DESKTOP, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { education } from "@/data/education";
import { portraitPhoto } from "@/data/photos";
import { profile } from "@/data/profile";

const statement = "I turn work needs into simple, usable digital experiences.";

const figures = [
  { value: 2023, decimals: 0, label: "Active at Institut Teknologi Indonesia since" },
  { value: 3.43, decimals: 2, label: "GPA, Bachelor of Information Systems" },
  { value: 83.75, decimals: 2, label: "Final score, vocational school in Multimedia" },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Pinned section: the screen holds while the sentence is read in, word by word.
      mm.add(DESKTOP, () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: ".about__pin", start: "top top", end: "+=140%", pin: true, scrub: 0.5 },
          })
          .fromTo(".about__plate", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", ease: "none", duration: 0.5 }, 0)
          .fromTo(".about__plate img", { scale: 1.35 }, { scale: 1, ease: "none", duration: 1 }, 0)
          .fromTo(".about__word", { opacity: 0.14 }, { opacity: 1, ease: "none", stagger: 0.1, duration: 0.2 }, 0.1)
          .to({}, { duration: 0.15 });
      });

      // Small screens read the same sentence in without the pin.
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 59.99rem)", () => {
        gsap.fromTo(
          ".about__word",
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: ".about__statement", start: "top 85%", end: "bottom 45%", scrub: 0.5 },
          },
        );
      });

      mm.add(MOTION_OK, () => {
        // Figures count up to their real values once.
        gsap.utils.toArray<HTMLElement>(".about__value").forEach((el) => {
          const end = Number(el.dataset.value);
          const decimals = Number(el.dataset.decimals);
          const counter = { value: 0 };
          gsap.to(counter, {
            value: end,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = counter.value.toFixed(decimals);
            },
          });
        });

        gsap.from(".about__body [data-rise]", {
          y: 36,
          autoAlpha: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ".about__body", start: "top 80%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="about" id="tentang" ref={root}>
      <div className="about__pin">
        <div className="container about__grid">
          <figure className="about__figure">
            <div className="about__plate">
              <Image src={portraitPhoto.src} alt={portraitPhoto.alt} sizes="(min-width: 60rem) 34vw, 90vw" placeholder="blur" />
            </div>
            <figcaption className="caption">
              {profile.name}, {profile.location}
            </figcaption>
          </figure>
          <h2 className="about__statement" aria-label={statement}>
            {statement.split(" ").map((word, index) => (
              <span className="about__word" aria-hidden="true" key={`${word}-${index}`}>
                {word}{" "}
              </span>
            ))}
          </h2>
        </div>
      </div>

      <div className="well grained about__body">
        <div className="container about__cols">
          <p className="lead" data-rise>
            {profile.about}
          </p>
          <p data-rise>{profile.subheadline}</p>
        </div>

        <dl className="container about__figures">
          {figures.map((item) => (
            <div className="about__fig" key={item.label} data-rise>
              <dt>{item.label}</dt>
              <dd className="figure about__value" data-value={item.value} data-decimals={item.decimals}>
                {item.value.toFixed(item.decimals)}
              </dd>
            </div>
          ))}
        </dl>

        <div className="container">
          <h3 className="about__subhead" data-rise>
            Education
          </h3>
          <ul className="sheet">
            {education.map((item) => (
              <li className="sheet__row" key={item.school} data-rise>
                <span className="sheet__label">{item.period}</span>
                <span className="sheet__value">{item.school}</span>
                <span className="sheet__note">
                  {item.major}. {item.detail}.
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
