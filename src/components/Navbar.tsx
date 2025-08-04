'use client'

import { Link } from 'react-scroll'

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 py-4 px-4 sm:px-8 text-white flex justify-center space-x-3 sm:space-x-6 text-xs sm:text-sm md:text-md overflow-x-auto">
      <Link to="hero" smooth duration={500} className="cursor-pointer">Home</Link>
      <Link to="about" smooth duration={500} className="cursor-pointer">About</Link>
      <Link to="skills" smooth duration={500} className="cursor-pointer">Skills</Link>
      <Link to="projects" smooth duration={500} className="cursor-pointer">Projects</Link>
      <Link to="timeline" smooth duration={500} className="cursor-pointer">Journey</Link>
      <Link to="contact" smooth duration={500} className="cursor-pointer">Contact</Link>
    </nav>
  )
}
