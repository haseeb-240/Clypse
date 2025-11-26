"use client"

import Image from "next/image"

const testimonials = [
  {
    quote: "Clypse turned our project into something truly cinematic. Professional and fast!",
    author: "Ryan D.",
    role: "Digital Marketer",
    avatar:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/premium_photo-1689977927774-401b12d137d6.jfif-EMmofd2wq2IrjyGYHHEGDlNAmjkzKF.jpeg",
  },
  {
    quote: "The attention to detail and creative approach exceeded our expectations. Highly recommended!",
    author: "Sarah M.",
    role: "Content Creator",
    avatar:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/professional-profile-pictures-1427-x-1920-txfewtw6mcg0y6hk-JMlou305Ji7nAWypd2dg3cMkP3mJOj.jpg",
  },
  {
    quote: "Best investment for our brand. The videos have significantly improved our engagement.",
    author: "Alex K.",
    role: "Business Owner",
    avatar:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/portrait-smiling-african-american-student-600nw-1194497215-xecW79mGKuJYYUP6ID91lfX4GU9f3S.webp",
  },
]

export default function Testimonials() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">What Clients Say</h2>
          <div className="w-16 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border border-secondary rounded-lg p-6 sm:p-8 hover:border-primary transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/30 flex-shrink-0">
                  <Image
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.author}
                    width={56}
                    height={56}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.author}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed italic">"{testimonial.quote}"</p>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-primary text-lg">
                    ★
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
