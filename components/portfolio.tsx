"use client"

import { useState, useRef, useEffect } from "react"
import { X } from "lucide-react"

const portfolioItems = [
  {
    title: "Online Course Module",
    category: "Educational",
    videoUrl: "https://www.youtube.com/embed/H4dHpjdGpWk?autoplay=1&mute=1",
  },
  {
    title: "E-Learning Content Series",
    category: "Educational",
    videoUrl: "https://www.youtube.com/embed/ceTHNKGeZXc?autoplay=1&mute=1",
  },
  {
    title: "Student Engagement Video",
    category: "Educational",
    videoUrl: "https://www.youtube.com/embed/RLrV1zhl0fs?autoplay=1&mute=1",
  },
  {
    title: "Course Introduction",
    category: "Educational",
    videoUrl: "https://www.youtube.com/embed/UJDVGldMbio?autoplay=1&mute=1",
  },
  {
    title: "Learning Platform Content",
    category: "Educational",
    videoUrl: "https://www.youtube.com/embed/-5zOEuMTPTo?autoplay=1&mute=1",
  },
  {
    title: "Educational Explainer Video",
    category: "Educational",
    videoUrl: "https://www.youtube.com/embed/Ym-HQ60I2m8?autoplay=1&mute=1",
  },
]

const shortFormVideos = [
  {
    videoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1BEazsqdrJHvszmlFcMjMAPnBk-y5RLhe94VM47KQS055685mDkhHDFVk.mp4",
  },
  {
    videoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/78LXzDHbDzpbwlrWrpm2jx8nXo-iONFFOky4T1Lfacbum4ogwUlm5jKKk.mp4",
  },
  {
    videoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yrJocGR2TXZTocFQadxeFCzEHuo-eNyBeA5mShc6Zhmu4JPDomkP9Msoh5.mp4",
  },
  {
    videoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/wumXY8ISCtNQEhXYszoFDbYYpKo-Zpa6YJnpSikyTsHOQ9YciGm7JGHScb.mp4",
  },
  {
    videoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kXJW3Z2hIMnCze1mGzb6nh0AD4s-udyJJ3pUT69lLixVBaPkT8YkliK56x.mp4",
  },
  {
    videoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Wadoud%27s%20Portfolio%20-%20A%20professional%20Graphic%20Designer%20%26%20Video%20Editor_4-kvGa7i7EhSVnIHLVx46AN6Oz9QvjaG.mp4",
  },
  {
    videoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Wadoud%27s%20Portfolio%20-%20A%20professional%20Graphic%20Designer%20%26%20Video%20Editor_3-rn1cZSmvzynkijrxKBp0HfzHED6cvC.mp4",
  },
  {
    videoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Wadoud%27s%20Portfolio%20-%20A%20professional%20Graphic%20Designer%20%26%20Video%20Editor_2-L0Cg58OrkcBcABvMJAbHBVObGrPkaT.mp4",
  },
  {
    videoUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Wadoud%27s%20Portfolio%20-%20A%20professional%20Graphic%20Designer%20%26%20Video%20Editor_2%2810%29-SB24ebL48qSxLslMknKdXwarvynGMH.mp4",
  },
]

export default function Portfolio() {
  const [selectedVideo, setSelectedVideo] = useState<(typeof portfolioItems)[0] | null>(null)
  const [selectedShortForm, setSelectedShortForm] = useState<(typeof shortFormVideos)[0] | null>(null)
  const [visibleVideos, setVisibleVideos] = useState<Set<number>>(new Set())
  const videoRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"))
            setVisibleVideos((prev) => new Set(prev).add(index))
          }
        })
      },
      { rootMargin: "100px" },
    )

    videoRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section id="portfolio" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">See the Difference</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4" />
          <p className="text-muted-foreground text-base sm:text-lg px-4">Watch Our Educational Video Editing Work</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedVideo(item)}
              className="group relative overflow-hidden rounded-lg cursor-pointer bg-card border border-secondary hover:border-primary transition-all duration-300"
            >
              <div className="relative h-56 sm:h-64 overflow-hidden bg-black">
                <iframe
                  src={item.videoUrl}
                  title={item.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ pointerEvents: "none" }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-primary font-semibold mb-1">{item.category}</p>
                <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 sm:mt-24 lg:mt-32">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-block mb-4">
              <span className="text-primary text-xs sm:text-sm font-semibold tracking-widest uppercase">
                Featured Work
              </span>
            </div>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance px-4">Short-Form Showcase</h3>
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto mb-6" />
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto px-4">
              Discover our latest short-form video edits showcasing cutting-edge techniques
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-6xl mx-auto">
            {shortFormVideos.map((video, index) => (
              <div
                key={index}
                ref={(el) => {
                  videoRefs.current[index] = el
                }}
                data-index={index}
                onClick={() => setSelectedShortForm(video)}
                className="group relative overflow-hidden rounded-xl cursor-pointer bg-black border border-secondary/30 hover:border-primary/60 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] md:w-[calc(25%-0.5rem)] lg:w-[calc(16.666%-0.5rem)]"
                style={{ aspectRatio: "9/16" }}
              >
                {visibleVideos.has(index) ? (
                  <video className="w-full h-full object-cover" autoPlay loop muted playsInline preload="metadata">
                    <source src={video.videoUrl} type="video/mp4" />
                  </video>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-secondary/30 to-secondary/10 flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <svg className="w-6 h-6 text-primary-foreground ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-10 sm:-top-12 right-0 text-foreground hover:text-primary transition-colors"
            >
              <X size={28} className="sm:w-8 sm:h-8" />
            </button>
            <div className="relative w-full pt-[56.25%] bg-black rounded-lg overflow-hidden">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={selectedVideo.videoUrl}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {selectedShortForm && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="relative w-full max-w-sm">
            <button
              onClick={() => setSelectedShortForm(null)}
              className="absolute -top-10 sm:-top-12 right-0 text-foreground hover:text-primary transition-colors"
            >
              <X size={28} className="sm:w-8 sm:h-8" />
            </button>
            <div className="relative w-full bg-black rounded-lg overflow-hidden" style={{ aspectRatio: "9/16" }}>
              <video className="w-full h-full object-cover" autoPlay loop muted playsInline preload="metadata">
                <source src={selectedShortForm.videoUrl} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
