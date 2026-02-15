import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] overflow-hidden bg-gradient-to-br from-black via-zinc-900 to-blue-950">
      {/* Logo Animation Placeholder */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
        className="mb-8"
      >
        <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
          <text x="0" y="30" fontSize="32" fontWeight="bold" fill="url(#grad)">CraftWeb</text>
          <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3b82f6" />
              <stop offset="1" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
        className="text-4xl md:text-6xl font-extrabold text-center tracking-tight bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
      >
        Engineering Digital Authority.
      </motion.h1>
      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7, ease: "easeOut" }}
        className="mt-6 text-lg md:text-2xl text-neutral-300 text-center max-w-2xl"
      >
        We design, develop and scale high-performance digital platforms.
      </motion.p>
      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease: "easeOut" }}
        className="mt-10 flex gap-6"
      >
        <a
          href="https://t.me/yourtelegram"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
        >
          Start Your Project
        </a>
        <a
          href="#portfolio"
          className="px-8 py-3 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white font-semibold text-lg border border-neutral-700 transition-all"
        >
          View Our Work
        </a>
      </motion.div>
      {/* Animated Background/Shapes Placeholder */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Add GSAP/Framer animated shapes here later */}
      </div>
    </section>
  );
}
