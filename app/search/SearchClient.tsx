"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { resources } from "@/data/resources";
import { projects } from "@/data/projects";
import { tools } from "@/data/tools";
import { opportunities } from "@/data/opportunities";
import DirectoryIntro from "@/components/DirectoryIntro";

const entries = [
  ...resources.map(item => ({ id: item.id, title: item.title, description: item.description, type: "Resources", keywords: [item.category, item.subcategory, item.provider, item.difficulty, ...item.tags], href: item.url, external: true })),
  ...projects.map(item => ({ id: item.id, title: item.title, description: item.description, type: "Projects", keywords: [item.category, item.difficulty, ...item.skillsRequired], href: "/build/" + item.id, external: false })),
  ...tools.map(item => ({ id: item.id, title: item.name, description: item.description, type: "Tools", keywords: [item.category, item.bestFor, item.pricing], href: item.url, external: true })),
  ...opportunities.map(item => ({ id: item.id, title: item.title, description: item.organization, type: "Opportunities", keywords: [item.category, item.organization, item.eligibility], href: item.url, external: true })),
];

export default function SearchClient({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState("All");
  const router = useRouter();
  const term = query.trim().toLowerCase();
  const words = term.split(/\s+/).filter(Boolean);
  const matches = term ? entries.filter(item => {
    const text = [item.title, item.description, item.type, ...item.keywords].join(" ").toLowerCase();
    return (type === "All" || item.type === type) && words.every(word => text.includes(word));
  }) : [];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.replace(query.trim() ? "/search?q=" + encodeURIComponent(query.trim()) : "/search", { scroll: false });
  }

  return (
    <div className="page-shell">
      <DirectoryIntro label="Search" title="Search the field guide" description="Find resources, projects, tools and opportunities across the hub." />
      <form className="search-form" onSubmit={submit}>
        <label className="filter-field">
          <span>Search the hub</span>
          <input className="field-input" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try Python, design or internship" />
        </label>
        <button className="button-primary" type="submit"><Search size={17} /> Search</button>
      </form>
      {term && <div className="search-types" role="group" aria-label="Result type">
        {["All", "Resources", "Projects", "Tools", "Opportunities"].map(value =>
          <button key={value} type="button" className="button-quiet" aria-pressed={type === value} onClick={() => setType(value)}>{value}</button>)}
      </div>}
      {!term ? <div className="empty-state">Enter a topic, title or tool name to get started.</div> :
        !matches.length ? <div className="empty-state">No results for &quot;{query}&quot;. Try another term or select All.</div> :
        <div className="search-results">
          <p className="result-count" aria-live="polite">{matches.length} results</p>
          {["Resources", "Projects", "Tools", "Opportunities"].map(type => {
            const group = matches.filter(item => item.type === type);
            return group.length ? (
              <section className="detail-section" key={type}>
                <h2>{type}</h2>
                <div className="editorial-list">{group.map(item => item.external
                  ? <a className="list-row" key={item.id} href={item.href} target="_blank" rel="noreferrer"><div><h3>{item.title}</h3><p>{item.description}</p></div><ArrowUpRight className="row-arrow" size={18} /></a>
                  : <Link className="list-row" key={item.id} href={item.href}><div><h3>{item.title}</h3><p>{item.description}</p></div><ArrowRight className="row-arrow" size={18} /></Link>
                )}</div>
              </section>
            ) : null;
          })}
        </div>}
    </div>
  );
}

