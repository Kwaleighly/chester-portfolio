"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects } from "../data/portfolio";

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <Reveal>
          <h2 className="section-title center">MY WORK</h2>
          <p className="center-sub">Class, group and personal projects I&apos;ve designed and built.</p>
        </Reveal>
        <div className="grid">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <ProjectCard project={p} onOpen={() => setActive(p)} />
            </Reveal>
          ))}
        </div>
      </div>
      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
