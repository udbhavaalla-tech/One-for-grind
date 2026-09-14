"use client";

import { roadmap } from '@/data/roadmap';
import Reveal from '@/components/ui/Reveal';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, BookOpen, Code, Rocket } from 'lucide-react';

export default function LearningRoadmap() {
  const [activeStage, setActiveStage] = useState<string | null>(null);

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto relative overflow-hidden">
      <Reveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight">Learning Roadmap</h2>
          <p className="text-muted mt-2">Your path from curious beginner to industry professional.</p>
        </div>
      </Reveal>

      <div className="relative">
        {/* The Conduit Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-border -translate-y-1/2 hidden md:block">
          <motion.div
            className="h-full bg-primary shadow-[0_0_10px_#00f2ff]"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "linear" }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
          {roadmap.map((stage, idx) => (
            <Reveal key={stage.id} delay={idx * 0.1}>
              <div
                className="flex flex-col items-center group cursor-pointer"
                onClick={() => setActiveStage(activeStage === stage.id ? null : stage.id)}
              >
                {/* Node */}
                <div className={`
                  relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300
                  ${activeStage === stage.id ? 'bg-primary text-primary-foreground scale-125' : 'bg-surface border-2 border-border text-muted'}
                  group-hover:border-primary group-hover:text-primary
                `}>
                  {idx === 0 && <Rocket size={20} />}
                  {idx === roadmap.length - 1 && <Code size={20} />}
                  {idx > 0 && idx < roadmap.length - 1 && <BookOpen size={20} />}

                  {/* Pulsing Outer Ring */}
                  <div className={`
                    absolute inset-0 rounded-full border-2 border-primary transition-opacity duration-300
                    ${activeStage === stage.id ? 'opacity-100 animate-ping' : 'opacity-0'}
                  `} />
                </div>

                <div className="mt-4 text-center">
                  <h3 className={`font-mono text-sm uppercase tracking-widest transition-colors ${activeStage === stage.id ? 'text-primary' : 'text-foreground'}`}>
                    {stage.title}
                  </h3>
                </div>

                {/* Stage Details Panel */}
                {activeStage === stage.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="absolute top-20 z-20 w-64 p-4 bg-surface border border-primary/30 rounded-lg shadow-xl backdrop-blur-md"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="hud-label">NODE_{stage.id.toUpperCase()}</span>
                      <span className={`text-[10px] font-mono px-1 rounded ${
                        stage.status === 'beginner' ? 'text-green-400' : stage.status === 'intermediate' ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {stage.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted mb-4 leading-relaxed">
                      {stage.description}
                    </p>

                    <div className="space-y-3">
                      <div>
                        <span className="hud-label block mb-1">Core Skills</span>
                        <div className="flex flex-wrap gap-1">
                          {stage.skills.map(s => (
                            <span key={s} className="text-[9px] font-mono bg-background border border-border px-1 rounded">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="hud-label block mb-1">Recommended Project</span>
                        <Link
                          href={`/build/${stage.recommendedProject.id}`}
                          className="text-xs text-primary hover:underline flex items-center gap-1"
                        >
                          {stage.recommendedProject.title} <ChevronRight size={12} />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
