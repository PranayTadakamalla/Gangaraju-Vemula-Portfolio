"use client"
import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Education from "@/components/education"
import Languages from "@/components/languages"
import Skills from "@/components/skills"
import Certifications from "@/components/certifications"
import Projects from "@/components/projects"
import Contact from "@/components/contact"
import GoToTop from "@/components/go-to-top"

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-foreground">
      <Hero />
      <About />
      <Experience />
      <Education />
      <Languages />
      <Skills />
      <Certifications />
      <Projects />
      <Contact />
      <GoToTop />
    </main>
  )
}
