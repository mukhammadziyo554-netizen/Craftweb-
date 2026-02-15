import { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

export default function TrustedClients() {
  const controls = useAnimation();
  const ref = useRef<HTMLSpanElement>(null);

  // Removed controls.start with invalid 'count' property, as it's not needed for the counter animation.
  useEffect(() => {
    // No animation needed here since AnimatedCounter handles the count.
  }, []);

  return (
    <section className="py-24 bg-black flex flex-col items-center">
      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white text-center">Trusted by <span className="text-blue-400">45+</span> Active Clients</h2>
      <motion.span
        ref={ref}
        className="text-7xl font-extrabold text-blue-400 mb-4"
      >
        <AnimatedCounter to={45} />
      </motion.span>
      <p className="text-lg text-neutral-300 text-center max-w-xl">
        Currently managing and negotiating live digital projects across multiple industries.
      </p>
    </section>
  );
}

function AnimatedCounter({ to }: { to: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let start = 0;
    const end = to;
    if (!nodeRef.current) return;
    const duration = 2000;
    let startTime: number | null = null;
    function animateCounter(timestamp: number) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      if (nodeRef.current) nodeRef.current.textContent = value.toString();
      if (progress < 1) {
        requestAnimationFrame(animateCounter);
      } else {
        if (nodeRef.current) nodeRef.current.textContent = end.toString();
      }
    }
    requestAnimationFrame(animateCounter);
  }, [to]);
  return <span ref={nodeRef}>0</span>;
}
