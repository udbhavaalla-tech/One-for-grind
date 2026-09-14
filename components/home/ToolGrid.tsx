"use client";

import { tools } from '@/data/tools';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';

export default function ToolGrid() {
  // Get unique categories and sort them
  const categories = Array.from(new Set(tools.map(tool => tool.category))).sort();

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <Reveal>
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Useful Tools</h2>
            <p className="text-muted mt-2">Software and services to boost your productivity.</p>
          </div>
          <Link href="/tools" className="text-primary text-sm font-medium hover:underline">
            View Toolset &rarr;
          </Link>
        </div>
      </Reveal>

      <div className="space-y-16">
        {categories.map((category, catIdx) => (
          <Reveal key={category} delay={catIdx * 0.1}>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <h3 className="text-lg font-mono uppercase tracking-widest text-primary">
                  {category}
                </h3>
                <div className="h-px flex-grow bg-gradient-to-r from-primary/30 to-transparent" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {tools
                  .filter(tool => tool.category === category)
                  .map((tool, toolIdx) => (
                    <Reveal key={tool.id} delay={toolIdx * 0.05}>
                      <div className="grind-card p-5 flex flex-col group relative">
                        <div className="absolute top-2 right-2">
                          <span className="hud-label opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            SYS_T0{tool.id.split('-')[1]}
                          </span>
                        </div>
                        <h3 className="font-bold mb-2 group-hover:text-primary transition-colors relative z-10">
                          {tool.name}
                        </h3>
                        <p className="text-xs text-muted mb-4 line-clamp-2 relative z-10">
                          {tool.description}
                        </p>
                        <div className="mt-auto flex items-center justify-between relative z-10">
                          <span className="text-[10px] font-mono text-muted">{tool.pricing}</span>
                          <Link
                            href={tool.url}
                            target="_blank"
                            className="text-primary text-xs font-bold hover:underline"
                          >
                            Try &rarr;
                          </Link>
                        </div>
                      </div>
                    </Reveal>
                  ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
