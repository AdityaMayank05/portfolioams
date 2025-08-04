'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className="min-h-screen px-8 py-20 bg-black text-center">
      <motion.h2
        className="text-4xl font-bold mb-6"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        Who Am I?
      </motion.h2>
      <motion.p
        className="max-w-3xl mx-auto text-lg leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Engineering graduate (2025) with a strong grasp of Data Structures, Algorithms, OOP, DBMS, and Operating Systems. Possess
hands-on experience with the MERN stack through academic projects and internships, building responsive full-stack web
applications. Comfortable with both frontend and backend development and committed to writing clean, maintainable code. Quick
to learn new technologies and eager to contribute to real-world software projects in collaborative environments.

      </motion.p>
    </section>
  )
}
