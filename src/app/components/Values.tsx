"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const values = [
  {
    title: "Innovation",
    desc: "We push boundaries to deliver cutting-edge solutions.",
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" stroke="#3b82f6" strokeWidth="2"/><path d="M16 8v8l6 3" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
  },
  {
    title: "Precision",
    desc: "Every detail matters. We deliver pixel-perfect results.",
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><rect x="6" y="6" width="20" height="20" rx="4" stroke="#3b82f6" strokeWidth="2"/><path d="M16 10v8" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
  },
  {
    title: "Integrity",
    desc: "We act with honesty and transparency in all we do.",
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><path d="M16 28s10-6 10-14V8l-10-4-10 4v6c0 8 10 14 10 14z" stroke="#3b82f6" strokeWidth="2"/></svg>
    ),
  },
  {
    title: "Client-Centricity",
    desc: "Your goals drive our process and solutions.",
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><circle cx="16" cy="12" r="6" stroke="#3b82f6" strokeWidth="2"/><path d="M4 28c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="#3b82f6" strokeWidth="2"/></svg>
    ),
  },
  {
    title: "Scalability",
    desc: "We build platforms that grow with your business.",
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><rect x="4" y="20" width="6" height="8" rx="2" stroke="#3b82f6" strokeWidth="2"/><rect x="13" y="12" width="6" height="16" rx="2" stroke="#3b82f6" strokeWidth="2"/><rect x="22" y="4" width="6" height="24" rx="2" stroke="#3b82f6" strokeWidth="2"/></svg>
    ),
  },
  {
    title: "Excellence",
    desc: "We strive for the highest standards in every project.",
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><polygon points="16,4 20,20 28,12 4,12 12,20" stroke="#3b82f6" strokeWidth="2" fill="none"/></svg>
    ),
  },
];

export default function Values() {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <section id="values" className="py-24 bg-black flex flex-col items-center">
      <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white text-center">Our Values</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            className="relative group cursor-pointer rounded-2xl bg-neutral-900 border border-neutral-800 shadow-lg p-8 flex flex-col items-center transition-all"
            style={{ perspective: 800 }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            animate={hovered === i ? { scale: 1.06, boxShadow: "0 8px 32px #3b82f655" } : { scale: 1, boxShadow: "0 2px 8px #0002" }}
            transition={{ type: "spring", stiffness: 300, damping: 25, duration: 0.6 }}
          >
            <motion.div
              className="mb-4"
              animate={hovered === i ? { rotateX: 8 } : { rotateX: 0 }}
              transition={{ type: "tween", duration: 0.6, ease: "easeInOut" }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {v.icon}
            </motion.div>
            <h3 className="text-xl font-bold text-white mb-2">{v.title}</h3>
            <motion.p
              className="text-neutral-300 text-center text-base min-h-[48px]"
              initial={{ opacity: 0 }}
              animate={hovered === i ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {v.desc}
            </motion.p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
