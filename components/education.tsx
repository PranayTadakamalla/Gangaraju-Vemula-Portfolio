"use client"

import { useEffect, useRef, useState } from "react"

export default function Education() {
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
      id="education"
      ref={sectionRef}
      className="py-24 px-4 bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-400/10 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div
          className={`transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
          style={{
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <p className="text-purple-400 font-semibold text-sm tracking-widest uppercase animate-pulse">Education</p>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-violet-200 mb-16">
            Education
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Education Cards */}
          <div
            className={`space-y-6 transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
            style={{
              transform: isVisible ? "translateX(0)" : "translateX(-50px)",
              transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-violet-500 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur" />
              <div className="relative bg-slate-800/60 border border-purple-500/30 group-hover:border-purple-400/60 rounded-2xl p-6 transition-all duration-300 group-hover:bg-slate-800/80 group-hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-400 to-violet-500 flex items-center justify-center flex-shrink-0 text-white font-bold text-lg">
                    M
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">MSc Construction Management</h3>
                    <p className="text-purple-300 font-semibold text-sm mb-2">
                      Nottingham Trent University | 2024 - 2025
                    </p>
                    <p className="text-slate-300 text-sm mb-3">1st Class | RICS Accredited</p>
                    <div className="space-y-2 text-sm text-slate-400">
                      <p>
                        <span className="text-purple-300 font-semibold">Modules:</span> Advanced Construction Technology
                        (Dist), Law for Construction (Dist), Professional Practice & Procedure (1st)
                      </p>
                      <p>
                        <span className="text-purple-300 font-semibold">Dissertation:</span> Performance Analysis and
                        Management Implications of High-Performance Concrete with Admixtures (Dist) - Awarded Best
                        Dissertation by RICS East Midlands
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-violet-500 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur" />
              <div className="relative bg-slate-800/60 border border-purple-500/30 group-hover:border-purple-400/60 rounded-2xl p-6 transition-all duration-300 group-hover:bg-slate-800/80 group-hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-400 to-violet-500 flex items-center justify-center flex-shrink-0 text-white font-bold text-lg">
                    B
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">B.E: Civil Engineering</h3>
                    <p className="text-purple-300 font-semibold text-sm mb-2">Osmania University | 2006 - 2009</p>
                    <div className="space-y-2 text-sm text-slate-400">
                      <p>
                        <span className="text-purple-300 font-semibold">Key Modules:</span> Structural Analysis, Fluid
                        Mechanics, Geotechnical Engineering
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
