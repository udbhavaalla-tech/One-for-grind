"use client";

import { useState } from "react";
import SystemInitializer from "@/components/ui/SystemInitializer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import FuturisticBackground from "@/components/ui/FuturisticBackground";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [initialized, setInitialized] = useState(false);

  return (
    <>
      {!initialized && <SystemInitializer onComplete={() => setInitialized(true)} />}
      <ScrollProgress />
      <FuturisticBackground />
      <main className="flex-grow relative z-10">
        {children}
      </main>
    </>
  );
}
