"use client"

import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-2">
              Clara<span className="text-primary">.</span>
            </h3>
            <p className="text-muted-foreground">
              Étudiante en Master Agro-Management, passionnée par le développement durable et l'innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#about" className="hover:text-primary transition-colors duration-300">
                  À propos
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-primary transition-colors duration-300">
                  Expérience
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-primary transition-colors duration-300">
                  Compétences
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connectez-vous</h4>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com/in/manohintsoa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary hover:bg-primary/30 transition-colors duration-300"
                title="LinkedIn"
              >
                in
              </a>
              <a
                href="mailto:rafandroanaclara@gmail.com"
                className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary hover:bg-primary/30 transition-colors duration-300"
                title="Email"
              >
                @
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between text-muted-foreground text-sm">
          <p>© 2025 Clara Manohintsoa. Tous droits réservés.</p>
          <div className="flex items-center gap-1 mt-4 md:mt-0">
            Créé avec <Heart className="w-4 h-4 text-primary" /> et passion
          </div>
        </div>
      </div>
    </footer>
  )
}
