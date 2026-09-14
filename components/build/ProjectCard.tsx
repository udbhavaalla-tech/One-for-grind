import { Project } from '@/types';
import Link from 'next/link';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="grind-card p-6 flex flex-col h-full transition-all hover:border-primary/50">
      <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/20 uppercase">
          {project.difficulty}
        </span>
        <span className="text-xs text-muted font-mono">⏳ {project.estimatedTime}</span>
      </div>

      <h3 className="text-xl font-bold mb-3">{project.title}</h3>
      <p className="text-sm text-muted line-clamp-3 mb-6 flex-grow">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.skillsRequired.map(skill => (
          <span key={skill} className="text-[10px] font-mono px-2 py-0.5 rounded bg-background border border-border text-muted">
            {skill}
          </span>
        ))}
      </div>

      <Link
        href={`/build/${project.id}`}
        className="text-secondary text-sm font-bold hover:underline text-center w-full py-2 rounded bg-secondary/5 border border-secondary/20 transition-colors hover:bg-secondary/10"
      >
        View Project &rarr;
      </Link>
    </div>
  );
}
