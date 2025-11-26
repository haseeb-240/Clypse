"use client"

import { useState } from "react"
import { Film, Zap, Palette, Music, Smartphone, Sparkles } from "lucide-react"

const services = [
  {
    title: "YouTube Video Editing",
    description: "Clean, engaging content for creators that keeps viewers hooked.",
    icon: Film,
  },
  {
    title: "Commercial & Ad Editing",
    description: "Compelling visuals for brands that drive conversions.",
    icon: Zap,
  },
  {
    title: "Music Video Editing",
    description: "Cinematic color grading and rhythm-based cuts.",
    icon: Music,
  },
  {
    title: "Reel & Short-Form Editing",
    description: "Fast, trendy, and engaging edits for social media.",
    icon: Smartphone,
  },
  {
    title: "Color Grading & Sound Design",
    description: "Professional finishing touches that elevate your content.",
    icon: Palette,
  },
  {
    title: "Motion Graphics & Transitions",
    description: "Custom animations and effects that wow your audience.",
    icon: Sparkles,
  },
]

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section
      id="services"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Our Services</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4" />
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto px-4">
            Comprehensive video editing solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative bg-card border border-secondary rounded-lg p-6 sm:p-8 transition-all duration-300 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                    <IconComponent className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </div>

                <div className="absolute bottom-0 left-0 h-1 bg-primary w-0 group-hover:w-full transition-all duration-300 rounded-full" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
