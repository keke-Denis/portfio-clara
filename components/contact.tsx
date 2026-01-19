"use client"

import React from "react"

import { useEffect, useState } from "react"
import { Mail, Phone, MapPin, Linkedin, Send } from "lucide-react"

export function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById("contact")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", email: "", message: "" })
    }, 3000)
  }

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center animate-fadeInUp">
          Rentrez en<span className="text-primary"> contact</span>
        </h2>

        <div className={`grid md:grid-cols-2 gap-12 transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          {/* Contact Info */}
          <div className="space-y-6 animate-slideInLeft">
            <h3 className="text-2xl font-bold text-foreground mb-8">Informations de contact</h3>

            <a
              href="mailto:rafandroanaclara@gmail.com"
              className="flex items-center gap-4 p-4 rounded-lg hover:bg-card transition-colors duration-300 group"
            >
              <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors duration-300">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-foreground font-semibold">rafandroanaclara@gmail.com</p>
              </div>
            </a>

            <a
              href="tel:+261349528848"
              className="flex items-center gap-4 p-4 rounded-lg hover:bg-card transition-colors duration-300 group"
            >
              <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors duration-300">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Téléphone</p>
                <p className="text-foreground font-semibold">034 95 288 48</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-card transition-colors duration-300 group">
              <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors duration-300">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Localisation</p>
                <p className="text-foreground font-semibold">Antananarivo, Madagascar</p>
              </div>
            </div>

            <a
              href="https://linkedin.com/in/manohintsoa"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg hover:bg-card transition-colors duration-300 group"
            >
              <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors duration-300">
                <Linkedin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">LinkedIn</p>
                <p className="text-foreground font-semibold">linkedin.com/in/manohintsoa</p>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 animate-slideInRight"
          >
            {submitted && (
              <div className="p-4 bg-primary/20 border border-primary text-primary rounded-lg text-center animate-fadeIn">
                ✓ Message envoyé avec succès!
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                Nom
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 text-foreground placeholder-muted-foreground"
                placeholder="Votre nom"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 text-foreground placeholder-muted-foreground"
                placeholder="Votre email"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 text-foreground placeholder-muted-foreground resize-none"
                placeholder="Votre message"
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center gap-2 group hover:scale-105 transform"
            >
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              Envoyer
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
