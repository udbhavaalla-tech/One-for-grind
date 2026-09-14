import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms | One for Grind',
};

export default function TermsPage() {
  return (
    <div className="py-12 px-4 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold tracking-tight mb-6">Terms</h1>
      <p className="text-muted leading-relaxed">
        The resources on One for Grind are provided for general educational purposes. Check linked providers for current details, pricing, and eligibility before relying on them.
      </p>
    </div>
  );
}
