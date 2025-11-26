import { CheckCircle } from "lucide-react"

export default function About() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/20 to-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">About Clypse</h2>
          <div className="w-16 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-lg blur-xl" />
            <div className="relative bg-card p-8 rounded-lg border border-secondary shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-6xl font-bold text-primary/20 mb-4">✎</div>
              <p className="text-lg leading-relaxed text-muted-foreground">
                At Clypse, we transform your raw footage into cinematic stories that engage and inspire. From YouTube
                creators to businesses, we deliver edits that make your vision stand out. Our team focuses on emotion,
                detail, and storytelling in every frame.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 p-4 rounded-lg hover:bg-secondary/30 transition-colors">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Creative Excellence</h3>
                <p className="text-muted-foreground">Every project is treated as a unique story waiting to be told.</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-lg hover:bg-secondary/30 transition-colors">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Fast Turnaround</h3>
                <p className="text-muted-foreground">Quick delivery without compromising on quality.</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-lg hover:bg-secondary/30 transition-colors">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Personalized Approach</h3>
                <p className="text-muted-foreground">Tailored solutions for each client's unique needs.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
