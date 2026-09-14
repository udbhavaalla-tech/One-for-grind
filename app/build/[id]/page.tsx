import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projects.find(p => p.id === params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <Link href="/build" className="text-primary text-sm font-mono mb-8 inline-block hover:underline">
        &larr; Back to Projects
      </Link>

      <div className="mb-12">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/20 uppercase">
            {project.difficulty}
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface border border-border text-muted uppercase">
            {project.category}
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface border border-border text-muted uppercase">
            ⏳ {project.estimatedTime}
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-6">{project.title}</h1>
        <p className="text-lg text-muted leading-relaxed mb-8">
          {project.description}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="grind-card p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-primary">Problem Statement</h3>
          <p className="text-sm text-muted leading-relaxed">{project.problemStatement}</p>
        </div>
        <div className="grind-card p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-primary">Learning Outcomes</h3>
          <ul className="text-sm text-muted space-y-2">
            {project.learningOutcomes.map((outcome, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-secondary">✓</span> {outcome}
              </li>
            ))}
          </ul>
        </div>
        <div className="grind-card p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-primary">Required Skills</h3>
          <div className="flex flex-wrap gap-2">
            {project.skillsRequired.map(skill => (
              <span key={skill} className="text-[10px] font-mono px-2 py-0.5 rounded bg-background border border-border text-muted">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="grind-card p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-primary">Hardware Requirements</h3>
          {project.requirements.hardware ? (
            <ul className="text-sm text-muted space-y-2">
              {project.requirements.hardware.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-secondary">•</span> {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">None required.</p>
          )}
        </div>
        <div className="grind-card p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-primary">Software Requirements</h3>
          {project.requirements.software ? (
            <ul className="text-sm text-muted space-y-2">
              {project.requirements.software.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-secondary">•</span> {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">None required.</p>
          )}
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Step-by-Step Implementation</h2>
        <div className="space-y-6">
          {project.steps.map((step) => (
            <div key={step.step} className="flex gap-6 p-6 rounded-xl bg-surface border border-border">
              <div className="text-2xl font-bold text-primary opacity-50">{step.step}</div>
              <div>
                <h4 className="font-bold mb-2">{step.title}</h4>
                <p className="text-sm text-muted">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="grind-card p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-primary">Resources</h3>
          <ul className="space-y-3">
            {project.resources.map((res, i) => (
              <li key={i}>
                <Link href={res.url} target="_blank" className="text-sm text-primary hover:underline flex items-center gap-2">
                  <span>🔗</span> {res.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="grind-card p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-primary">Expected Result</h3>
          <p className="text-sm text-muted leading-relaxed">{project.expectedResult}</p>
        </div>
      </div>

      <div className="grind-card p-6 border-secondary/30 bg-secondary/5">
        <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-secondary">Further Improvements</h3>
        <ul className="text-sm text-muted space-y-2">
          {project.furtherImprovements.map((imp, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-secondary">→</span> {imp}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
