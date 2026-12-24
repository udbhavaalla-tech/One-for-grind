"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import DirectoryIntro from "@/components/DirectoryIntro";
import DirectoryCard from "@/components/DirectoryCard";
import { FilterSelect } from "@/components/DirectoryFilters";

export default function BuildPage() {
  const [category, setCategory] = useState("all");
  const categories = [...new Set(projects.map(project => project.category))];
  const filtered = projects.filter(project => category === "all" || project.category === category);
  return (
    <div className="page-shell">
      <DirectoryIntro label="Build" title="Project workshop" description="Turn what you know into something tangible with guided projects, from first prototypes to more ambitious builds." />
      <div className="directory-filter">
        <FilterSelect label="Project category" value={category} onChange={setCategory} options={[{ value: "all", label: "All categories" }, ...categories.map(value => ({ value, label: value }))]} />
      </div>
      <p className="result-count" aria-live="polite">{filtered.length} projects</p>
      <div className="directory-layout">{filtered.map(project => (
        <DirectoryCard key={project.id} label={project.category + " · " + project.difficulty} title={project.title}
          description={project.description} meta={project.estimatedTime} href={"/build/" + project.id} action="View project guide" />
      ))}</div>
    </div>
  );
}

