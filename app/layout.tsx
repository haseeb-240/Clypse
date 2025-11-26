import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Clypse — Professional Video Editing Agency",
  description:
    "Transform your raw footage into cinematic visuals. Contact Clypse today via WhatsApp or email for high-quality video editing services.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const observer = new MutationObserver(() => {
                  const v0Popup = document.querySelector('[data-v0-popup], [class*="v0"], [id*="v0"]');
                  if (v0Popup) {
                    v0Popup.remove();
                  }
                });
                observer.observe(document.body, { childList: true, subtree: true });
                setTimeout(() => observer.disconnect(), 5000);
              })();
            `,
          }}
        />
      </body>
    </html>
  )
}
