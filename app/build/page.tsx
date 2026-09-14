"use client";

import React, { useState, useMemo } from 'react';
import { projects } from '@/data/projects';
import ProjectCard from '@/components/build/ProjectCard';

export default function BuildPage() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return projects;
    return projects.filter(p => p.category === filter);
  }, [filter]);

  const categories = ['all', ...new Set(projects.map(p => p.category))];

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Build</h1>
        <p className="text-muted">Turn your knowledge into real-world projects.</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all border ${
              filter === cat
                ? 'bg-secondary text-secondary-foreground border-secondary'
                : 'bg-surface text-muted border-border hover:border-primary'
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map(proj => (
          <ProjectCard key={proj.id} project={proj} />
        ))}
      </div>
    </div>
  );
}
