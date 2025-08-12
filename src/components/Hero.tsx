'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import ResumeDownload from '@/components/ResumeDownload'

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center relative overflow-hidden bg-black">
      {/* ✨ Star Background */}
      <div className="absolute inset-0 bg-stars animate-twinkle z-0" />

      {/* 🪄 Profile Image with Glow & Float */}
      <motion.div
        className="z-10 rounded-full overflow-hidden border-4 border-cyan-500 shadow-lg"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
      >
        <Image
          src="/aditya.png" 
          alt="Aditya Mayank"
          width={160}
          height={160}
          className="rounded-full object-cover animate-float"
        />
      </motion.div>

      {/* 👑 Name */}
      <motion.h1
        className="text-5xl md:text-7xl font-bold mt-6 text-white z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        Aditya Mayank Sinha
      </motion.h1>

      {/* 🧠 Subtitle */}
      <motion.p
        className="text-lg md:text-2xl mt-4 text-cyan-300 z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.2 }}
      >
        Developer 
      </motion.p>
      <ResumeDownload />
    </section>
  )
}
