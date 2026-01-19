"use client"

import { useState, useEffect } from "react"
import { ChevronDown, Download } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden px-4 py-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-32 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left side - Text */}
          <div className={`transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fadeInUp tracking-tight">
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">Clara</span>
              <span className="text-foreground"> Manohintsoa</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
              Master en Agro-Management
            </p>

            <p className="text-base md:text-lg text-muted-foreground mb-12 animate-fadeInUp leading-relaxed" style={{ animationDelay: "0.4s" }}>
              Étudiante dynamique et rigoureuse en Master I Agro-Management, passionnée par la gestion administrative, le management de projet et le développement durable. Autonome, collaborative et ponctuelle.
            </p>

            <div className="flex gap-4 flex-wrap animate-fadeInUp" style={{ animationDelay: "0.6s" }}>
              <button
                onClick={() => {
                  document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
              >
                Voir mon expérience
              </button>
              <a
                href="/CV-Clara-manohintsoa.pdf"
                download
                className="px-8 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-secondary/50 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Télécharger CV
              </a>
              <button
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300"
              >
                Me contacter
              </button>
            </div>
          </div>

          {/* Right side - Image */}
          <div className={`relative h-96 lg:h-[500px] transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`} style={{ animationDelay: "0.3s" }}>
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-primary/30 animate-scaleIn">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"></div>
              <Image
                src="/profil.png"
                alt="Clara Manohintsoa - Portrait professionnel"
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary/50 rounded-full animate-float" style={{ animationDelay: "0.5s" }}></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-secondary/50 rounded-full animate-float" style={{ animationDelay: "1s" }}></div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 animate-float">
        <ChevronDown className="w-6 h-6 text-primary" />
      </div>
    </section>
  )
}
