"use client";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";

export default function OrderContact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm();
  const onSubmit = async (data: any) => {
    try {
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
    } catch (e) {}
    reset();
  };
  return (
    <section id="contact" className="py-24 bg-black flex flex-col items-center relative">
      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white text-center">Start Your Project</h2>
      <p className="text-lg text-neutral-300 text-center mb-10 max-w-xl">Ready to elevate your digital presence? Fill out the form or contact us directly on Telegram.</p>
      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        className="relative bg-neutral-900/80 backdrop-blur rounded-2xl p-8 w-full max-w-xl flex flex-col gap-6 border border-neutral-800 shadow-2xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <FloatingLabel label="Name" name="name" register={register} errors={errors} />
        <FloatingLabel label="Company" name="company" register={register} errors={errors} />
        <FloatingLabel label="Budget Range" name="budget" register={register} errors={errors} />
        <FloatingLabel label="Project Type" name="projectType" register={register} errors={errors} />
        <FloatingLabel label="Message" name="message" register={register} errors={errors} textarea />
        <FloatingLabel label="Telegram Username" name="telegram" register={register} errors={errors} />
        <div className="flex gap-4 mt-4">
          <motion.button
            type="submit"
            className="flex-1 px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 relative"
            whileHover={{ scale: 1.04 }}
            animate={{ boxShadow: ["0 0 0 0 #3b82f6", "0 0 16px 8px #3b82f655", "0 0 0 0 #3b82f6"] }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send via Telegram"}
          </motion.button>
          <a
            href="https://t.me/yourtelegram"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-yellow-500 text-white font-bold text-lg shadow-lg text-center transition-all hover:scale-105"
          >
            Telegram
          </a>
          <a
            href="https://instagram.com/yourinstagram"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-8 py-3 rounded-full bg-gradient-to-r from-fuchsia-600 to-orange-400 text-white font-bold text-lg shadow-lg text-center transition-all hover:scale-105"
          >
            Instagram
          </a>
        </div>
        {isSubmitSuccessful && <p className="text-green-400 mt-2">Thank you! We’ll be in touch soon.</p>}
      </motion.form>
      {/* Floating Telegram Button */}
      <a
        href="https://t.me/yourtelegram"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 px-6 py-4 rounded-full bg-blue-600 text-white font-bold text-lg shadow-xl animate-pulse hover:scale-105 transition-all"
        style={{ animation: "telegramPulse 2s infinite alternate" }}
      >
        Telegram
      </a>
      <style>{`
        @keyframes telegramPulse {
          0% { box-shadow: 0 0 0 0 #3b82f6; }
          100% { box-shadow: 0 0 32px 8px #3b82f655; }
        }
      `}</style>
    </section>
  );
}

function FloatingLabel({ label, name, register, errors, textarea }: any) {
  return (
    <div className="relative mb-2">
      {textarea ? (
        <textarea
          {...register(name, { required: true })}
          className="w-full bg-transparent border-b-2 border-neutral-700 focus:border-blue-500 outline-none text-white py-2 px-0 resize-none placeholder-transparent transition-all"
          placeholder={label}
          rows={3}
        />
      ) : (
        <input
          {...register(name, { required: true })}
          className="w-full bg-transparent border-b-2 border-neutral-700 focus:border-blue-500 outline-none text-white py-2 px-0 placeholder-transparent transition-all"
          placeholder={label}
        />
      )}
      <label className="absolute left-0 top-2 text-neutral-400 pointer-events-none transition-all duration-300 transform -translate-y-6 scale-90 origin-left peer-focus:text-blue-400 peer-focus:-translate-y-8 peer-focus:scale-100">
        {label}
      </label>
      {errors[name] && <span className="text-red-500 text-xs absolute right-0 top-2">Required</span>}
    </div>
  );
}
