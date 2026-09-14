export default function Pathway() {
  const steps = [
    { title: 'Learn a Skill', description: 'Acquire fundamental knowledge.' },
    { title: 'Build Projects', description: 'Apply knowledge to real problems.' },
    { title: 'Create Proof of Work', description: 'Document your build process.' },
    { title: 'Build Portfolio', description: 'Curate your best projects.' },
    { title: 'Find Opportunities', description: 'Apply for internships/clients.' },
    { title: 'Earn', description: 'Monetize your capabilities.' },
  ];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight">From Learning to Earning</h2>
        <p className="text-muted mt-2">The practical roadmap to professional capability.</p>
      </div>

      <div className="relative flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4">
        {/* Connection line for desktop */}
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 z-0" />

        {steps.map((step, index) => (
          <div key={index} className="relative z-10 flex flex-col items-center text-center max-w-[150px]">
            <div className="w-10 h-10 rounded-full bg-surface border-2 border-primary flex items-center justify-center font-bold text-primary mb-4 shadow-[0_0_15px_rgba(0,242,255,0.3)]">
              {index + 1}
            </div>
            <h4 className="text-sm font-bold mb-2">{step.title}</h4>
            <p className="text-xs text-muted">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
