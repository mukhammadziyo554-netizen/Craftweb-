import { motion } from "framer-motion";

const services = [
  {
    title: "Custom Websites",
    desc: "Bespoke, high-performance websites tailored to your brand.",
  },
  {
    title: "E-Commerce",
    desc: "Robust online stores with seamless shopping experiences.",
  },
  {
    title: "Web Applications",
    desc: "Scalable, interactive apps for any business need.",
  },
  {
    title: "UI/UX Design",
    desc: "Stunning, user-focused interfaces and experiences.",
  },
  {
    title: "Performance Optimization",
    desc: "Lightning-fast load times and smooth interactions.",
  },
  {
    title: "Technical Consulting",
    desc: "Expert advice to guide your digital strategy.",
  },
];

const techIcons = [
  { name: "Shopify", color: "#96bf48", icon: <svg width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#96bf48"/><text x="16" y="22" textAnchor="middle" fontSize="16" fill="#fff">S</text></svg> },
  { name: "WordPress", color: "#21759b", icon: <svg width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#21759b"/><text x="16" y="22" textAnchor="middle" fontSize="16" fill="#fff">W</text></svg> },
  { name: "Webflow", color: "#4353ff", icon: <svg width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#4353ff"/><text x="16" y="22" textAnchor="middle" fontSize="16" fill="#fff">WF</text></svg> },
  { name: "React", color: "#61dafb", icon: <svg width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#222"/><text x="16" y="22" textAnchor="middle" fontSize="16" fill="#61dafb">R</text></svg> },
  { name: "Node", color: "#3c873a", icon: <svg width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#3c873a"/><text x="16" y="22" textAnchor="middle" fontSize="16" fill="#fff">N</text></svg> },
  { name: "Mobile Apps", color: "#0ea5e9", icon: <svg width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0ea5e9"/><text x="16" y="22" textAnchor="middle" fontSize="16" fill="#fff">M</text></svg> },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-black flex flex-col items-center relative overflow-x-clip">
      <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white text-center">Our Services</h2>
      <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-10">
        {techIcons.map((t, i) => (
          <motion.div
            key={t.name}
            className="rounded-full shadow-lg"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2 + i * 0.2, repeat: Infinity, ease: "easeInOut" }}
          >
            {t.icon}
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl z-20">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            className="relative group cursor-pointer rounded-2xl bg-neutral-900 border border-neutral-800 shadow-lg p-8 flex flex-col items-start transition-all"
            whileHover={{ y: -8, boxShadow: "0 8px 32px #3b82f655" }}
            transition={{ type: "spring", stiffness: 300, damping: 25, duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{s.title}</h3>
            <motion.p
              className="text-neutral-300 text-base"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              {s.desc}
            </motion.p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
