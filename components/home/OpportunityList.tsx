import { opportunities } from '@/data/opportunities';
import Link from 'next/link';

export default function OpportunityList() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Opportunities</h2>
          <p className="text-muted mt-2">Internships, hackathons, and fellowships. <span className="text-xs italic opacity-60">(Sample Data)</span></p>
        </div>
        <Link href="/opportunities" className="text-primary text-sm font-medium hover:underline">
          Explore All &rarr;
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border text-xs font-mono text-muted uppercase tracking-wider">
              <th className="py-4 px-4">Opportunity</th>
              <th className="py-4 px-4">Organization</th>
              <th className="py-4 px-4">Deadline</th>
              <th className="py-4 px-4">Category</th>
              <th className="py-4 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {opportunities.map((opp) => (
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
                  <Link
                    href={opp.url}
                    target="_blank"
                    className="text-primary text-xs font-bold hover:underline opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Apply &rarr;
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
