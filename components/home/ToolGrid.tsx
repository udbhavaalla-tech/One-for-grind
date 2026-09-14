import { tools } from '@/data/tools';
import Link from 'next/link';

export default function ToolGrid() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Useful Tools</h2>
          <p className="text-muted mt-2">Software and services to boost your productivity.</p>
        </div>
        <Link href="/tools" className="text-primary text-sm font-medium hover:underline">
          View Toolset &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {tools.map((tool) => (
          <div key={tool.id} className="grind-card p-5 flex flex-col group">
            <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">{tool.name}</h3>
            <p className="text-xs text-muted mb-4 line-clamp-2">{tool.description}</p>
            <div className="mt-auto flex items-center justify-between">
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
        ))}
      </div>
    </section>
  );
}
