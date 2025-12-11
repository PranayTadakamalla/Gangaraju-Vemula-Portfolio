"use client"

import { useEffect, useRef, useState } from "react"
import { CheckCircle2 } from "lucide-react"

export default function Experience() {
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

  const experiences = [
    {
      role: "Trainee Construction Manager",
      company: "F & A Constructions Ltd",
      period: "Feb 2025 – Jul 2025",
      highlights: ["Project planning & scheduling", "Team coordination", "Quality control (20% improvement)"],
    },
    {
      role: "Senior Engineer / Site In-Charge",
      company: "Kaleshwaram Lift Irrigation Project",
      period: "Major Achievement",
      highlights: [
        "Lift irrigation structures supervision",
        "Budget & contract management",
        "Delivered on time & within budget",
      ],
    },
    {
      role: "Project Engineer / Team Lead",
      company: "Mission Kakatiya – Tank Restoration",
      period: "Key Role",
      highlights: ["Tank restoration & strengthening", "Contractor supervision", "Increased water storage capacity"],
    },
    {
      role: "Structural Design Engineer",
      company: "Kirby Building Systems",
      period: "May 2012 – Jul 2013",
      highlights: ["Steel structure design", "25% project feasibility increase", "95% design issue resolution"],
    },
  ]

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 px-4 bg-gradient-to-b from-slate-900 via-emerald-900/15 to-slate-900 relative overflow-hidden"
    >
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400/8 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-400/8 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-16">
          <div
            className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
            style={{
              transform: isVisible ? "translateY(0)" : "translateY(40px)",
            }}
          >
            <p className="text-emerald-400 font-semibold text-sm tracking-widest uppercase">Career Journey</p>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-emerald-100 mt-2">
              Professional Experience
            </h2>
          </div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`p-6 md:p-8 border-2 rounded-xl bg-slate-800/40 hover:bg-slate-800/60 hover:border-emerald-400 transition-all duration-500 hover:shadow-xl hover:shadow-emerald-400/20 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{
                borderColor: isVisible ? "rgb(52, 211, 153, 0.3)" : "rgb(100, 116, 139, 0.2)",
                transform: isVisible ? "translateX(0) translateY(0)" : "translateX(-30px) translateY(20px)",
                animationDelay: `${index * 120}ms`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)"
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(52, 211, 153, 0.3)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = ""
              }}
            >
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
                  <p className="text-emerald-300 text-sm font-medium">{exp.company}</p>
                  <p className="text-slate-400 text-sm">{exp.period}</p>
                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
