import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import DirectoryIntro from "@/components/DirectoryIntro";

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find(item => item.id === id);
  if (!project) notFound();

  return (
    <div className="page-shell">
      <Link href="/build" className="text-link back-link"><ArrowLeft size={16} /> Project workshop</Link>
      <DirectoryIntro label={project.category} title={project.title} description={project.description} />
      <div className="detail-layout">
        <div>
          <section className="detail-section">
            <h2>The problem</h2>
            <p className="detail-copy">{project.problemStatement}</p>
          </section>
          <section className="detail-section">
            <h2>Step by step</h2>
            {project.steps.map(step => (
              <div className="detail-step" key={step.step}>
                <span className="path-number">0{step.step}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </div>
            ))}
          </section>
          <section className="detail-section">
            <h2>Expected result</h2>
            <p className="detail-copy">{project.expectedResult}</p>
          </section>
          <section className="detail-section">
            <h2>Take it further</h2>
            <ul className="detail-list">{project.furtherImprovements.map(item => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>
        <aside className="detail-aside">
          <div className="meta-label">Project brief</div>
          <div className="brief-meta"><span>Level</span><strong>{project.difficulty}</strong></div>
          <div className="brief-meta"><span>Time</span><strong>{project.estimatedTime}</strong></div>
          <h3>Skills</h3>
          <div className="flex flex-wrap gap-2">{project.skillsRequired.map(skill => <span className="chip" key={skill}>{skill}</span>)}</div>
          <h3>Learning outcomes</h3>
          <ul className="detail-list">{project.learningOutcomes.map(item => <li key={item}>{item}</li>)}</ul>
          <h3>Requirements</h3>
          {[...(project.requirements.hardware || []), ...(project.requirements.software || [])].length
            ? <ul className="detail-list">{[...(project.requirements.hardware || []), ...(project.requirements.software || [])].map(item => <li key={item}>{item}</li>)}</ul>
            : <p className="detail-copy">No specific requirements listed.</p>}
          <h3>Resources</h3>
          <div className="resource-links">{project.resources.map(item => (
            <a className="text-link" key={item.url} href={item.url} target="_blank" rel="noreferrer">{item.title} <ArrowUpRight size={15} /></a>
          ))}</div>
        </aside>
      </div>
    </div>
  );
}

