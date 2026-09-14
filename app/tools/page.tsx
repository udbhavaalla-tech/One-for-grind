"use client";

import React, { useState, useMemo } from 'react';
import { tools } from '@/data/tools';

export default function ToolsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const filteredTools = useMemo(() => {
    return tools.filter(tool => {
      const matchesSearch = tool.name.toLowerCase().includes(search.toLowerCase()) ||
                            tool.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'all' || tool.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const categories = ['all', ...new Set(tools.map(t => t.category))];

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Useful Tools</h1>
        <p className="text-muted">A curated collection of software and services for students.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-12">
        <div className="flex-grow">
          <input
            type="text"
            placeholder="Search tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-surface border border-border rounded-md px-4 py-2 text-sm focus:outline-none focus:border-primary transition-all"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all border ${
                category === cat
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-surface text-muted border-border hover:border-primary'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredTools.map(tool => (
          <div key={tool.id} className="grind-card p-6 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-background border border-border text-muted uppercase">
                {tool.category}
              </span>
              <span className="text-[10px] font-mono text-muted">{tool.pricing}</span>
            </div>
            <h3 className="text-lg font-bold mb-2">{tool.name}</h3>
            <p className="text-sm text-muted line-clamp-3 mb-6 flex-grow">{tool.description}</p>
            <a
              href={tool.url}
              target="_blank"
              className="text-primary text-sm font-bold hover:underline text-center block py-2 rounded bg-primary/5 border border-primary/20 transition-colors hover:bg-primary/10"
            >
              Try Tool &rarr;
            </a>
          </div>
        ))}
      </div>

      {filteredTools.length === 0 && (
        <div className="text-center py-20 bg-surface border border-border rounded-xl">
          <p className="text-muted">No tools found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
