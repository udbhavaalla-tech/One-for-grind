import ScrollReveal from "@/components/ScrollReveal";
import RoadmapExplorer from "@/components/home/RoadmapExplorer";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Hammer, BriefcaseBusiness, TrendingUp, NotebookPen, FileText, Wrench } from "lucide-react";
import { resources } from "@/data/resources";
import { projects } from "@/data/projects";
import { opportunities } from "@/data/opportunities";
import { tools } from "@/data/tools";

const paths = [
  { title: "Learn", description: "Find courses, books and guides for your next skill.", href: "/learn", icon: BookOpen },
  { title: "Build", description: "Put ideas into practice with guided projects.", href: "/build", icon: Hammer },
  { title: "Earn", description: "Explore ways to create value with your skills.", href: "/earn", icon: BriefcaseBusiness },
  { title: "Invest", description: "Build a foundation in personal finance.", href: "/invest", icon: TrendingUp },
];

function ReadingPlate() {
  return (
    <svg viewBox="0 0 480 174" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="book-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#739287" strokeWidth=".7" opacity=".35" />
        </pattern>
      </defs>
      <rect width="480" height="174" fill="#dce5d7" />
      <rect width="480" height="174" fill="url(#book-grid)" />
      <g fill="none" stroke="#56776c" strokeWidth="1" opacity=".45">
        <circle cx="240" cy="88" r="74" /><circle cx="240" cy="88" r="82" />
        <path d="M18 148h90m-90 5h56m305-123h79m-47 5h47" />
      </g>
      <g transform="translate(130 35)" stroke="#345e57" strokeLinejoin="round">
        <path d="M2 76 18 24q49-10 91 10 40-21 91-12l18 53q-54-10-108 15Q63 70 2 76Z" fill="#83a28e" strokeWidth="2" />
        <path d="m9 69 15-51q45-8 85 13 38-23 84-16l17 53q-47-8-101 17Q64 65 9 69Z" fill="#f3f0dd" strokeWidth="2" />
        <path d="M109 31v54M24 18q42-8 85 13 39-22 84-16" fill="none" strokeWidth="1.5" />
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} fill="none" strokeWidth="1" opacity=".7">
            <path d={"M" + (27 - i * 1.5) + " " + (26 + i * 6) + "q39 -5 74 12"} />
            <path d={"M117 " + (37 + i * 6) + "q37 -18 73 -15"} />
          </g>
        ))}
      </g>
      <g fill="#456b60" fontFamily="monospace" fontSize="8" letterSpacing="1.2">
        <text x="18" y="23">FIELD LIBRARY</text><text x="416" y="157">PL. 02</text>
      </g>
    </svg>
  );
}

