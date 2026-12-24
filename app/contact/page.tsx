import type { Metadata } from "next";
import DirectoryIntro from "@/components/DirectoryIntro";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="prose-shell">
      <DirectoryIntro label="Contact" title="Contact" description="Questions, corrections and useful resources are welcome." />
      <p className="detail-copy">Contact details will be added here as the project grows.</p>
    </div>
  );
}

