import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  return (
    <section id="about" ref={ref} className="relative flex flex-col items-center justify-center min-h-[70vh] py-24 bg-black overflow-hidden">
      {/* Outlined Background Word */}
      <motion.h2
        style={{ y }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10vw] font-extrabold text-transparent stroke-blue-700/30 select-none pointer-events-none whitespace-nowrap"
      >
        ABOUT
      </motion.h2>
      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-2xl mx-auto text-center"
      >
        <h3 className="text-3xl md:text-5xl font-bold mb-6 text-white">Who We Are</h3>
        <p className="text-lg md:text-2xl text-neutral-300 leading-relaxed">
          CraftWeb is a premium web development agency focused on engineering digital authority for ambitious brands. We blend innovation, precision, and scalability to deliver high-performance digital platforms that drive results.
        </p>
      </motion.div>
    </section>
  );
}
