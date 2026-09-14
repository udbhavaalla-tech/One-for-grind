"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
}

export default function Reveal({
  children,
  delay = 0,
  duration = 0.6,
  distance = 20,
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration,
        delay,
        ease: [0.215, 0.61, 0.355, 1] // Custom easeOutCubic
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
