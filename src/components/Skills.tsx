'use client'

import { motion } from 'framer-motion'

const skills = ['Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'MongoDB', 'Node.js', 'Express', 'DSA', 'Oops', 'SQL', 'OS', 'SDLC']

export default function Skills() {
  return (
    <section className="min-h-screen px-4 sm:px-8 py-20 bg-gradient-to-b from-black via-gray-900 to-black text-center">
      <motion.h2
        className="text-4xl font-bold mb-12 text-white"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        Skills
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 justify-items-center">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            className="px-6 py-4 border border-white/20 rounded-lg backdrop-blur-md bg-white/5 shadow-xl text-white font-semibold text-lg glow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
