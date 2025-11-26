"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Mail, MessageCircle, Phone } from "lucide-react"
import { sendContactEmail, getHcaptchaSiteKey } from "@/app/actions/send-email"

declare global {
  interface Window {
    hcaptcha: {
      render: (elementId: string, options: Record<string, unknown>) => string
      reset: (widgetId?: string) => void
      getResponse: (widgetId?: string) => string
    }
  }
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectDetails: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [captchaLoaded, setCaptchaLoaded] = useState(false)
  const captchaRef = useRef<string | null>(null)

  useEffect(() => {
    const initCaptcha = async () => {
      const siteKey = await getHcaptchaSiteKey()

      const script = document.createElement("script")
      script.src = "https://js.hcaptcha.com/1/api.js"
      script.async = true
      script.defer = true
      script.onload = () => {
        setCaptchaLoaded(true)
        if (window.hcaptcha && captchaRef.current === null) {
          captchaRef.current = window.hcaptcha.render("hcaptcha-container", {
            sitekey: siteKey,
            theme: "dark",
          })
        }
      }
      document.body.appendChild(script)
    }

    initCaptcha()

    return () => {
      const script = document.querySelector('script[src="https://js.hcaptcha.com/1/api.js"]')
      if (script) {
        document.body.removeChild(script)
      }
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const captchaToken = window.hcaptcha?.getResponse(captchaRef.current as unknown as number)
    if (!captchaToken) {
      setError("Please complete the CAPTCHA verification")
      setLoading(false)
      return
    }

    const result = await sendContactEmail(formData, captchaToken)

    if (result.success) {
      setSubmitted(true)
      setFormData({ name: "", email: "", projectDetails: "" })
      if (window.hcaptcha) {
        window.hcaptcha.reset(captchaRef.current as unknown as number)
      }
      setTimeout(() => {
        setSubmitted(false)
      }, 3000)
    } else {
      setError(result.error || "Failed to send message. Please try again.")
      if (window.hcaptcha) {
        window.hcaptcha.reset(captchaRef.current as unknown as number)
      }
    }

    setLoading(false)
  }

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 px-4">
            Let's Create Something Amazing Together
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <div className="bg-card border border-secondary rounded-lg p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-xl sm:text-2xl font-semibold mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full px-4 py-2 bg-secondary border border-secondary rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-50"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full px-4 py-2 bg-secondary border border-secondary rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-50"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="projectDetails" className="block text-sm font-medium mb-2">
                  Project Details
                </label>
                <textarea
                  id="projectDetails"
                  name="projectDetails"
                  value={formData.projectDetails}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  rows={4}
                  className="w-full px-4 py-2 bg-secondary border border-secondary rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none disabled:opacity-50"
                  placeholder="Tell us about your project..."
                />
              </div>

              <div className="flex justify-center">
                <div id="hcaptcha-container" />
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={loading || !captchaLoaded}
                className="w-full px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                {loading ? "Sending..." : submitted ? "Message Sent! ✓" : "Send Message"}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Get in Touch</h3>
              <p className="text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
                Have a project in mind? We'd love to hear about it. Reach out through any of these channels.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="https://wa.me/923216608258"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-card border border-secondary rounded-lg hover:border-primary hover:bg-secondary/50 transition-all group shadow-md hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">WhatsApp</p>
                  <p className="text-sm text-muted-foreground">+92 321 6608258</p>
                </div>
              </a>

              <a
                href="mailto:haseebmahboob7865@gmail.com"
                className="flex items-center gap-4 p-4 bg-card border border-secondary rounded-lg hover:border-primary hover:bg-secondary/50 transition-all group shadow-md hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-sm text-muted-foreground">haseebmahboob7865@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+923216608258"
                className="flex items-center gap-4 p-4 bg-card border border-secondary rounded-lg hover:border-primary hover:bg-secondary/50 transition-all group shadow-md hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-sm text-muted-foreground">+92 321 6608258</p>
                </div>
              </a>
            </div>

            <div className="pt-8 border-t border-secondary">
              <p className="text-sm text-muted-foreground">
                Response time: Usually within 24 hours. We're excited to discuss your project!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
