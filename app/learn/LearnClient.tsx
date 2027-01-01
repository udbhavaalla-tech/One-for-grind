"use client";

import { useState } from "react";
import { resources } from "@/data/resources";
import DirectoryIntro from "@/components/DirectoryIntro";
import DirectoryCard from "@/components/DirectoryCard";
import { SearchField, FilterSelect, ResetFilters } from "@/components/DirectoryFilters";

export default function LearnClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");
  const [pricing, setPricing] = useState("all");
  const categories = [...new Set(resources.map(resource => resource.category))].sort();
  const query = search.trim().toLowerCase();
  const filtered = resources.filter(resource =>
    (!query || [resource.title, resource.description, resource.provider, ...resource.tags].join(" ").toLowerCase().includes(query)) &&
    (category === "all" || resource.category === category) &&
    (level === "all" || resource.difficulty === level) &&
    (pricing === "all" || (pricing === "paid" ? !!resource.price : !resource.price))
  );
  return (
    <div className="page-shell">
      <DirectoryIntro label="Learn" title="Resource library" description="Courses, books and guides selected to help you build practical skills." />
      <div className="directory-filter">
        <SearchField value={search} onChange={setSearch} placeholder="Search resources" />
        <FilterSelect label="Topic" value={category} onChange={setCategory} options={[{ value: "all", label: "All topics" }, ...categories.map(value => ({ value, label: value }))]} />
        <FilterSelect label="Level" value={level} onChange={setLevel} options={[{ value: "all", label: "All levels" }, ...["Beginner", "Intermediate", "Advanced"].map(value => ({ value, label: value }))]} />
        <FilterSelect label="Pricing" value={pricing} onChange={setPricing} options={[{ value: "all", label: "All pricing" }, { value: "free", label: "Free / no listed price" }, { value: "paid", label: "Paid" }]} />
      </div>
      <p className="result-count" aria-live="polite">{filtered.length} resources</p>
      <ResetFilters active={!!search || category !== "all" || level !== "all" || pricing !== "all"} onReset={() => { setSearch(""); setCategory("all"); setLevel("all"); setPricing("all"); }} />
      {filtered.length ? <div className="directory-layout">{filtered.map(resource => (
        <DirectoryCard key={resource.id} label={resource.category + " · " + resource.format} title={resource.title}
          description={resource.description} meta={resource.difficulty}
          href={resource.affiliateUrl && !resource.affiliateUrl.includes("example-affiliate-link") ? resource.affiliateUrl : resource.url}
          action={"Explore at " + resource.provider} external />
      ))}</div> : <div className="empty-state">No resources match your filters.</div>}
    </div>
  );
}

