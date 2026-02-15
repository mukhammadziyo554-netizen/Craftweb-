import { motion } from "framer-motion";

const steps = [
  { title: "Consultation", desc: "We start with a deep-dive into your goals and challenges." },
  { title: "Strategy", desc: "We craft a tailored digital strategy for your brand." },
  { title: "Design", desc: "Our team creates stunning, user-focused designs." },
  { title: "Development", desc: "We build robust, scalable digital solutions." },
  { title: "Launch", desc: "Your project goes live with full support." },
  { title: "Support", desc: "Ongoing partnership to ensure continued success." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-black flex flex-col items-center relative">
      <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white text-center">How It Works</h2>
      <div className="relative w-full max-w-3xl mx-auto flex flex-col items-center">
        {/* Vertical Timeline */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-1 bg-gradient-to-b from-blue-500/80 to-blue-900/10 z-0" />
        <div className="flex flex-col gap-16 z-10">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              className="relative flex items-center gap-8"
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
            >
              {/* Dot */}
              <motion.div
                className="w-8 h-8 rounded-full bg-blue-600 border-4 border-blue-300 flex items-center justify-center z-20"
                animate={{ boxShadow: ["0 0 0 0 #3b82f6", "0 0 0 8px #3b82f633", "0 0 0 0 #3b82f6"] }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "loop", delay: i * 0.2 }}
              >
                <span className="w-3 h-3 bg-white rounded-full block" />
              </motion.div>
              {/* Card */}
              <motion.div
                className="bg-neutral-900 border border-neutral-800 rounded-2xl shadow-lg p-8 min-w-[260px] max-w-md"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, delay: i * 0.1 + 0.2, ease: "easeOut" }}
              >
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-neutral-300 text-base">{step.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
