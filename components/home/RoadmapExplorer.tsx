"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { roadmap } from "@/data/roadmap";
import { projects } from "@/data/projects";

export default function RoadmapExplorer() {
  const [active, setActive] = useState(roadmap[0].id);
  const stage = roadmap.find(item => item.id === active) || roadmap[0];
  const project = projects.find(item => item.id === stage.recommendedProject.id);

  return (
    <section className="home-section" aria-labelledby="roadmap-heading">
      <div className="section-heading">
        <div><div className="eyebrow">06 / The roadmap</div><h2 id="roadmap-heading">Your learning trajectory</h2></div>
        <p className="section-note">Select a stage to explore skills and resources for that part of the journey.</p>
      </div>
      <div className="roadmap-explorer">
        <div className="roadmap-stages" role="group" aria-label="Learning stages">
          {roadmap.map((item, index) => (
            <button type="button" key={item.id} aria-pressed={active === item.id} aria-controls="roadmap-panel" onClick={() => setActive(item.id)}>
              <span className="stage-index">0{index + 1}</span><span>{item.title}</span><ArrowRight size={16} />
            </button>
          ))}
        </div>
        <div id="roadmap-panel" className="roadmap-panel" aria-live="polite">
          <div className="motion-progress" aria-hidden="true"><span style={{ transform: "scaleX(" + ((roadmap.indexOf(stage) + 1) / roadmap.length) + ")" }} /></div>
          <div key={stage.id} className="stage-content">
            <div className="meta-label">{stage.status} / Stage 0{roadmap.indexOf(stage) + 1}</div>
            <h3>{stage.title}</h3>
            <p>{stage.description}</p>
            <div className="roadmap-skills">{stage.skills.map(skill => <span className="chip" key={skill}>{skill}</span>)}</div>
            <div className="roadmap-resources">
              <div className="meta-label">Suggested resources</div>
              {stage.resources.map(resource => (
                <a className="text-link" key={resource.url} href={resource.url} target="_blank" rel="noreferrer">{resource.title} <ArrowUpRight size={15} /></a>
              ))}
            </div>
            {project
              ? <Link className="text-link" href={"/build/" + project.id}>Project: {project.title} <ArrowRight size={16} /></Link>
              : <div className="roadmap-idea"><p>Suggested idea: {stage.recommendedProject.title}</p><Link className="text-link" href="/build">Browse project guides <ArrowRight size={16} /></Link></div>}
          </div>
        </div>
      </div>
    </section>
  );
}

