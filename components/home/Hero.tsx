
"use client";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import AnimationVisuals from "@/components/home/AnimationVisuals";

export default function Hero() {
  return (
    <section className="relative py-20 px-4 overflow-hidden border-b border-border">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <Reveal>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-foreground mb-6">
            ONE FOR <span className="text-primary">GRIND</span>
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-xl md:text-2xl font-medium text-muted mb-8 leading-relaxed">
            &quot;Learn skills. Build things. Create your future.&quot;
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="text-lg text-muted mb-10 max-w-2xl mx-auto">
            A curated student hub for learning resources, practical projects, useful tools, opportunities and ways to turn skills into real-world value.
          </p>
        </Reveal>
        <Reveal delay={0.6}>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-8">
            <Link href="/learn" className="grind-button-primary text-lg px-8 py-3 w-full sm:w-auto">
              Explore Resources
            </Link>
            <Link href="/build" className="grind-button-secondary text-lg px-8 py-3 w-full sm:w-auto">
              Start Building
            </Link>
          </div>
        </Reveal>

        {/* The Magical Animations Section */}
        <div className="mt-16 relative">
          <AnimationVisuals />
        </div>

        <Reveal delay={0.8} className="mt-20 flex flex-wrap justify-center items-center gap-4 md:gap-8 text-sm font-mono uppercase tracking-widest">
          <span className="text-foreground">Learn</span>
          <span className="text-primary">&rarr;</span>
          <span className="text-foreground">Build</span>
          <span className="text-primary">&rarr;</span>
          <span className="text-foreground">Earn</span>
          <span className="text-primary">&rarr;</span>
          <span className="text-secondary font-bold">Grow</span>
        </Reveal>
      </div>
    </section>
  );
}

