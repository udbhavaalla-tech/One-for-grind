import { Resource } from '@/types';
import Link from 'next/link';

export default function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <div className="grind-card p-6 flex flex-col h-full transition-all hover:border-primary/50">
      <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 uppercase">
          {resource.category}
        </span>
        <div className="flex gap-2">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface border border-border text-muted uppercase">
            {resource.difficulty}
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface border border-border text-muted uppercase">
            {resource.format}
          </span>
        </div>
      </div>

      <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
        {resource.title}
      </h3>
      <p className="text-sm text-muted line-clamp-3 mb-6 flex-grow">
        {resource.description}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex flex-col">
          <span className="text-xs font-medium text-foreground">{resource.provider}</span>
          {resource.price && <span className="text-[10px] font-mono text-muted">{resource.price}</span>}
        </div>
        <Link
          href={resource.affiliate ? resource.affiliateUrl || resource.url : resource.url}
          target="_blank"
          className="text-primary text-xs font-bold hover:underline"
        >
          Explore &rarr;
        </Link>
      </div>
    </div>
  );
}
