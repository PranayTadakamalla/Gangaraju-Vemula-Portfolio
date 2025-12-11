"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 px-4 bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-900 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div
            className={`space-y-6 transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
            style={{
              transform: isVisible ? "translateX(0)" : "translateX(-60px)",
              transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <p className="text-cyan-400 font-semibold text-sm tracking-widest uppercase animate-pulse">About Me</p>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-cyan-200">
              Professional Background
            </h2>

            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                I'm a PMP® Certified Civil Engineer with 15+ years of proven experience leading complex infrastructure
                projects across India and the UK. My expertise spans structural design, construction management, and
                project delivery.
              </p>
              <p>
                Recently completed my MSc in Construction Management (1st Class) from Nottingham Trent University,
                combining academic excellence with real-world expertise to drive innovation in the construction
                industry.
              </p>
              <p>
                Passionate about optimizing timelines, reducing project delays, and fostering cross-functional
                collaboration to deliver exceptional results within budget and schedule.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur" />
                <div className="relative bg-slate-800/60 border border-cyan-500/30 rounded-lg p-4 group-hover:bg-slate-800 transition-colors">
                  <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
                    15+
                  </p>
                  <p className="text-sm text-slate-300">Years Experience</p>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur" />
                <div className="relative bg-slate-800/60 border border-cyan-500/30 rounded-lg p-4 group-hover:bg-slate-800 transition-colors">
                  <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
                    50+
                  </p>
                  <p className="text-sm text-slate-300">Projects Delivered</p>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur" />
                <div className="relative bg-slate-800/60 border border-cyan-500/30 rounded-lg p-4 group-hover:bg-slate-800 transition-colors">
                  <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
                    2
                  </p>
                  <p className="text-sm text-slate-300">Continents</p>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
            style={{
              transform: isVisible ? "scale(1)" : "scale(0.95)",
              transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-25 transition-opacity duration-300 blur-xl" />
              <div className="relative rounded-2xl overflow-hidden h-96 bg-gradient-to-br from-slate-700 to-slate-900 border border-cyan-500/30 group-hover:border-cyan-400/60 transition-all duration-300">
                <Image
                  src="/images/pic-babai.jpg"
                  alt="Professional Background - Construction Site"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
