"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"

interface Project {
  id: number
  title: string
  category: "victorian" | "modern" | "traditional" | "infrastructure"
  location: string
  image: string
  year: number
}

const projects: Project[] = [
  {
    id: 1,
    title: "Victorian Heritage Restoration",
    category: "victorian",
    location: "Nottingham, UK",
    image: "/victorian-mansion-uk-architecture.jpg",
    year: 2024,
  },
  {
    id: 2,
    title: "Modern Office Complex",
    category: "modern",
    location: "London, UK",
    image: "/modern-glass-office-building-architecture.jpg",
    year: 2024,
  },
  {
    id: 3,
    title: "Heritage Temple Complex",
    category: "traditional",
    location: "Telangana, India",
    image: "/traditional-temple-india-architecture.jpg",
    year: 2023,
  },
  {
    id: 4,
    title: "Lift Irrigation Structure",
    category: "infrastructure",
    location: "Hyderabad, India",
    image: "/irrigation-dam-water-infrastructure.jpg",
    year: 2023,
  },
  {
    id: 5,
    title: "Contemporary Residential",
    category: "modern",
    location: "Manchester, UK",
    image: "/modern-residential-building-contemporary-design.jpg",
    year: 2024,
  },
  {
    id: 6,
    title: "Tank Restoration Project",
    category: "infrastructure",
    location: "Karnataka, India",
    image: "/water-tank-restoration-rural-india.jpg",
    year: 2023,
  },
  {
    id: 7,
    title: "Historic Brick Building",
    category: "victorian",
    location: "Manchester, UK",
    image: "/brick-victorian-era-building-uk.jpg",
    year: 2022,
  },
  {
    id: 8,
    title: "Modern Urban Development",
    category: "modern",
    location: "Bangalore, India",
    image: "/modern-urban-development-skyline-india.jpg",
    year: 2024,
  },
]

export default function Gallery() {
  const [filter, setFilter] = useState<string>("all")
  const [filteredProjects, setFilteredProjects] = useState(projects)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (filter === "all") {
      setFilteredProjects(projects)
    } else {
      setFilteredProjects(projects.filter((p) => p.category === filter))
    }
  }, [filter])

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "victorian", label: "Victorian" },
    { id: "modern", label: "Modern" },
    { id: "traditional", label: "Traditional" },
    { id: "infrastructure", label: "Infrastructure" },
  ]

  return (
    <section id="gallery" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-4">Portfolio</p>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">Architectural Excellence</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A curated collection of projects spanning Victorian heritage, modern innovation, and infrastructure
            development.
          </p>
        </div>

        {/* Filter Buttons */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-16 transition-all duration-1000 delay-200 ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-2 rounded text-sm font-medium transition-all duration-300 ${
                filter === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-foreground hover:border-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProjects.map((project, idx) => (
            <Card
              key={project.id}
              className={`group overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-500 ${
                isLoaded ? "animate-scale-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden h-64 bg-muted">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4">
                  <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-2">{project.location}</p>
                  <h3 className="text-sm font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span className="capitalize">{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
