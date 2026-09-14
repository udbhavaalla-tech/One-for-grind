"use client";

import React, { useState, useMemo } from 'react';
import { resources } from '@/data/resources';
import { categories } from '@/data/categories';
import ResourceFilters from '@/components/learn/ResourceFilters';
import ResourceCard from '@/components/learn/ResourceCard';

export default function LearnClient() {
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    difficulty: 'all',
    pricing: 'all',
  });

  const filteredResources = useMemo(() => {
    return resources.filter(res => {
      const matchesSearch = res.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                            res.description.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCategory = filters.category === 'all' || res.category === filters.category;
      const matchesDifficulty = filters.difficulty === 'all' || res.difficulty === filters.difficulty;
      const matchesPricing = filters.pricing === 'all' || (filters.pricing === 'free' ? !res.price : !!res.price);

      return matchesSearch && matchesCategory && matchesDifficulty && matchesPricing;
    });
  }, [filters]);

  const categoryList = categories.map(cat => cat.name);

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Learn</h1>
        <p className="text-muted">Discover high-quality resources to build your technical capability.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <ResourceFilters
            filters={filters}
            setFilters={setFilters}
            categories={categoryList}
          />
        </aside>

        <main className="lg:col-span-3">
          {filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredResources.map(res => (
                <ResourceCard key={res.id} resource={res} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-surface border border-border rounded-xl">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2">No resources found</h3>
              <p className="text-muted mb-6">Try adjusting your filters or search term.</p>
              <button
                onClick={() => setFilters({ search: '', category: 'all', difficulty: 'all', pricing: 'all' })}
                className="text-primary text-sm font-bold hover:underline"
              >
                Reset all filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
