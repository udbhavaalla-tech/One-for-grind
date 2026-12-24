import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import DirectoryIntro from "@/components/DirectoryIntro";

export default function AboutPage() {
  return (
    <div className="prose-shell">
      <DirectoryIntro label="About" title="About One for Grind" description="A student driven field guide to building capability beyond the classroom." />
      <section className="brand-story">
        <Image src="/one-for-grind-emblem.png" width={112} height={112} alt="One for Grind channel emblem" className="channel-emblem" />
        <div><div className="eyebrow">Our ethos</div><h2>Focus. Discipline. Growth.</h2><p>Study together. Grow together. Achieve together.</p></div>
      </section>
      <section><h2>What we do</h2><p>One for Grind brings learning resources, project ideas, useful tools and opportunities into one place. It was created to bridge the gap between academic theory and practical capability.</p></section>
      <section><h2>Our philosophy</h2><p>We believe that building things is a powerful way to learn. Whether it is software, a hardware prototype or a research paper, creating something helps turn knowledge into experience.</p></section>
      <section><h2>Who it is for</h2><p>From high school explorers to engineering seniors, this is a place for students who want to understand how things work and make things themselves.</p></section>
      <Link href="/learn" className="button-primary">Explore resources <ArrowRight size={16} /></Link>
    </div>
  );
}

