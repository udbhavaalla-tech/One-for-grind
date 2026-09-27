
"use client";
import React from "react";
import { motion } from "framer-motion";

const AnimationVisuals = () => {
  return (
    <div className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
      {/* --- Idea Clouds --- */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`cloud-${i}`}
            className="absolute bg-white/20 rounded-full blur-3xl"
            style={{
              width: Math.random() * 200 + 150,
              height: Math.random() * 100 + 70,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 60 - 30, 0],
              y: [0, Math.random() * 60 - 30, 0],
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="flex items-center gap-24 z-10">
        {/* --- The Flipping Book --- */}
        <div className="relative w-40 h-52 perspective-1000">
          <motion.div 
            className="w-full h-full relative transform-style-3d"
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute inset-0 bg-white border-2 border-gray-200 rounded-r-lg shadow-2xl z-10">
              <div className="p-4 text-[8px] text-gray-400 font-medium">One for Grind...</div>
            </div>
            {[1, 2, 3].map((p) => (
              <motion.div
                key={p}
                className="absolute inset-0 bg-white border border-gray-100 rounded-r-lg origin-left shadow-sm"
                style={{ zIndex: 10 - p }}
                animate={{ rotateY: [0, -170] }}
                transition={{ 
                  duration: 2.5, 
                  repeat: Infinity, 
                  delay: p * 0.6, 
                  ease: "easeInOut" 
                }}
              />
            ))}
          </motion.div>
        </div>

        {/* --- The Coding Laptop --- */}
        <div className="relative w-64 h-44">
          <div className="w-full h-32 bg-gray-800 rounded-t-xl border-4 border-gray-700 relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-black/60 p-3 font-mono text-[10px] text-green-400">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="overflow-hidden whitespace-nowrap border-r-2 border-green-400"
              >
                <div className="block">const student = "Excellent";</div>
                <div className="block">function grow() {"{"}</div>
                <div className="block">&nbsp;&nbsp;return "Success";</div>
                <div className="block">{"}"}</div>
              </motion.div>
            </div>
          </div>
          <div className="w-full h-4 bg-gray-600 rounded-b-xl" />
        </div>
      </div>
    </div>
  );
};

export default AnimationVisuals;

