import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-xl font-bold tracking-tighter text-foreground">
              <span className="text-primary">ONE</span> FOR <span className="text-primary">GRIND</span>
            </Link>
            <p className="mt-4 text-sm text-muted max-w-xs">
              Learn beyond the syllabus. Build beyond the classroom. Create opportunities through capability.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><Link href="/learn" className="text-sm text-muted hover:text-primary transition-colors">Learn</Link></li>
              <li><Link href="/build" className="text-sm text-muted hover:text-primary transition-colors">Build</Link></li>
              <li><Link href="/earn" className="text-sm text-muted hover:text-primary transition-colors">Earn</Link></li>
              <li><Link href="/invest" className="text-sm text-muted hover:text-primary transition-colors">Invest</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Hub</h3>
            <ul className="space-y-2">
              <li><Link href="/opportunities" className="text-sm text-muted hover:text-primary transition-colors">Opportunities</Link></li>
              <li><Link href="/tools" className="text-sm text-muted hover:text-primary transition-colors">Tools</Link></li>
              <li><Link href="/resources" className="text-sm text-muted hover:text-primary transition-colors">Resources</Link></li>
              <li><Link href="/about" className="text-sm text-muted hover:text-primary transition-colors">About</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-sm text-muted hover:text-primary transition-colors">Privacy</Link></li>
              <li><Link href="/terms" className="text-sm text-muted hover:text-primary transition-colors">Terms</Link></li>
              <li><Link href="/contact" className="text-sm text-muted hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} One for Grind. All rights reserved.
          </p>
          <p className="text-xs text-muted italic max-w-md text-center md:text-right">
            Some links may be affiliate links. If you purchase through them, One for Grind may receive a commission at no additional cost to you.
          </p>
        </div>
      </div>
    </footer>
  );
}
