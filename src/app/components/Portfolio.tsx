"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "Zinvest Premium Fintech Platform",
    image: "https://zinvest-premium-fintech-platform.vercel.app/og.png",
    category: "Fintech Platform",
    url: "https://zinvest-premium-fintech-platform.vercel.app/",
    description: "A premium fintech platform for investment management, featuring real-time analytics and a seamless user experience.",
    technologies: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
  },
  {
    title: "Habityo",
    image: "https://habityo.com/og.png",
    category: "Productivity App",
    url: "https://habityo.com",
    description: "A modern productivity app designed to help users build and track habits with gamified features.",
    technologies: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "MCosmetic",
    image: "https://mcosmetic.uz/og.png",
    category: "E-Commerce",
    url: "https://mcosmetic.uz",
    description: "A high-end e-commerce platform for cosmetics, with advanced filtering and smooth checkout.",
    technologies: ["Next.js", "Supabase", "GSAP"],
  },
];

export default function Portfolio() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="portfolio" className="py-24 bg-black flex flex-col items-center relative overflow-x-clip">
      <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white text-center">Portfolio</h2>
      <div className="w-full max-w-7xl overflow-x-auto snap-x snap-mandatory flex gap-8 pb-8">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            className="min-w-[340px] max-w-[400px] snap-center bg-neutral-900 border border-neutral-800 rounded-2xl shadow-lg overflow-hidden cursor-pointer group relative"
            whileHover={{ scale: 1.04 }}
            onClick={() => setOpen(i)}
          >
            <div className="relative h-56 overflow-hidden">
              <img src={p.image} alt={p.title} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="p-6">
              <span className="text-xs uppercase tracking-widest text-blue-400 font-semibold">{p.category}</span>
              <h3 className="text-xl font-bold text-white mt-2 mb-1">{p.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
      {/* Modal */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              className="bg-neutral-900 rounded-2xl p-8 max-w-lg w-full relative"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold text-white mb-2">{projects[open].title}</h3>
              <span className="text-xs uppercase tracking-widest text-blue-400 font-semibold">{projects[open].category}</span>
              <img src={projects[open].image} alt={projects[open].title} className="w-full h-48 object-cover rounded-lg my-4" />
              <p className="text-neutral-300 mb-4">{projects[open].description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {projects[open].technologies.map(t => (
                  <span key={t} className="px-3 py-1 rounded-full bg-blue-800/40 text-blue-300 text-xs font-semibold">{t}</span>
                ))}
              </div>
              <a href={projects[open].url} target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg shadow-lg transition-all">Visit Project</a>
              <button onClick={() => setOpen(null)} className="absolute top-3 right-3 text-neutral-400 hover:text-white text-2xl">&times;</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
