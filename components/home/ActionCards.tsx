import Link from 'next/link';

const actions = [
  {
    title: 'LEARN',
    description: 'Find courses, books, tutorials and knowledge.',
    href: '/learn',
    color: 'text-primary',
  },
  {
    title: 'BUILD',
    description: 'Turn knowledge into projects.',
    href: '/build',
    color: 'text-secondary',
  },
  {
    title: 'EARN',
    description: 'Develop skills that can create opportunities.',
    href: '/earn',
    color: 'text-primary',
  },
  {
    title: 'INVEST',
    description: 'Understand money and investing.',
    href: '/invest',
    color: 'text-secondary',
  },
];

export default function ActionCards() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12 tracking-tight">What are you trying to do?</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {actions.map((action) => (
          <Link key={action.title} href={action.href} className="grind-card p-8 flex flex-col h-full group">
            <h3 className={`text-2xl font-bold mb-4 ${action.color} group-hover:scale-105 transition-transform`}>
              {action.title}
            </h3>
            <p className="text-muted text-sm leading-relaxed">
              {action.description}
            </p>
            <div className="mt-auto pt-6 flex items-center text-xs font-mono text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              Enter Section &rarr;
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
