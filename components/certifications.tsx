"use client"

import { useEffect, useRef, useState } from "react"

export default function Certifications() {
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

  const certifications = [
    { name: "PMP", issuer: "PMI", year: "2025" },
    { name: "International COIL Project", issuer: "International", year: "2025" },
    { name: "Advanced Project Management", issuer: "Professional", year: "2020" },
    { name: "Full UK Driving Licence", issuer: "DVLA", year: "Active" },
  ]

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="py-24 px-4 bg-gradient-to-b from-orange-950/30 via-amber-900/15 to-slate-900 relative overflow-hidden"
    >
      {/* Background pattern - hexagons */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23f59e0b' fillOpacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-400/8 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-400/8 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div
          className={`transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
          style={{
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <p className="text-orange-400 font-semibold text-sm tracking-widest uppercase animate-pulse">
            Certifications
          </p>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-orange-100 to-amber-200 mb-16">
            Certifications
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className={`transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
              style={{
                transform: isVisible ? "translateY(0)" : "translateY(50px)",
                transitionDelay: `${index * 100}ms`,
                transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <div className="group relative h-full">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-amber-500 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur" />
                <div className="relative bg-slate-800/60 border border-orange-500/30 group-hover:border-orange-400/60 rounded-2xl p-6 transition-all duration-300 group-hover:bg-slate-800/80 group-hover:-translate-y-2 flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center flex-shrink-0 text-white font-bold text-xl mb-4">
                    🏆
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{cert.name}</h3>
                  <p className="text-orange-300 font-semibold text-sm mb-2">{cert.issuer}</p>
                  <p className="text-slate-400 text-xs font-mono">{cert.year}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
