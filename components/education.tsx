"use client"

import { useEffect, useState } from "react"
import { BookOpen, Award } from "lucide-react"

const education = [
  {
    degree: "Master en Agro-Management",
    school: "ESSA AGRO, Ankatso",
    year: "En cours",
    icon: Award,
  },
  {
    degree: "Licence en Sciences Agronomiques",
    school: "EPSA BEVALALA",
    year: "2021-2024",
    icon: BookOpen,
  },
  {
    degree: "Année Préparatoire Scientifique",
    school: "PROGRAMME SESAME",
    year: "2021",
    icon: BookOpen,
  },
]

export function Education() {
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

    const element = document.getElementById("education")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="education" className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center animate-fadeInUp">
          Ma<span className="text-primary"> Formation</span>
        </h2>

        <div className={`space-y-6 transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          {education.map((edu, index) => {
            const Icon = edu.icon
            return (
              <div
                key={edu.degree}
                className="group p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 animate-fadeInUp transform hover:scale-102"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-1">{edu.degree}</h3>
                    <p className="text-primary font-semibold mb-1">{edu.school}</p>
                    <p className="text-muted-foreground text-sm">{edu.year}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
