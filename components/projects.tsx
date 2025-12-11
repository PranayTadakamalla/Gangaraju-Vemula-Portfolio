"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, Award, TrendingUp } from "lucide-react"

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      title: "Kaleshwaram Lift Irrigation Project",
      location: "India",
      category: "Mega Infrastructure",
      description: "One of India's largest lift irrigation schemes",
      achievements: ["Pump houses design", "Canal systems", "On-time delivery"],
      icon: TrendingUp,
    },
    {
      title: "Mission Kakatiya Tank Restoration",
      location: "Telangana, India",
      category: "Heritage Restoration",
      description: "Large-scale water tank restoration & strengthening",
      achievements: ["Tank strengthening", "Desilting operations", "Capacity increase"],
      icon: Award,
    },
    {
      title: "Check Dam Construction Projects",
      location: "India",
      category: "Water Management",
      description: "Multiple check dam projects across small rivers",
      achievements: ["Groundwater recharge", "Irrigation coverage", "Rural development"],
      icon: MapPin,
    },
    {
      title: "UK Modern Architecture Design",
      location: "United Kingdom",
      category: "Contemporary Design",
      description: "Modern architectural structures in UK landscape",
      achievements: ["Design excellence", "Structural innovation", "Sustainability focus"],
      icon: Award,
    },
  ]

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 px-4 bg-gradient-to-b from-slate-900 via-purple-900/15 to-slate-900 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-400/8 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-400/8 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-16">
          <div
            className={`text-center transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
            style={{
              transform: isVisible ? "scale(1)" : "scale(0.8)",
            }}
          >
            <p className="text-purple-300 font-semibold text-sm tracking-widest uppercase">Portfolio</p>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-100 mt-2">
              Featured Projects
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <div
                key={index}
                className={`group relative p-8 border-2 rounded-lg bg-slate-800/30 hover:bg-slate-800/50 hover:border-purple-400 transition-all duration-500 overflow-hidden ${
                  isVisible ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  borderColor: isVisible ? "rgb(192, 132, 250, 0.3)" : "rgb(100, 116, 139, 0.2)",
                  transform: isVisible ? "translateY(0) skewY(0)" : "translateY(40px) skewY(-2deg)",
                  animationDelay: `${index * 150}ms`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-12px)"
                  e.currentTarget.style.boxShadow = "0 30px 50px rgba(192, 132, 250, 0.3)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)"
                  e.currentTarget.style.boxShadow = ""
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <Icon className="w-8 h-8 text-purple-300" />
                    <span className="text-xs font-semibold text-purple-300 bg-purple-400/15 px-3 py-1 rounded-full border border-purple-400/30">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold text-white mb-2">{project.title}</h3>
                  <p className="text-sm text-purple-300 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> {project.location}
                  </p>
                  <p className="text-slate-300 mb-6">{project.description}</p>

                  <div className="space-y-2">
                    {project.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
                        <span className="w-1 h-1 rounded-full bg-purple-400" />
                        {achievement}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-16 text-center">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
            style={{
              transform: isVisible ? "translateY(0)" : "translateY(20px)",
            }}
          >
            <p className="text-slate-300 mb-4">Interested in collaborating on your next project?</p>
            <a
              href="#contact"
              className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
            >
              Start a Conversation
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
