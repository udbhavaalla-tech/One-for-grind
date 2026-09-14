"use client";

import { projects } from '@/data/projects';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';

const STATUS_STAGES = ['IDEA', 'DEVELOPMENT', 'TESTING', 'COMPLETED'];

export default function ProjectShowcase() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto bg-surface/30 rounded-3xl border border-border relative overflow-hidden">
      {/* HUD Background Decoration */}
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <div className="text-right font-mono text-[10px] uppercase leading-tight">
          SEC_DATABASE_ACCESS<br/>
          STATUS: ENCRYPTED<br/>
          USER: STUDENT_AUTH_01
        </div>
      </div>

      <Reveal>
        <div className="flex justify-between items-end mb-12 relative z-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Build Something</h2>
            <p className="text-muted mt-2">Practical project ideas to sharpen your skills.</p>
          </div>
          <Link href="/build" className="text-primary text-sm font-medium hover:underline">
            More Projects &rarr;
          </Link>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {projects.slice(0, 3).map((proj, idx) => {
          // Simulate a status for the demo
          const currentStageIdx = (idx + 1) % 4;

          return (
            <Reveal key={proj.id} delay={idx * 0.1}>
              <div className="grind-card p-6 flex flex-col relative group">
                <div className="absolute top-4 right-4 flex flex-col items-end gap-1">
                  <span className="hud-label">PROJ_{proj.id.split('-')[1]}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/20 uppercase">
                    {proj.difficulty}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-3 pr-12 group-hover:text-primary transition-colors">
                  {proj.title}
                </h3>
                <p className="text-sm text-muted mb-6 line-clamp-2">
                  {proj.description}
                </p>

                {/* Status Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between mb-2">
                    <span className="hud-label">Life Cycle</span>
                    <span className="text-[10px] font-mono text-secondary">
                      {STATUS_STAGES[currentStageIdx]}
                    </span>
                  </div>
                  <div className="flex gap-1 h-1.5 w-full">
                    {STATUS_STAGES.map((stage, sIdx) => (
                      <div
                        key={stage}
                        className={`flex-grow rounded-full transition-colors duration-500 ${
                          sIdx <= currentStageIdx ? 'bg-secondary' : 'bg-border'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {proj.skillsRequired.map(skill => (
                    <span key={skill} className="text-[10px] font-mono px-2 py-0.5 rounded bg-background border border-border text-muted">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs text-muted font-mono">⏳ {proj.estimatedTime}</span>
                  <Link
                    href={`/build/${proj.id}`}
                    className="text-secondary text-xs font-bold hover:underline"
                  >
                    View Project &rarr;
                  </Link>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
