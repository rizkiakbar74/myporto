"use client";

import { useRef } from "react";
import Image from "next/image";
import Split from "@/components/Split";
import { DESKTOP, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { galleryPhotos, summitPhoto, type Photo } from "@/data/photos";
import { profile } from "@/data/profile";

// Three columns, dealt in order, so the page reads left to right before it starts to drift.
const columns: Photo[][] = [[], [], []];
galleryPhotos.forEach((item, index) => columns[index % 3].push(item));

export default function Gallery() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        // The summit height of Rinjani counts up as the section arrives.
        const height = root.current!.querySelector<HTMLElement>(".summit__value")!;
        const counter = { value: 0 };
        gsap.to(counter, {
          value: 3726,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: height, start: "top 85%", once: true },
          onUpdate: () => {
            height.textContent = Math.round(counter.value).toLocaleString("en-US");
          },
        });

        // Parallax: the summit print moves slower than the frame around it.
        gsap.fromTo(
          ".summit__plate img",
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".summit__plate", start: "top bottom", end: "bottom top", scrub: true } },
        );

        // Each print develops as it enters: it rises out of the dark and comes into focus.
        gsap.utils.toArray<HTMLElement>(".print", root.current!).forEach((print) => {
          gsap
            .timeline({ scrollTrigger: { trigger: print, start: "top 92%", once: true } })
            .fromTo(print.querySelector(".print__frame"), { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "expo.out" })
            .from(print.querySelector("img"), { scale: 1.3, duration: 1.6, ease: "expo.out" }, 0);
        });
      });

      // Parallax columns: three columns, three speeds.
      mm.add(DESKTOP, () => {
        const speeds = [-70, 110, -150];
        gsap.utils.toArray<HTMLElement>(".prints__col", root.current!).forEach((column, index) => {
          gsap.fromTo(
            column,
            { y: -speeds[index] * 0.5 },
            { y: speeds[index], ease: "none", scrollTrigger: { trigger: ".prints", start: "top bottom", end: "bottom top", scrub: 0.4 } },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="gallery" id="galeri" ref={root}>
      <div className="container summit">
        <div className="summit__copy">
          <Split text="Off the clock" className="section-head" />
          <p className="figure summit__figure">
            <span className="summit__value">3,726</span>
          </p>
          <p className="summit__label">metres above sea level, the summit of Gunung Rinjani</p>
          <p>Weekdays go to code and IT support. The days off go uphill.</p>
          <a className="link" href={profile.instagram} target="_blank" rel="noreferrer">
            Follow {profile.instagramHandle} on Instagram
          </a>
        </div>
        <div className="summit__figure-plate">
          <div className="summit__plate photo">
            <Image src={summitPhoto.src} alt={summitPhoto.alt} sizes="(min-width: 60rem) 44vw, 92vw" placeholder="blur" />
          </div>
        </div>
      </div>

      <div className="container prints">
        {columns.map((column, index) => (
          <div className="prints__col" key={index}>
            {column.map((item) => (
              <figure className="print" key={item.src.src}>
                <a
                  className="print__frame photo"
                  href={profile.instagram}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Instagram"
                  aria-label={`${item.alt}. Open Instagram`}
                >
                  <Image src={item.src} alt={item.alt} sizes="(min-width: 60rem) 30vw, 46vw" placeholder="blur" />
                </a>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
