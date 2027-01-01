"use client";

import { useState } from "react";
import { tools } from "@/data/tools";
import DirectoryIntro from "@/components/DirectoryIntro";
import DirectoryCard from "@/components/DirectoryCard";
import { SearchField, FilterSelect, ResetFilters } from "@/components/DirectoryFilters";

export default function ToolsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const categories = [...new Set(tools.map(tool => tool.category))].sort();
  const query = search.trim().toLowerCase();
  const filtered = tools.filter(tool =>
    (category === "all" || category === tool.category) &&
    (!query || [tool.name, tool.description, tool.bestFor, tool.category, tool.pricing].join(" ").toLowerCase().includes(query))
  );
  return (
    <div className="page-shell">
      <DirectoryIntro label="Tools" title="The toolkit" description="A practical collection of software and services for studying, creating and organizing your work." />
      <div className="directory-filter">
        <SearchField value={search} onChange={setSearch} placeholder="Search tools" />
        <FilterSelect label="Category" value={category} onChange={setCategory} options={[{ value: "all", label: "All categories" }, ...categories.map(value => ({ value, label: value }))]} />
      </div>
      <p className="result-count" aria-live="polite">{filtered.length} tools</p>
      <ResetFilters active={!!search || category !== "all"} onReset={() => { setSearch(""); setCategory("all"); }} />
      {filtered.length ? <div className="directory-layout">{filtered.map(tool => (
        <DirectoryCard key={tool.id} label={tool.category} title={tool.name} description={tool.description} meta={tool.pricing} href={tool.url} action="Visit tool" external />
      ))}</div> : <div className="empty-state">No tools match your filters.</div>}
    </div>
  );
}

