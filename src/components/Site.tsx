"use client";

import { useCallback, useState } from "react";
import Cursor from "@/components/Cursor";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Gallery from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Strip from "@/components/sections/Strip";

export default function Site() {
  const [ready, setReady] = useState(false);
  const finishIntro = useCallback(() => setReady(true), []);

  return (
    <>
      <SmoothScroll locked={!ready} />
      <Loader onDone={finishIntro} />
      <Cursor />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Strip />
        <About />
        <Experience />
        <Projects />
        <Gallery />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
