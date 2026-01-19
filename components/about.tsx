"use client"

import { useEffect, useState } from "react"

const strengths = [
  { icon: "🎯", title: "Autonome", description: "Capacité à travailler en autonomie avec responsabilité et rigueur" },
  { icon: "🤝", title: "Collaborative", description: "Facilité à communiquer avec des clients ou des équipes" },
  { icon: "⏰", title: "Ponctuelle", description: "Respectueuse des délais et des engagements" },
  { icon: "📊", title: "Rigoureuse", description: "Attention au détail et à la qualité des résultats" },
]

export function About() {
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

    const element = document.getElementById("about")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-20 bg-card relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              À propos<span className="text-primary"> de moi</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Je suis une étudiante en Master I Agro-Management à ESSA AGRO, avec une formation solide en sciences agronomiques et management de projet. Mon parcours m'a permis de développer une expertise dans la gestion administrative, le suivi de production et l'encadrement d'équipes.
            </p>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Ayant travaillé sur des projets de développement durable et d'agroécologie, je suis motivée par l'impact social et environnemental de mes actions. Je recherche une alternance pour renforcer mes compétences professionnelles et m'investir au sein d'une structure engagée.
            </p>

            <div className="flex gap-3 flex-wrap">
              {["Français", "Anglais", "Malgache"].map((lang) => (
                <span key={lang} className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium">
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Right side - Strengths */}
          <div className={`grid grid-cols-1 gap-4 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            {strengths.map((strength, index) => (
              <div
                key={strength.title}
                className="p-6 bg-background rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 transform hover:scale-105 animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl mb-2">{strength.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-2">{strength.title}</h3>
                <p className="text-muted-foreground text-sm">{strength.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
