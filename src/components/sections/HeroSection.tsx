"use client"

import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const sectionRef   = useRef<HTMLElement>(null)
  const videoBgRef   = useRef<HTMLVideoElement>(null)  // ambient bg — stays
  const videoFgRef   = useRef<HTMLVideoElement>(null)  // dashboard frame video
  const [videoReady, setVideoReady] = useState(false)
  const [fgReady,    setFgReady]    = useState(false)

  useEffect(() => {
    [videoBgRef, videoFgRef].forEach(ref => {
      ref.current?.play().catch(() => {})
    })
    return () => {
      videoBgRef.current?.pause()
      videoFgRef.current?.pause()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >

      {/* ── Background Stack — untouched ─────────────────────────────── */}
      <div className="absolute inset-0 z-0">

        <Image
          src="/hero11.png"
          alt=""
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-center"
          aria-hidden="true"
        />

        <video
          ref={videoBgRef}
          className={cn(
            "absolute inset-0 w-full h-full object-cover object-center",
            "[filter:grayscale(14%)]",
            "transition-opacity duration-[1400ms] ease-in-out",
            videoReady ? "opacity-100" : "opacity-0"
          )}
          autoPlay muted loop playsInline preload="auto"
          poster="/hero11.png"
          onCanPlayThrough={() => setVideoReady(true)}
          aria-hidden="true"
        >
          <source src="/hero-bg.webm" type="video/webm" />
          <source src="/hero.mp4"     type="video/mp4"  />
        </video>

        <div className="absolute inset-0 bg-neutral-400/[0.06] mix-blend-color" aria-hidden="true" />

        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_20%,rgba(3,3,3,0.72)_65%,rgba(3,3,3,0.96)_100%)]"
          aria-hidden="true"
        />

        <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-[#030303] to-transparent"    aria-hidden="true" />
        <div className="absolute bottom-0 inset-x-0 h-56 bg-gradient-to-t from-[#030303] to-transparent" aria-hidden="true" />
      </div>

      {/* ── Content column ───────────────────────────────────────────────
          Stack:
            ① H1 headline (above screen)
            ② Dashboard screen mockup (video inside)
            ③ Sub-copy + CTA row (below screen)
      ─────────────────────────────────────────────────────────────── */}
      <div className="relative z-10 w-full flex flex-col items-center text-center px-4 sm:px-6 select-none">

     
        {/* ② Dashboard Screen Mockup ─────────────────────────────────────
            Anatomy:
            ┌──────────────────────────────────────────┐
            │  Chrome bar — 3 dots + URL strip          │  ← app frame feel
            ├──────────────────────────────────────────┤
            │                                          │
            │          [video / poster]                │  ← 16:9 ratio
            │                                          │
            └──────────────────────────────────────────┘
            Outer wrapper: perspective tilt for depth (subtle, not gimmicky).
            Border: white/[0.12] sharp rectangle.
            Glow: a soft white under-shadow so it reads as a lit screen.
            No rounding anywhere.
        ────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          animate={{ opacity: 1, y: 0,  scale: 1     }}
          transition={{ duration: 1.1, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          // Perspective wrapper — slight forward tilt for depth
          style={{ perspective: "1200px" }}
          className="w-full max-w-[880px] mx-auto mb-10 sm:mb-12"
        >
          <div
            // Very subtle upward tilt — feels like a screen on a desk
            style={{ transform: "rotateX(3deg)" }}
            className={cn(
              "w-full rounded-none",
              "border border-white/[0.12]",
              // Lit-screen ambient: white glow bottom, dark shadow top edge
              "shadow-[0_32px_80px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.04),0_8px_32px_rgba(255,255,255,0.04)]",
              "overflow-hidden",
            )}
          >
            {/* Chrome bar — minimal app frame */}
            <div
              className={cn(
                "flex items-center gap-0",
                "h-7 sm:h-8",
                "bg-[#111111] border-b border-white/[0.07]",
                "px-3 sm:px-4",
              )}
            >
              {/* Traffic lights — 3 dots, brand-stripped to greyscale */}
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-white/[0.12]" />
                <span className="w-2 h-2 rounded-full bg-white/[0.12]" />
                <span className="w-2 h-2 rounded-full bg-white/[0.12]" />
              </div>

              {/* Fake URL / tab strip */}
              <div
                className={cn(
                  "flex-1 mx-4",
                  "h-4 sm:h-[18px]",
                  "bg-white/[0.05] border border-white/[0.06]",
                  "flex items-center px-2",
                )}
              >
                <span className="font-mono text-[9px] text-white/20 tracking-[0.05em] truncate">
                  aixrobo.ai / dashboard
                </span>
              </div>

              {/* Right chrome filler */}
              <div className="w-8 shrink-0" />
            </div>

            {/* Video pane — 16:9 */}
            <div className="relative w-full aspect-video bg-[#0a0a0a]">
              {/* Poster fallback while video loads */}
              <Image
                src="/hero11.png"
                alt="AIxRobo dashboard preview"
                fill
                quality={90}
                sizes="(max-width: 880px) 100vw, 880px"
                className={cn(
                  "object-cover object-top",
                  "transition-opacity duration-700",
                  fgReady ? "opacity-0" : "opacity-100"
                )}
                aria-hidden="true"
              />

              <video
                ref={videoFgRef}
                className={cn(
                  "absolute inset-0 w-full h-full object-cover object-top",
                  "transition-opacity duration-700 ease-in-out",
                  fgReady ? "opacity-100" : "opacity-0"
                )}
                autoPlay muted loop playsInline preload="auto"
                poster="/hero11.png"
                onCanPlayThrough={() => setFgReady(true)}
              >
                <source src="/hero-bg.webm" type="video/webm" />
                <source src="/hero.mp4"     type="video/mp4"  />
              </video>

              {/* Inner vignette so screen edges bleed into dark border */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, transparent 18%, transparent 80%, rgba(0,0,0,0.35) 100%)",
                }}
                aria-hidden="true"
              />
            </div>
          </div>
        </motion.div>

      
   {/* ① H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0  }}
          transition={{ duration: 1.0, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "font-sans font-bold",
            "text-[clamp(2.6rem,6.5vw,6.5rem)]",
            "leading-[0.95] tracking-[-0.04em]",
            "text-white",
            "mb-8 sm:mb-10",
            "max-w-3xl mx-auto"
          )}
        >
          AI-Powered
          <br />
          <span className="font-light text-white/22">Dashboards.</span>
        </motion.h1>


      </div>

      {/* ── Scroll indicator ─────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5"
        aria-hidden="true"
      >
        <div className="relative w-px h-12 overflow-hidden bg-white/[0.08]">
          <motion.div
            className="absolute top-0 left-0 right-0 bg-gradient-to-b from-transparent via-white/40 to-transparent"
            style={{ height: "45%" }}
            animate={{ y: ["-100%", "280%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-white/15">
          Scroll
        </span>
      </motion.div>

    </section>
  )
}