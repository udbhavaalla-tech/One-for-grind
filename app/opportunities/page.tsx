"use client";

import React, { useState, useMemo } from 'react';
import { opportunities } from '@/data/opportunities';

export default function OpportunitiesPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const filteredOpps = useMemo(() => {
    return opportunities.filter(opp => {
      const matchesSearch = opp.title.toLowerCase().includes(search.toLowerCase()) ||
                            opp.organization.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'all' || opp.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const categories = ['all', ...new Set(opportunities.map(o => o.category))];

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Opportunities</h1>
        <p className="text-muted">Internships, hackathons, and programs to grow your career.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-12">
        <div className="flex-grow">
          <input
            type="text"
            placeholder="Search by title or organization..."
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

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="border-b border-border text-xs font-mono text-muted uppercase tracking-wider">
            <tr>
              <th className="py-4 px-4">Opportunity</th>
              <th className="py-4 px-4">Organization</th>
              <th className="py-4 px-4">Deadline</th>
              <th className="py-4 px-4">Category</th>
              <th className="py-4 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {filteredOpps.map(opp => (
              <tr key={opp.id} className="border-b border-border hover:bg-surface transition-colors group">
                <td className="py-4 px-4 font-medium text-foreground">{opp.title}</td>
                <td className="py-4 px-4 text-muted">{opp.organization}</td>
                <td className="py-4 px-4 text-muted">{opp.deadline}</td>
                <td className="py-4 px-4">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-background border border-border text-muted">
                    {opp.category}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <a
                    href={opp.url}
                    target="_blank"
                    className="text-primary text-xs font-bold hover:underline opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Apply &rarr;
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredOpps.length === 0 && (
        <div className="text-center py-20 bg-surface border border-border rounded-xl">
          <p className="text-muted">No opportunities found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
