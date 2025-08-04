import Navbar from '@/components/Navbar'
import ScrollToTop from '@/components/ScrollToTop'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Timeline from '@/components/Timeline'
import Contact from '@/components/Contact'
import ResumeDownload from '@/components/ResumeDownload'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <div id="hero"><Hero /></div>
        <div id="about"><About /></div>
        <div id="skills"><Skills /></div>
        <div id="projects"><Projects /></div>
        <div id="timeline"><Timeline /></div>
        <div id="contact"><Contact /></div>
        <ResumeDownload />
      </main>
      <ScrollToTop />
    </>
  )
}
