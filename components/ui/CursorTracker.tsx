
"use client";
import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

const CursorTracker = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  // Using Springs for a much more "premium" feel
  const springConfig = { stiffness: 250, damping: 25, mass: 0.5 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      x.set(e.clientX - 12);
      y.set(e.clientY - 12);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 bg-blue-500 rounded-full pointer-events-none z-[9999] mix-blend-difference opacity-70"
      style={{ x, y }}
    />
  );
};

export default CursorTracker;

