"use client";

import { useEffect, useRef, useState } from "react";
import Magnetic from "@/components/Magnetic";
import Split from "@/components/Split";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/scroll";
import { contactLinks, profile } from "@/data/profile";

const external = (href: string) => href.startsWith("http");

function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="num">{time ? `${time} WIB` : "WIB"}</span>;
}

export default function Contact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".contact__row", {
          y: 40,
          autoAlpha: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ".contact__list", start: "top 85%", once: true },
        });
        // Parallax on type: the closing wordmark slides in from under the fold as the page ends.
        gsap.fromTo(
          ".footer__mark",
          { yPercent: 45 },
          { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section className="contact" id="kontak" ref={root}>
      <div className="container">
        <Split text="Let’s keep it simple." className="section-head contact__head" />

        <div className="contact__intro">
          <p className="lead">If you want to talk about a project or just say hi, feel free to reach out.</p>
          <div className="contact__actions">
            <Magnetic>
              <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                Send email
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn" href={profile.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </Magnetic>
          </div>
        </div>

        <ul className="contact__list">
          {contactLinks.map((link) => (
            <li className="contact__row" key={link.label}>
              <a
                href={link.href}
                target={external(link.href) ? "_blank" : undefined}
                rel={external(link.href) ? "noreferrer" : undefined}
              >
                <span className="contact__label">{link.label}</span>
                <span className="contact__value">{link.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <p>© 2026 {profile.name}. Personal portfolio.</p>
          <p>
            {profile.location}, <LocalTime />
          </p>
          <button className="link footer__top" type="button" onClick={() => scrollToTarget(0)}>
            Back to top
          </button>
        </div>
        <p className="footer__mark" aria-hidden="true">
          {profile.brandName}
        </p>
      </footer>
    </section>
  );
}
