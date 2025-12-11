"use client"

import { useEffect, useState } from "react"

export default function ProjectShowcase() {
  const [activeTab, setActiveTab] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const showcases = [
    {
      title: "Kaleshwaram Lift Irrigation Project",
      location: "Hyderabad, India",
      description:
        "One of India's largest lift irrigation schemes featuring pump houses, canals, and distribution systems. Delivered on time and within budget with advanced digital monitoring.",
      highlights: ["Pump House Design", "Canal Infrastructure", "Digital Monitoring", "Quality Audits"],
      image: "/large-irrigation-project-infrastructure-engineerin.jpg",
    },
    {
      title: "Victorian Heritage Restoration",
      location: "Nottingham, UK",
      description:
        "Comprehensive restoration of Grade II listed Victorian architecture maintaining authentic design while incorporating modern utilities and safety systems.",
      highlights: ["Heritage Conservation", "Structural Analysis", "Modern Integration", "BIS Compliance"],
      image: "/victorian-era-building-restoration-brick-architect.jpg",
    },
    {
      title: "Mission Kakatiya Tank Restoration",
      location: "Telangana, India",
      description:
        "Large-scale irrigation tank restoration and strengthening project including desilting, bund rehabilitation, and sluice gate upgrades.",
      highlights: ["Tank Desilting", "Bund Strengthening", "Sluice Rehabilitation", "Water Storage Capacity"],
      image: "/water-tank-restoration-india-rural-infrastructure.jpg",
    },
  ]

  return (
    <section id="showcase" className="py-24 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-4">Featured Projects</p>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">Project Highlights</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            In-depth exploration of significant architectural and infrastructure projects.
          </p>
        </div>

        {/* Tabs */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-1000 delay-200 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          {showcases.map((showcase, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2 rounded text-sm font-semibold transition-all duration-300 ${
                activeTab === idx ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
              }`}
            >
              {showcase.title.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Showcase Content */}
        <div
          className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 delay-300 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          {/* Image */}
          <div className="overflow-hidden rounded-lg h-96 md:h-full">
            <img
              src={showcases[activeTab].image || "/placeholder.svg"}
              alt={showcases[activeTab].title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-2">
                {showcases[activeTab].location}
              </p>
              <h3 className="text-3xl font-serif font-bold text-foreground mb-4">{showcases[activeTab].title}</h3>
              <p className="text-muted-foreground leading-relaxed">{showcases[activeTab].description}</p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {showcases[activeTab].highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex-shrink-0 flex items-center justify-center mt-1">
                    <span className="text-primary-foreground text-xs font-bold">✓</span>
                  </div>
                  <span className="text-sm text-foreground font-medium">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