export default function HomeSections() {
  const featured = ["res-1", "res-6", "res-3"].flatMap(id => {
    const resource = resources.find(item => item.id === id);
    return resource ? [resource] : [];
  });
  const lead = featured[0];

  return (
    <>
      <ScrollReveal>
        <section className="home-section" aria-labelledby="paths-heading">
          <div className="section-heading">
            <div><div className="eyebrow">01 / The pathways</div><h2 id="paths-heading">Choose your direction</h2></div>
            <p className="section-note">Four ways to make progress, wherever you&apos;re starting.</p>
          </div>
          <div className="path-grid">
            {paths.map(({ title, description, href, icon: Icon }, index) => (
              <Link className="path-card" href={href} key={href}>
                <div className="path-top"><span className="path-icon"><Icon size={21} strokeWidth={1.7} /></span><span className="path-number">0{index + 1}</span></div>
                <div className="path-title">{title}<ArrowUpRight size={19} strokeWidth={1.7} /></div>
                <p className="path-desc">{description}</p>
              </Link>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="home-section" aria-labelledby="library-heading">
          <div className="section-heading">
            <div><div className="eyebrow">02 / Curated resources</div><h2 id="library-heading">The reading room</h2></div>
            <Link href="/learn" className="text-link">Browse all resources <ArrowRight size={16} /></Link>
          </div>
          {lead && <div className="reading-grid">
            <article className="feature-resource">
              <div className="resource-art"><ReadingPlate /></div>
              <div className="feature-body">
                <div className="meta-label">Featured / {lead.format} · {lead.difficulty}</div>
                <h3>{lead.title}</h3><p>{lead.description}</p>
                <a className="text-link" href={lead.url} target="_blank" rel="noreferrer">Open resource <ArrowUpRight size={16} /></a>
              </div>
            </article>
            <div className="editorial-list">
              {featured.slice(1).map((resource, index) => (
                <a className="list-row" href={resource.url} target="_blank" rel="noreferrer" key={resource.id}>
                  <span className="item-number">0{index + 2}</span>
                  <div><div className="meta-label">{resource.format} · {resource.difficulty}</div><h3>{resource.title}</h3><p>{resource.description}</p></div>
                  <ArrowUpRight className="row-arrow" size={19} />
                </a>
              ))}
              <div className="library-note"><BookOpen size={20} strokeWidth={1.6} /><p>Explore learning materials by topic, format and level in the full library.</p></div>
            </div>
          </div>}
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="home-section split-sections" aria-label="Projects and opportunities">
          <div>
            <div className="section-heading"><div><div className="eyebrow">03 / Practice</div><h2>Project workshop</h2></div></div>
            <div className="editorial-list">
              {projects.slice(0, 3).map((project, index) => (
                <Link className="list-row" href={"/build/" + project.id} key={project.id}>
                  <span className="item-number">0{index + 1}</span>
                  <div><div className="meta-label">{project.difficulty} · {project.estimatedTime}</div><h3>{project.title}</h3></div>
                  <ArrowUpRight className="row-arrow" size={19} />
                </Link>
              ))}
            </div>
            <Link href="/build" className="text-link section-end-link">All projects <ArrowRight size={16} /></Link>
          </div>
          <div>
            <div className="section-heading"><div><div className="eyebrow">04 / Next steps</div><h2>Opportunities</h2></div></div>
            <div className="editorial-list">
              {opportunities.filter(item => item.featured).slice(0, 3).map((item, index) => (
                <a className="list-row" href={item.url} target="_blank" rel="noreferrer" key={item.id}>
                  <span className="item-number">0{index + 1}</span>
                  <div><div className="meta-label">{item.category} · {item.organization}</div><h3>{item.title}</h3></div>
                  <ArrowUpRight className="row-arrow" size={19} />
                </a>
              ))}
            </div>
            <Link href="/opportunities" className="text-link section-end-link">Explore opportunities <ArrowRight size={16} /></Link>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="home-section" aria-labelledby="tools-heading">
          <div className="section-heading">
            <div><div className="eyebrow">05 / The toolkit</div><h2 id="tools-heading">Useful tools</h2></div>
            <Link href="/tools" className="text-link">View toolkit <ArrowRight size={16} /></Link>
          </div>
          <div className="tool-strip">
            {tools.slice(0, 3).map((tool, index) => {
              const Icon = [NotebookPen, FileText, Wrench][index];
              return (
                <a href={tool.url} target="_blank" rel="noreferrer" className="tool-item" key={tool.id}>
                  <span className="path-icon"><Icon size={21} strokeWidth={1.7} /></span>
                  <div><div className="meta-label">{tool.category}</div><h3>{tool.name}</h3><p>{tool.bestFor}</p></div>
                  <ArrowUpRight className="row-arrow" size={18} />
                </a>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal><RoadmapExplorer /></ScrollReveal>
      <ScrollReveal>
        <section className="brand-story" aria-label="About One for Grind">
          <Image src="/one-for-grind-emblem.png" width={112} height={112} alt="One for Grind channel emblem" className="channel-emblem" />
          <div><div className="eyebrow">The One for Grind ethos</div><h2>Focus. Discipline. Growth.</h2>
            <p>Study together. Grow together. Achieve together.</p></div>
          <Link href="/about" className="text-link">About us <ArrowRight size={16} /></Link>
        </section>
      </ScrollReveal>
    </>
  );
}


