import type { Metadata } from "next";
import DirectoryIntro from "@/components/DirectoryIntro";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <div className="prose-shell">
      <DirectoryIntro label="Information" title="Terms" description="About using the field guide." />
      <p className="detail-copy">The resources on One for Grind are provided for general educational purposes. Check linked providers for current details, pricing and eligibility before relying on them.</p>
    </div>
  );
}

