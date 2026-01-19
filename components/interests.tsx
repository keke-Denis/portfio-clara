"use client"

import { useEffect, useState } from "react"

const interests = [
  { emoji: "📚", title: "Lecture", description: "Passionnée de lecture pour élargir mes connaissances" },
  { emoji: "🥋", title: "Karaté", description: "Pratiquante de karaté pour la discipline et la confiance" },
  { emoji: "🧶", title: "Crochet", description: "Créative en tricotage et crochet" },
]

export function Interests() {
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

    const element = document.getElementById("interests")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="interests" className="py-20 bg-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center animate-fadeInUp">
          Mes<span className="text-primary"> Passions</span>
        </h2>

        <div className={`grid md:grid-cols-3 gap-8 transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          {interests.map((interest, index) => (
            <div
              key={interest.title}
              className="group p-8 bg-background rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 text-center hover:scale-105 transform cursor-default animate-fadeInUp"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">
                {interest.emoji}
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{interest.title}</h3>
              <p className="text-muted-foreground">{interest.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
