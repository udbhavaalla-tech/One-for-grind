import { resources } from '@/data/resources';
import Link from 'next/link';

export default function FeaturedResources() {
  const featured = resources.filter(r => r.featured).slice(0, 4);

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Featured Resources</h2>
          <p className="text-muted mt-2">Curated high-quality learning materials.</p>
        </div>
        <Link href="/resources" className="text-primary text-sm font-medium hover:underline">
          View All &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featured.map((res) => (
          <div key={res.id} className="grind-card p-6 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 uppercase">
                {res.category}
              </span>
              {res.affiliate && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface border border-border text-muted italic">
                  Affiliate
                </span>
              )}
            </div>

            <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
              {res.title}
            </h3>
            <p className="text-sm text-muted line-clamp-3 mb-6 flex-grow">
              {res.description}
            </p>

            <div className="flex items-center justify-between mt-auto">
              <div className="flex flex-col">
                <span className="text-[10px] text-muted uppercase font-mono">{res.difficulty}</span>
                <span className="text-xs font-medium text-foreground">{res.provider}</span>
              </div>
              <Link
                href={res.affiliate ? res.affiliateUrl || res.url : res.url}
                target="_blank"
                className="text-primary text-xs font-bold hover:underline"
              >
                Visit &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
