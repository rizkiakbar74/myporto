"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Magnetic from "@/components/Magnetic";
import { DESKTOP, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { heroPhoto } from "@/data/photos";
import { profile } from "@/data/profile";

const title = profile.shortName.split(" ");

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);
  const readyRef = useRef(ready);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Intro: the print settles while the name rises letter by letter.
        intro.current = gsap
          .timeline({ paused: true, defaults: { ease: "expo.out" } })
          .from(".hero__photo img", { scale: 1.3, duration: 2.4 }, 0)
          .from(".hero__char", { yPercent: 115, duration: 1.3, stagger: 0.05 }, 0.15)
          .from(".hero__fade", { y: 28, autoAlpha: 0, duration: 1, stagger: 0.09 }, 0.7);
        if (readyRef.current) intro.current.progress(1);

        // Parallax: the photograph falls behind the page.
        const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.fromTo(".hero__photo", { yPercent: -6 }, { yPercent: 10, ease: "none", scrollTrigger: scrub });

        return () => {
          intro.current = null;
        };
      });

      // On wide screens the name runs ahead of the photograph and the row beneath it lets go first.
      mm.add(DESKTOP, () => {
        const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".hero__title", { yPercent: -28, ease: "none", scrollTrigger: scrub });
        gsap.to(".hero__row", { yPercent: -60, autoAlpha: 0, ease: "none", scrollTrigger: { ...scrub, end: "55% top" } });
      });
    },
    { scope: root },
  );

  useEffect(() => {
    readyRef.current = ready;
    if (ready) intro.current?.play();
  }, [ready]);

  return (
    <section className="hero" id="beranda" ref={root}>
      <div className="hero__media">
        <div className="hero__photo">
          <Image src={heroPhoto.src} alt={heroPhoto.alt} fill priority sizes="100vw" placeholder="blur" />
        </div>
      </div>

      <div className="container hero__content">
        <h1 className="hero__title" aria-label={profile.shortName}>
          {title.map((word) => (
            <span className="hero__word" aria-hidden="true" key={word}>
              {Array.from(word).map((char, index) => (
                <span className="hero__char" key={`${char}-${index}`}>
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="hero__row">
          <p className="lead hero__fade">Staff programmer and IT operations at Institut Teknologi Indonesia.</p>
          <div className="hero__actions hero__fade">
            <Magnetic>
              <a className="btn btn--primary" href="#projek">
                See the work
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn" href={profile.cv} download>
                Download CV
              </a>
            </Magnetic>
          </div>
          <p className="caption hero__caption hero__fade">{heroPhoto.plate}, above the clouds</p>
        </div>
      </div>
    </section>
  );
}
