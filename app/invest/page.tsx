import Link from "next/link";
import DirectoryIntro from "@/components/DirectoryIntro";
export default function InvestPage() {
  const topics = [
    {
      title: 'Understanding Money',
      description: 'The difference between assets (things that put money in your pocket) and liabilities (things that take money out).',
      points: ['Inflation', 'Purchasing Power', 'Cash Flow'],
    },
    {
      title: 'The Power of Compounding',
      description: 'Why starting early is the most powerful advantage a student has in wealth creation.',
      points: ['Time Horizon', 'Exponential Growth', 'Reinvestment'],
    },
    {
      title: 'Risk and Diversification',
      description: 'How to manage risk by spreading investments across different asset classes.',
      points: ['Diversified Portfolios', 'Risk Tolerance', 'Index Funds'],
    },
    {
      title: 'Personal Finance Basics',
      description: 'Managing your current income and preparing for the future.',
      points: ['Emergency Funds', 'Budgeting (50/30/20 Rule)', 'Debt Management'],
    },
  ];

  return (
    <div className="page-shell">
      <DirectoryIntro label="Invest" title="Personal finance foundations" description="Explore the basics of money, risk and long-term financial planning." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {topics.map((topic) => (
          <div key={topic.title} className="grind-card p-8 border-l-4 border-l-secondary">
            <h3 className="text-xl font-bold mb-3">{topic.title}</h3>
            <p className="text-sm text-muted mb-6 leading-relaxed">{topic.description}</p>
            <div className="flex flex-wrap gap-2">
              {topic.points.map(p => (
                <span key={p} className="text-[10px] font-mono px-2 py-0.5 rounded bg-background border border-border text-muted">
                  {p}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="discovery-links">
        <Link className="text-link" href="/learn">Browse learning resources →</Link>
        <Link className="text-link" href="/earn">Explore earning pathways →</Link>
      </div>
      <div className="bg-surface border border-border p-8 rounded-xl">
        <div className="flex items-start gap-4">
          <span className="text-2xl">ℹ️</span>
          <div>
            <h3 className="text-lg font-bold mb-2">Educational Disclaimer</h3>
            <p className="text-sm text-muted leading-relaxed italic">
              Information on this website is provided for educational purposes and should not be considered personalized financial advice.
              Investing involves risk. Always do your own research or consult a certified financial planner before making investment decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

