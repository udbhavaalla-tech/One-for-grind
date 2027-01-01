"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import DirectoryIntro from "@/components/DirectoryIntro";
import DirectoryCard from "@/components/DirectoryCard";
import { FilterSelect, SearchField, ResetFilters } from "@/components/DirectoryFilters";

export default function BuildPage() {
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");
  const [search, setSearch] = useState("");
  const categories = [...new Set(projects.map(project => project.category))];
  const query = search.trim().toLowerCase();
  const filtered = projects.filter(project =>
    (category === "all" || project.category === category) &&
    (level === "all" || project.difficulty === level) &&
    (!query || [project.title, project.description, project.category, ...project.skillsRequired].join(" ").toLowerCase().includes(query))
  );
  const reset = () => { setSearch(""); setCategory("all"); setLevel("all"); };
  return (
    <div className="page-shell">
      <DirectoryIntro label="Build" title="Project workshop" description="Turn what you know into something tangible with guided projects, from first prototypes to more ambitious builds." />
      <div className="directory-filter">
        <SearchField value={search} onChange={setSearch} placeholder="Search projects or skills" />
        <FilterSelect label="Difficulty" value={level} onChange={setLevel} options={[{ value: "all", label: "All levels" }, ...["Beginner", "Intermediate", "Advanced"].map(value => ({ value, label: value }))]} />
        <FilterSelect label="Project category" value={category} onChange={setCategory} options={[{ value: "all", label: "All categories" }, ...categories.map(value => ({ value, label: value }))]} />
      </div>
      <p className="result-count" aria-live="polite">{filtered.length} projects</p>
      <ResetFilters active={!!search || category !== "all" || level !== "all"} onReset={reset} />
      {!filtered.length && <div className="empty-state">No projects match your filters. Clear the filters to browse all projects.</div>}
      <div className="directory-layout">{filtered.map(project => (
        <DirectoryCard key={project.id} label={project.category + " · " + project.difficulty} title={project.title}
          description={project.description} meta={project.estimatedTime} href={"/build/" + project.id} action="View project guide" />
      ))}</div>
    </div>
  );
}

