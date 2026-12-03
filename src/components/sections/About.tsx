"use client";

import { useRef } from "react";
import Image from "next/image";
import Split from "@/components/Split";
import { DESKTOP, gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { education } from "@/data/education";
import { portraitPhoto } from "@/data/photos";
import { profile } from "@/data/profile";

const statement = "I turn work needs into simple, usable digital experiences.";

const figures = [
  { value: 2023, decimals: 0, label: "Active at Institut Teknologi Indonesia since" },
  { value: 3.43, decimals: 2, label: "GPA, Bachelor of Information Systems" },
  { value: 83.75, decimals: 2, label: "Final score, vocational school in Multimedia" },
];

/** Each digit spins through the strip this many full turns before it lands. */
const ROLLS = 2;
const STRIP = Array.from({ length: (ROLLS + 1) * 10 }, (_, index) => String(index % 10));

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
        // The two paragraphs come up line by line from behind a mask, each when it is reached.
        gsap.utils.toArray<HTMLElement>(".about__cols p").forEach((paragraph, index) => {
          SplitText.create(paragraph, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 105,
                duration: 1.1,
                ease: "expo.out",
                stagger: 0.09,
                delay: index * 0.15,
                scrollTrigger: { trigger: paragraph, start: "top 86%", once: true },
              }),
          });
        });

        // Each figure: its rule draws down, the digits spin into place like a counter, then the label settles.
        gsap.utils.toArray<HTMLElement>(".about__fig").forEach((fig, index) => {
          const strips = fig.querySelectorAll<HTMLElement>(".about__strip");
          gsap
            .timeline({
              delay: index * 0.12,
              scrollTrigger: { trigger: fig, start: "top 88%", once: true },
            })
            .from(fig.querySelector(".about__rule"), { scaleY: 0, duration: 0.9, ease: "expo.inOut" }, 0)
            .fromTo(
              strips,
              { y: (_, el: HTMLElement) => `${-Number(el.dataset.digit)}em` },
              { y: (_, el: HTMLElement) => `${-(ROLLS * 10 + Number(el.dataset.digit))}em`, duration: 1.9, ease: "expo.out", stagger: 0.11 },
              0.15,
            )
            .from(fig.querySelector(".about__point"), { autoAlpha: 0, duration: 0.4 }, 0.6)
            .from(fig.querySelector("dt"), { y: 18, autoAlpha: 0, duration: 0.9, ease: "expo.out" }, 0.75);
        });

        // Education: the title rises letter by letter, every row draws its rule and lifts the school in.
        gsap.from(".about__subhead .split__char", {
          yPercent: 115,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.03,
          scrollTrigger: { trigger: ".about__subhead", start: "top 88%", once: true },
        });

        gsap.utils.toArray<HTMLElement>(".sheet--edu .sheet__row").forEach((row) => {
          const school = SplitText.create(row.querySelector(".sheet__value"), { type: "lines", mask: "lines" });
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 88%", once: true } })
            .from(row.querySelector(".sheet__rule"), { scaleX: 0, duration: 1.2, ease: "expo.inOut" }, 0)
            .from(row.querySelector(".sheet__label"), { x: -24, autoAlpha: 0, duration: 0.9, ease: "expo.out" }, 0.3)
            .from(school.lines, { yPercent: 105, duration: 1, ease: "expo.out", stagger: 0.08 }, 0.35)
            .from(row.querySelector(".sheet__note"), { x: 24, autoAlpha: 0, duration: 0.9, ease: "expo.out" }, 0.45);
        });
      });

      // On wide screens the three figures drift at different speeds as the page passes them.
      mm.add(DESKTOP, () => {
        gsap.utils.toArray<HTMLElement>(".about__fig").forEach((fig, index) => {
          gsap.fromTo(
            fig,
            { yPercent: 8 * (index + 1) },
            {
              yPercent: -8 * (index + 1),
              ease: "none",
              scrollTrigger: { trigger: ".about__figures", start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="about" id="tentang" ref={root}>
      <div className="about__pin">
        <div className="container about__grid">
          <div className="about__figure">
            <div className="about__plate">
              <Image src={portraitPhoto.src} alt={portraitPhoto.alt} sizes="(min-width: 60rem) 34vw, 90vw" placeholder="blur" />
            </div>
          </div>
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
          <p className="lead">{profile.about}</p>
          <p>{profile.subheadline}</p>
        </div>

        <dl className="container about__figures">
          {figures.map((item) => {
            const text = item.value.toFixed(item.decimals);
            return (
              <div className="about__fig" key={item.label}>
                <span className="about__rule" aria-hidden="true" />
                <dt>{item.label}</dt>
                <dd className="figure about__value">
                  <span className="sr-only">{text}</span>
                  <span className="about__digits" aria-hidden="true">
                    {Array.from(text).map((char, index) =>
                      char === "." ? (
                        <span className="about__point" key={index}>
                          .
                        </span>
                      ) : (
                        <span className="about__place" key={index}>
                          <span
                            className="about__strip"
                            data-digit={char}
                            style={{ transform: `translateY(${-(ROLLS * 10 + Number(char))}em)` }}
                          >
                            {STRIP.map((digit, at) => (
                              <span key={at}>{digit}</span>
                            ))}
                          </span>
                        </span>
                      ),
                    )}
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>

        <div className="container">
          <Split text="Education" as="h3" className="about__subhead" animate={false} />
          <ul className="sheet sheet--edu">
            {education.map((item) => (
              <li className="sheet__row" key={item.school}>
                <span className="sheet__rule" aria-hidden="true" />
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
