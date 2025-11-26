"use client"

import { MessageCircle } from "lucide-react"

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/923216608258"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all z-40 hover:bg-primary/90"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  )
}
