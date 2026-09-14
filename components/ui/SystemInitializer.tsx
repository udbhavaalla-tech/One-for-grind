"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_SEQUENCE = [
  { text: "INITIALIZING CORE...", status: "OK" },
  { text: "LOADING MODULES...", status: "OK" },
  { text: "ESTABLISHING LINK...", status: "OK" },
  { text: "SYNCING DATA...", status: "OK" },
  { text: "ACCESS GRANTED.", status: "READY" },
];

export default function SystemInitializer({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    const stepInterval = setInterval(() => {
      setStep((prev) => {
        if (prev >= BOOT_SEQUENCE.length - 1) {
          clearInterval(stepInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 600);

    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center font-mono text-primary p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="space-y-2">
          {BOOT_SEQUENCE.map((line, idx) => (
            <div
              key={idx}
              className={`text-xs transition-opacity duration-300 ${
                idx <= step ? "opacity-100" : "opacity-0"
              }`}
            >
              <span className="text-muted">{line.text}</span>
              <span className="ml-4 text-primary font-bold">{idx <= step ? line.status : "..."}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[10px] uppercase tracking-widest">
            <span>System Initialization</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1 w-full bg-border rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
