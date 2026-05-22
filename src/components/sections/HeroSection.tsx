"use client"

import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoReady, setVideoReady] = useState(false)

  /**
   * Manually call .play() so browsers with strict autoplay policies
   * (especially mobile Safari) actually start the video.
   * The video is muted, so this is always allowed.
   */
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.play().catch(() => {
      // Silently swallow — image fallback is already visible
    })

    return () => {
      video.pause()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >

      {/* ── Background Stack ─────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">

        {/*
          Layer 1 — Static Image
          Always present. Serves as:
          • Instant LCP (priority + fill)
          • Seamless poster while video buffers
          • Permanent fallback if video fails / is unsupported
        */}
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

        {/*
          Layer 2 — Background Video
          • preload="auto"  → browser fetches early for fast playback
          • playsInline     → prevents iOS full-screen hijack
          • muted + autoPlay → required pair for autoplay permission
          • loop            → seamless cycle
          • [filter:grayscale(14%)] → subtle desaturation baked on the element
          • opacity transition → fades over the static image once buffered
          Provide both .webm (smaller, better quality) and .mp4 (universal fallback).
        */}
        <video
          ref={videoRef}
          className={cn(
            "absolute inset-0 w-full h-full object-cover object-center",
            "[filter:grayscale(14%)]",
            "transition-opacity duration-[1400ms] ease-in-out",
            videoReady ? "opacity-100" : "opacity-0"
          )}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          // poster keeps the first frame consistent with the static image
          poster="/hero11.png"
          onCanPlayThrough={() => setVideoReady(true)}
          aria-hidden="true"
        >
          {/* WebM first — ~30–40 % smaller at equal quality */}
          <source src="/hero-bg.webm" type="video/webm" />
          {/* MP4 — universal fallback (Safari, older Android) */}
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        {/*
          Layer 3 — Grayscale tint wash
          A near-invisible neutral layer that slightly pulls saturation
          toward grey across both image and video uniformly.
          opacity-[0.08] keeps it nearly invisible — purely atmospheric.
        */}
        <div
          className="absolute inset-0 bg-neutral-400/[0.06] mix-blend-color"
          aria-hidden="true"
        />

        {/* Layer 4 — Radial vignette (Neuralink-style, depth) */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_20%,rgba(3,3,3,0.68)_65%,rgba(3,3,3,0.95)_100%)]"
          aria-hidden="true"
        />

        {/* Layer 5 — Top navbar bleed */}
        <div
          className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-[#030303] to-transparent"
          aria-hidden="true"
        />

        {/* Layer 6 — Bottom section bleed */}
        <div
          className="absolute bottom-0 inset-x-0 h-56 bg-gradient-to-t from-[#030303] to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto select-none">

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "font-display font-semibold",
            "text-[clamp(3.2rem,7.5vw,6.5rem)]",
            "leading-[0.96] tracking-[-0.04em]",
            "text-white",
            "mb-8"
          )}
        >
          AI-Powered
          <br />
          <span className="text-white/25">Dashboards.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "font-body max-w-md",
            "text-[clamp(0.875rem,1.6vw,1rem)]",
            "leading-[1.75] tracking-[0.01em]",
            "text-white/60",
            "mb-14"
          )}
        >
          We build systems that perceive, reason, and act —
          advancing the frontier of autonomous intelligence.
        </motion.p>

      </div>

      {/* ── Scroll indicator ─────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5"
        aria-hidden="true"
      >
        <div className="relative w-px h-12 overflow-hidden bg-white/[0.08] rounded-full">
          <motion.div
            className="absolute top-0 left-0 right-0 bg-gradient-to-b from-transparent via-white/40 to-transparent"
            style={{ height: "45%" }}
            animate={{ y: ["-100%", "280%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <span className="font-display text-[8px] uppercase tracking-[0.3em] text-white/15">
          Scroll
        </span>
      </motion.div>

    </section>
  )
}