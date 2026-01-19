"use client"

import { useEffect, useState } from "react"

const skillCategories = [
  {
    category: "Gestion & Management",
    skills: ["Gestion du temps", "Capacités d'organisation", "Management de projet", "Suivi de production"],
  },
  {
    category: "Domaines d'expertise",
    skills: ["Sciences agronomiques", "Agroécologie", "Développement durable", "Gestion administrative"],
  },
  {
    category: "Compétences Personnelles",
    skills: ["Communication", "Autonomie", "Collaboration", "Rigueur", "Responsabilité"],
  },
  {
    category: "Logiciels & Outils",
    skills: ["Pack Office", "QGIS", "Odoo", "Sage 100", "RStudio", "Canva", "CapCut", "STATA", "ClickUp"],
  },
]

export function Skills() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById("skills")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="py-20 bg-card relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center animate-fadeInUp">
          Mes<span className="text-primary"> Compétences</span>
        </h2>

        <div className={`grid md:grid-cols-2 gap-8 transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.category}
              className="p-8 bg-background rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-fadeInUp"
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <span className="w-8 h-8 bg-primary text-primary-foreground rounded-lg flex items-center justify-center text-sm font-bold">
                  {categoryIndex + 1}
                </span>
                {category.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-primary/10 text-primary rounded-full font-medium text-sm hover:bg-primary/20 transition-colors duration-300 cursor-default border border-primary/30 hover:border-primary/60"
                    style={{
                      animation: `fadeIn 0.5s ease-out ${0.15 + skillIndex * 0.05}s backwards`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
