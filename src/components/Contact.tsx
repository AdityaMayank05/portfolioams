'use client'

import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section className="min-h-screen px-4 sm:px-6 py-20 bg-black text-white text-center">
      <motion.h2
        className="text-3xl sm:text-4xl font-bold mb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Contact Me
      </motion.h2>

      <motion.form
        className="max-w-xl mx-auto backdrop-blur-lg bg-white/10 p-4 sm:p-8 rounded-xl shadow-lg space-y-6 border border-white/10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        onSubmit={(e) => {
          e.preventDefault()
          alert('Message sent (not actually, demo only)')
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 rounded-lg bg-white/20 placeholder-gray-300 text-white"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 rounded-lg bg-white/20 placeholder-gray-300 text-white"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full p-3 rounded-lg bg-white/20 placeholder-gray-300 text-white"
        />
        <button
          type="submit"
          className="w-full py-2 sm:py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg font-semibold transition"
        >
          Send Message
        </button>
      </motion.form>
    </section>
  )
}
