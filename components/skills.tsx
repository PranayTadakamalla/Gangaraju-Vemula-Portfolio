"use client"

import { useEffect, useRef, useState } from "react"

export default function Skills() {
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

  const skills = [
    { category: "Project Management", tools: ["Microsoft Project", "ASTA Powerproject"] },
    { category: "Design & Engineering", tools: ["AutoCAD", "STAAD Pro"] },
  ]

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 px-4 bg-gradient-to-b from-emerald-950/30 via-teal-900/15 to-slate-900 relative overflow-hidden"
    >
      {/* Background pattern - dots grid */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(16, 185, 129, 0.2) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/8 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-400/8 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div
          className={`transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
          style={{
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <p className="text-emerald-400 font-semibold text-sm tracking-widest uppercase animate-pulse">
            Technical Skills
          </p>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-teal-200 mb-16">
            Technical Skills
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className={`transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
              style={{
                transform: isVisible ? "translateY(0)" : "translateY(50px)",
                transitionDelay: `${index * 150}ms`,
                transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <div className="group relative h-full">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur" />
                <div className="relative bg-slate-800/60 border border-emerald-500/30 group-hover:border-emerald-400/60 rounded-2xl p-8 transition-all duration-300 group-hover:bg-slate-800/80 group-hover:-translate-y-2">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold">
                      ⚙️
                    </span>
                    {skillGroup.category}
                  </h3>
                  <div className="space-y-3">
                    {skillGroup.tools.map((tool, toolIndex) => (
                      <div key={toolIndex} className="flex items-center gap-3 text-slate-300 group/tool">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full group-hover/tool:w-3 group-hover/tool:bg-teal-400 transition-all" />
                        <span>{tool}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
