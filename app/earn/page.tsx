const earnCategories = [
  {
    title: 'Freelancing',
    description: 'Offer your skills on platforms like Upwork or Fiverr.',
    skills: ['Communication', 'Time Management', 'Negotiation'],
    pathway: 'Learn a niche skill → Build 3-5 high-quality samples → Create a specialized profile → Bid on small projects → Scale.',
  },
  {
    title: 'Programming & Web Dev',
    description: 'Build websites and apps for businesses or startups.',
    skills: ['React', 'Node.js', 'TypeScript', 'UI/UX'],
    pathway: 'Master a stack → Build a portfolio of live sites → Contribute to Open Source → Find clients via LinkedIn/Networking → Contract work.',
  },
  {
    title: 'AI Automation',
    description: 'Implement AI workflows for business efficiency.',
    skills: ['Prompt Engineering', 'Make.com', 'Zapier', 'LLM APIs'],
    pathway: 'Understand AI capabilities → Automate a personal workflow → Case study of a business problem solved → Offer "Efficiency Audits" → Monthly retainers.',
  },
  {
    title: 'Content Creation',
    description: 'Share knowledge and build an audience around your technical journey.',
    skills: ['Writing', 'Video Editing', 'Storytelling'],
    pathway: 'Pick a platform (X/YouTube/Blog) → Post consistently for 6 months → Build a loyal community → Sponsorships/Digital Products.',
  },
];

export default function EarnPage() {
  return (
    <div className="py-12 px-4 max-w-7xl mx-auto">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Earn</h1>
        <p className="text-muted max-w-2xl mx-auto">
          Focus on developing legitimate skills that create value. We believe in earning through capability, not shortcuts.
        </p>
      </div>

      {/* Pathway Section */}
      <div className="mb-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold">The Capability-to-Income Pipeline</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { step: 'SKILL', desc: 'Master a tool or concept', color: 'text-primary' },
            { step: 'PORTFOLIO', desc: 'Curate your best work', color: 'text-primary' },
            { step: 'PROOF OF WORK', desc: 'Document the "how"', color: 'text-primary' },
            { step: 'CLIENT', desc: 'Provide real value', color: 'text-primary' },
            { step: 'INCOME', desc: 'Get paid for capability', color: 'text-secondary' },
          ].map((item, i) => (
            <div key={i} className="grind-card p-6 text-center relative">
              <h3 className={`font-bold text-lg mb-2 ${item.color}`}>{item.step}</h3>
              <p className="text-xs text-muted">{item.desc}</p>
              {i < 4 && <span className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-primary">→</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {earnCategories.map((cat) => (
          <div key={cat.title} className="grind-card p-8">
            <h3 className="text-2xl font-bold mb-4">{cat.title}</h3>
            <p className="text-muted mb-6">{cat.description}</p>

            <div className="mb-6">
              <h4 className="text-xs font-mono text-primary uppercase mb-3">Core Skills Required</h4>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(s => (
                  <span key={s} className="text-[10px] font-mono px-2 py-0.5 rounded bg-background border border-border text-muted">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <h4 className="text-xs font-bold uppercase mb-2">The Roadmap</h4>
              <p className="text-sm italic text-foreground leading-relaxed">
                {cat.pathway}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Warning Section */}
      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-8">
        <div className="flex items-start gap-4">
          <span className="text-2xl">⚠️</span>
          <div>
            <h3 className="text-xl font-bold text-red-500 mb-2">A Warning on &quot;Get Rich Quick&quot;</h3>
            <p className="text-sm text-muted leading-relaxed">
              Be extremely cautious of schemes promising unrealistic income with &quot;no work&quot; or &quot;guaranteed returns.&quot;
              Legitimate income comes from <strong>solving problems for others</strong>. Avoid:
            </p>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted font-mono">
              <li>• Fake &quot;Job&quot; offers asking for deposits</li>
              <li>• Unrealistic trading &quot;signals&quot;</li>
              <li>• Gambling platforms disguised as investing</li>
              <li>• Schemes requiring you to recruit others</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
