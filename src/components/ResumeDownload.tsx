"use client"

import { motion } from "framer-motion"

export default function ResumeDownload() {
  return (
    <motion.div
      className="z-10 mt-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 1.6 }}
    
    >
      <a
        href="/Aditya_Resume.pdf"
        download
        className="inline-block px-6 py-3 bg-cyan-600 text-white font-bold rounded-full shadow-md transition-colors hover:bg-cyan-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        Download Resume
      </a>
    </motion.div>
  )
}
