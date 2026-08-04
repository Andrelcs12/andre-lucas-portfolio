'use client';

import { motion, useReducedMotion } from "framer-motion";

const particles = [
  { left: "8%", top: "22%", size: 3, delay: 0 }, { left: "22%", top: "76%", size: 5, delay: 1.2 },
  { left: "46%", top: "16%", size: 3, delay: 2.1 }, { left: "70%", top: "66%", size: 4, delay: 0.6 },
  { left: "88%", top: "26%", size: 3, delay: 1.8 }, { left: "94%", top: "82%", size: 5, delay: 2.6 },
];

export function AnimatedBackground() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"><div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255_/_0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />{particles.map((particle, index) => <motion.i key={index} className="absolute rounded-full bg-white/75 shadow-[0_0_24px_4px_rgba(167,139,250,0.24)]" style={{ left: particle.left, top: particle.top, width: particle.size, height: particle.size }} animate={{ y: [0, -32, 0], opacity: [0.15, 0.9, 0.15], scale: [0.7, 1.2, 0.7] }} transition={{ duration: 4 + index * 0.7, repeat: Infinity, ease: "easeInOut", delay: particle.delay }} />)}</div>;
}
