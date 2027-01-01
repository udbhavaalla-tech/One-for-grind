"use client";

import { useState } from "react";
import { opportunities } from "@/data/opportunities";
import DirectoryIntro from "@/components/DirectoryIntro";
import DirectoryCard from "@/components/DirectoryCard";
import { SearchField, FilterSelect, ResetFilters } from "@/components/DirectoryFilters";

export default function OpportunitiesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const categories = [...new Set(opportunities.map(item => item.category))].sort();
  const query = search.trim().toLowerCase();
  const filtered = opportunities.filter(item =>
    (category === "all" || category === item.category) &&
    (!query || [item.title, item.organization, item.category, item.eligibility].join(" ").toLowerCase().includes(query))
  );
  return (
    <div className="page-shell">
      <DirectoryIntro label="Opportunities" title="Opportunities" description="Explore internships, fellowships, competitions and programs. Check each provider for current dates and eligibility." />
      <div className="directory-filter">
        <SearchField value={search} onChange={setSearch} placeholder="Search titles, eligibility or organizations" />
        <FilterSelect label="Category" value={category} onChange={setCategory} options={[{ value: "all", label: "All categories" }, ...categories.map(value => ({ value, label: value }))]} />
      </div>
      <p className="result-count" aria-live="polite">{filtered.length} listings · Dates may vary</p>
      <ResetFilters active={!!search || category !== "all"} onReset={() => { setSearch(""); setCategory("all"); }} />
      {filtered.length ? <div className="directory-layout">{filtered.map(item => (
        <DirectoryCard key={item.id} label={item.category + " · " + item.organization} title={item.title}
          description={item.eligibility} meta={item.deadline} href={item.url} action="Visit provider" external />
      ))}</div> : <div className="empty-state">No opportunities match your filters.</div>}
    </div>
  );
}

