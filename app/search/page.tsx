"use client";

import React, { useState, useMemo } from 'react';
import { resources } from '@/data/resources';
import { projects } from '@/data/projects';
import { tools } from '@/data/tools';
import { opportunities } from '@/data/opportunities';
import Link from 'next/link';

export default function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const [query, setQuery] = useState(searchParams.q || '');

  const results = useMemo(() => {
    if (!query) return [];

    const q = query.toLowerCase();

    const resResults = resources
      .filter(r => r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q))
      .map(r => ({ id: r.id, title: r.title, description: r.description, type: 'resource' }));

    const projResults = projects
      .filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
      .map(p => ({ id: p.id, title: p.title, description: p.description, type: 'project' }));

    const toolResults = tools
      .filter(t => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q))
      .map(t => ({ id: t.id, title: t.name, description: t.description, type: 'tool' }));

    const oppResults = opportunities
      .filter(o => o.title.toLowerCase().includes(q) || o.organization.toLowerCase().includes(q))
      .map(o => ({ id: o.id, title: o.title, description: o.organization, type: 'opportunity' }));

    return {
      resources: resResults,
      projects: projResults,
      tools: toolResults,
      opportunities: oppResults,
    };
  }, [query]);

  return (
    <div className="py-12 px-4 max-w-5xl mx-auto">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-6">Global Search</h1>
        <div className="relative max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="Search for skills, tools, projects..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-surface border border-border rounded-full px-6 py-4 text-lg focus:outline-none focus:border-primary transition-all shadow-2xl"
          />
          <span className="absolute right-6 top-4 text-muted text-sm font-mono">ESC to clear</span>
        </div>
      </div>

      {query ? (
        <div className="space-y-12">
          {Object.entries(results).map(([type, items]) => (
            items.length > 0 && (
              <div key={type}>
                <h2 className="text-xl font-bold mb-6 uppercase tracking-widest text-muted border-b border-border pb-2">
                  {type}s
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {items.map((item) => (
                    <Link
                      key={item.id}
                      href={
                        type === 'resource' ? '/resources' :
                        type === 'project' ? `/build/${item.id}` :
                        type === 'tool' ? '/tools' : '/opportunities'
                      }
                      className="grind-card p-4 flex justify-between items-center hover:border-primary/50 transition-all"
                    >
                      <div>
                        <h3 className="font-bold">{item.title}</h3>
                        <p className="text-xs text-muted line-clamp-1">{item.description}</p>
                      </div>
                      <span className="text-primary text-xs font-bold">&rarr;</span>
                    </Link>
                  ))}
                </div>
              </div>
            )
          ))}
          {Object.values(results).every(list => list.length === 0) && (
            <div className="text-center py-20">
              <p className="text-muted">No results found for &quot;{query}&quot;.</p>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-20 bg-surface border border-border rounded-xl">
          <p className="text-muted italic">Type something to start searching the hub...</p>
        </div>
      )}
    </div>
  );
}
