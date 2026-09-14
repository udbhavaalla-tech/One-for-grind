import { projects } from '@/data/projects';
import Link from 'next/link';

export default function ProjectShowcase() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto bg-surface/30 rounded-3xl border border-border">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Build Something</h2>
          <p className="text-muted mt-2">Practical project ideas to sharpen your skills.</p>
        </div>
        <Link href="/build" className="text-primary text-sm font-medium hover:underline">
          More Projects &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.slice(0, 3).map((proj) => (
          <div key={proj.id} className="grind-card p-6 flex flex-col relative group">
            <div className="absolute top-4 right-4">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/20 uppercase">
                {proj.difficulty}
              </span>
            </div>

            <h3 className="text-xl font-bold mb-3 pr-12">{proj.title}</h3>
            <p className="text-sm text-muted mb-6 line-clamp-2">
              {proj.description}
            </p>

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
        ))}
      </div>
    </section>
  );
}
