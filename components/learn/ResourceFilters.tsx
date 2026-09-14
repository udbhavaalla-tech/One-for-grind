"use client";

import React from 'react';

interface ResourceFiltersProps {
  filters: {
    search: string;
    category: string;
    difficulty: string;
    pricing: string;
  };
  setFilters: React.Dispatch<React.SetStateAction<ResourceFiltersProps['filters']>>;
  categories: string[];
}

export default function ResourceFilters({ filters, setFilters, categories }: ResourceFiltersProps) {
  const updateFilter = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-surface border border-border rounded-xl">
      <div>
        <label className="text-xs font-mono text-muted uppercase mb-2 block">Search</label>
        <input
          type="text"
          value={filters.search}
          onChange={(e) => updateFilter('search', e.target.value)}
          placeholder="Search resources..."
          className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary transition-all"
        />
      </div>

      <div>
        <label className="text-xs font-mono text-muted uppercase mb-2 block">Category</label>
        <select
          value={filters.category}
          onChange={(e) => updateFilter('category', e.target.value)}
          className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary transition-all"
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-xs font-mono text-muted uppercase mb-2 block">Difficulty</label>
        <select
          value={filters.difficulty}
          onChange={(e) => updateFilter('difficulty', e.target.value)}
          className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary transition-all"
        >
          <option value="all">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      <div>
        <label className="text-xs font-mono text-muted uppercase mb-2 block">Pricing</label>
        <select
          value={filters.pricing}
          onChange={(e) => updateFilter('pricing', e.target.value)}
          className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary transition-all"
        >
          <option value="all">All Pricing</option>
          <option value="free">Free</option>
          <option value="paid">Paid</option>
        </select>
      </div>
    </div>
  );
}
