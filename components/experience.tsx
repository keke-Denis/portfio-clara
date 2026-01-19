"use client"

import { useEffect, useState } from "react"
import { Briefcase, Calendar } from "lucide-react"

const experiences = [
  {
    title: "Assistante technique et administrative",
    company: "Tozzigreen Madagascar",
    period: "Depuis Septembre 2025",
    current: true,
    description: [
      "Établissement des divers documents administratifs : facture, bon de livraison, note de frais",
      "Suivi et contrôle de production des épices et d'huiles essentielles à chaque commande",
      "Préparation des documents ministériels : diverses autorisations, agréments",
      "Suivi des activités des commerciaux : rapport vente, versement, rapport des prospections",
      "Suivi des stocks des produits : légumes, huiles essentielles, épices à Tana",
    ]
  },
  {
    title: "Stagiaire en marketing",
    company: "E-vtc by Esanandro",
    period: "Avril à Juillet 2025",
    description: [
      "Participation aux actions marketing : publicité en ligne, emailing",
      "Suivi des performances et analyses des résultats KPI",
      "Réalisation d'une veille concurrentielle et identification des clients potentiels sur terrain",
    ]
  },
  {
    title: "Stage de fin d'études",
    company: "AMADESE MAHAJANGA II",
    period: "Mars à Avril 2025",
    description: [
      "Assistance technique sur site",
      "Encadrement et formation des femmes sur terrain",
      "Suivi et évaluation des actions du projet",
    ]
  },
  {
    title: "Stage technicien",
    company: "AIM Marovoay",
    period: "Septembre à Octobre 2023",
    description: [
      "Vulgarisation des paysans bénéficiaires du projet et suivi sur la pratique agroécologique",
      "Encadrement par le fait technique des paysans",
      "Réalisation d'une animation et formation paysanne sur l'agroécologie",
    ]
  },
]

export function Experience() {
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

    const element = document.getElementById("experience")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="py-20 bg-background relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4">
        <div className={`transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            Mon<span className="text-primary"> Expérience</span>
          </h2>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-secondary to-primary"></div>

            {/* Experiences */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={exp.title}
                  className={`animate-fadeInUp transition-all duration-1000`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className={`md:grid md:grid-cols-2 md:gap-8 ${index % 2 === 1 ? "md:direction-rtl" : ""}`}>
                    {/* Content */}
                    <div className={`md:text-right mb-4 md:mb-0 ${index % 2 === 1 ? "md:order-2" : ""}`}>
                      <div className="p-6 bg-card rounded-xl border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                        <div className="flex items-center gap-2 mb-2 justify-start md:justify-end">
                          <Briefcase className="w-5 h-5 text-primary" />
                          <h3 className="text-xl font-bold text-foreground">{exp.title}</h3>
                          {exp.current && (
                            <span className="ml-auto md:ml-0 px-2 py-1 bg-primary/20 text-primary text-xs font-semibold rounded">Actuel</span>
                          )}
                        </div>
                        
                        <p className="text-primary font-semibold mb-2">{exp.company}</p>
                        
                        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4 justify-start md:justify-end">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>

                        <ul className="space-y-2 text-muted-foreground text-sm">
                          {exp.description.map((item, i) => (
                            <li key={i} className="flex gap-2 text-left md:text-right">
                              <span className="text-primary flex-shrink-0">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Timeline dot */}
                    <div className="hidden md:flex justify-center">
                      <div className="w-4 h-4 bg-primary rounded-full border-4 border-background absolute left-1/2 transform -translate-x-1/2 mt-6 md:mt-8"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
