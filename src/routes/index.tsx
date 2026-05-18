import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Petals } from "@/components/portfolio/Petals";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Bio } from "@/components/portfolio/Bio";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Accreditations } from "@/components/portfolio/Accreditations";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "HARSHED V — Software Developer Portfolio" },
      { name: "description", content: "Full-stack developer crafting cinematic digital experiences and robust algorithmic architectures." },
      { property: "og:title", content: "HARSHED V — Software Developer" },
      { property: "og:description", content: "Cinematic digital experiences. Java/DSA, React, Python." },
    ],
  }),
});

function Index() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("dark");
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-background text-foreground">
      <div className="noise-overlay" />
      <Petals />
      <Navbar scrolled={scrolled} />
      
      <main className="relative z-10">
        <Hero />
        <Bio />
        <Skills />
        <Projects />
        <Accreditations />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
