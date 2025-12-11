"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    setIsVisible(true)

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center pt-16 px-4 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div
        className="absolute inset-0 opacity-20 transition-transform duration-75"
        style={{
          backgroundImage: "url('/modern-architecture.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/40 to-slate-950" />

      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(248,113,113,0.1) 1px, transparent 1px), linear-gradient(0deg, rgba(248,113,113,0.1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div
          className={`space-y-6 transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
          style={{
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
          }}
        >
          <p className="text-orange-400 font-semibold text-sm tracking-widest uppercase animate-fade-in">
            PMP® Certified Civil Engineer
          </p>

          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-serif font-bold text-foreground leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-orange-100">
            Ganga Raju <span className="text-orange-400">Vemula</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            15+ years of infrastructure excellence. Specializing in construction management, project leadership, and
            modern architecture across UK and India.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
            <a
              href="#contact"
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 transform hover:scale-105"
            >
              Get in Touch
            </a>
            <a
              href="#projects"
              className="px-8 py-4 border-2 border-orange-400 text-orange-400 font-semibold rounded-xl hover:bg-orange-400/10 transition-all duration-300 hover:shadow-lg hover:shadow-orange-400/30"
            >
              View Work
            </a>
          </div>

          <div className="flex justify-center pt-12">
            <div className="animate-bounce">
              <ChevronDown className="w-8 h-8 text-orange-400" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
