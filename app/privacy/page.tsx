import type { Metadata } from "next";
import DirectoryIntro from "@/components/DirectoryIntro";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <div className="prose-shell">
      <DirectoryIntro label="Information" title="Privacy" description="How One for Grind handles information." />
      <p className="detail-copy">One for Grind only uses information needed to operate and improve this website. We do not sell personal information.</p>
    </div>
  );
}

