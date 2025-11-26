import { Zap, Wrench, Target, DollarSign, MessageSquare, Star } from "lucide-react"

const reasons = [
  {
    title: "Fast Turnaround Time",
    description: "Quick delivery without compromising on quality. We understand your deadlines.",
    icon: Zap,
  },
  {
    title: "Professional-Grade Tools",
    description: "Adobe Premiere, After Effects, DaVinci Resolve. Industry-standard software.",
    icon: Wrench,
  },
  {
    title: "Personalized Storytelling",
    description: "Each project is unique. We tailor our approach to match your vision.",
    icon: Target,
  },
  {
    title: "Affordable & Transparent",
    description: "Clear pricing with no hidden fees. Value for your investment.",
    icon: DollarSign,
  },
  {
    title: "Smooth Communication",
    description: "Regular updates and easy collaboration throughout the project.",
    icon: MessageSquare,
  },
  {
    title: "Creative Excellence",
    description: "Passion for storytelling and attention to every detail.",
    icon: Star,
  },
]

export default function WhyChoose() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Why Choose Clypse</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We're committed to delivering exceptional results that exceed expectations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon
            return (
              <div
                key={index}
                className="flex gap-4 p-6 bg-card border border-secondary rounded-lg hover:border-primary transition-all duration-300 group shadow-md hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <IconComponent className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
