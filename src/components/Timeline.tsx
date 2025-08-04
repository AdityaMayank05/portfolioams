'use client'

import { motion } from 'framer-motion'

const timeline = [
  { year: '2022', text: 'Started MERN stack development journey' },
  { year: '2023', text: 'Built multiple fullstack apps and personal portfolio' },
  { year: '2024', text: 'Joined a startup as a Software Developer Intern' },
  { year: '2025', text: 'Completed my Graduation' },
]

export default function Timeline() {
  return (
    <section className="min-h-screen px-4 sm:px-8 py-20 bg-gradient-to-b from-black via-gray-800 to-black text-white text-center">
      <motion.h2
        className="text-3xl sm:text-4xl font-bold mb-16"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        My Developer Journey
      </motion.h2>

      <div className="relative mx-auto max-w-2xl">
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-cyan-500 to-purple-600" />
        {timeline.map((item, index) => (
          <motion.div
            key={item.year}
            className="mb-16 relative"
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="bg-white/10 px-4 sm:px-6 py-4 rounded-xl shadow-md backdrop-blur-md relative z-10 max-w-sm mx-auto">
              <h3 className="text-lg sm:text-xl font-semibold text-cyan-400">{item.year}</h3>
              <p className="mt-2 text-gray-300">{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
