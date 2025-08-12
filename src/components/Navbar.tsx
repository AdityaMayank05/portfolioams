'use client'

import Link from 'next/link'

export default function Navbar() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 py-4 px-4 sm:px-8 text-white flex justify-center space-x-3 sm:space-x-6 text-xs sm:text-sm md:text-md overflow-x-auto">
      <button onClick={() => scrollToSection('hero')} className="cursor-pointer hover:text-blue-400 transition-colors">Home</button>
      <button onClick={() => scrollToSection('about')} className="cursor-pointer hover:text-blue-400 transition-colors">About</button>
      <button onClick={() => scrollToSection('skills')} className="cursor-pointer hover:text-blue-400 transition-colors">Skills</button>
      <button onClick={() => scrollToSection('projects')} className="cursor-pointer hover:text-blue-400 transition-colors">Projects</button>
      <Link href="/blogs" className="cursor-pointer hover:text-blue-400 transition-colors">Blogs</Link>
      <button onClick={() => scrollToSection('timeline')} className="cursor-pointer hover:text-blue-400 transition-colors">Journey</button>
      <button onClick={() => scrollToSection('contact')} className="cursor-pointer hover:text-blue-400 transition-colors">Contact</button>
    </nav>
  )
}
