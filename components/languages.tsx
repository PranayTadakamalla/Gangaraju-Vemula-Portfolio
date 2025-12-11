"use client"

import { useEffect, useRef, useState } from "react"

export default function Languages() {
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

  const languages = [
    { name: "English", level: "Fluent" },
    { name: "Hindi", level: "Upper Intermediate" },
    { name: "Telugu", level: "Proficient" },
  ]

  return (
    <section
      id="languages"
      ref={sectionRef}
      className="py-24 px-4 bg-gradient-to-b from-blue-950/30 via-blue-900/15 to-slate-900 relative overflow-hidden"
    >
      {/* Background pattern - diagonal lines */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(59, 130, 246, 0.1) 10px, rgba(59, 130, 246, 0.1) 20px)",
          }}
        />
      </div>

      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400/8 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/8 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div
          className={`transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
          style={{
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <p className="text-blue-400 font-semibold text-sm tracking-widest uppercase animate-pulse">Languages</p>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-cyan-200 mb-16">
            Languages
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {languages.map((lang, index) => (
            <div
              key={index}
              className={`transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
              style={{
                transform: isVisible ? "translateX(0)" : "translateX(-50px)",
                transitionDelay: `${index * 100}ms`,
                transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <div className="group relative h-full">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur" />
                <div className="relative bg-slate-800/60 border border-blue-500/30 group-hover:border-blue-400/60 rounded-2xl p-8 transition-all duration-300 group-hover:bg-slate-800/80 group-hover:-translate-y-2">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center flex-shrink-0 text-white font-bold text-lg">
                      {lang.name[0]}
                    </div>
                    <h3 className="text-xl font-bold text-white">{lang.name}</h3>
                  </div>
                  <p className="text-blue-300 font-semibold">{lang.level}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
