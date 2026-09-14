import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy | One for Grind',
};

export default function PrivacyPage() {
  return (
    <div className="py-12 px-4 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold tracking-tight mb-6">Privacy</h1>
      <p className="text-muted leading-relaxed">
        One for Grind only uses information needed to operate and improve this website. We do not sell personal information.
      </p>
    </div>
  );
}
