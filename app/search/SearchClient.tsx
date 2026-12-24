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
  ...resources.map(item => ({ id: item.id, title: item.title, description: item.description, type: "Resources", href: item.url, external: true })),
  ...projects.map(item => ({ id: item.id, title: item.title, description: item.description, type: "Projects", href: "/build/" + item.id, external: false })),
  ...tools.map(item => ({ id: item.id, title: item.name, description: item.description, type: "Tools", href: item.url, external: true })),
  ...opportunities.map(item => ({ id: item.id, title: item.title, description: item.organization, type: "Opportunities", href: item.url, external: true })),
];

export default function SearchClient({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();
  const term = query.trim().toLowerCase();
  const matches = term ? entries.filter(item => (item.title + " " + item.description + " " + item.type).toLowerCase().includes(term)) : [];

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
      {!term ? <div className="empty-state">Enter a topic, title or tool name to get started.</div> :
        !matches.length ? <div className="empty-state">No results for &quot;{query}&quot;. Try another term.</div> :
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

