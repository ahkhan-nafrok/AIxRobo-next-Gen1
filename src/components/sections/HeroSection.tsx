"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section ref={ref} className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── Background ───────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero11.png"
          alt=""
          fill
          priority
          quality={95}
          className="object-cover object-center"
          aria-hidden="true"
        />
        {/* Heavy vignette — keeps text readable, Neuralink-style */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_20%,rgba(3,3,3,0.7)_65%,rgba(3,3,3,0.95)_100%)]" />
        {/* Top bleed */}
        <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-[#030303] to-transparent" />
        {/* Bottom bleed */}
        <div className="absolute bottom-0 inset-x-0 h-56 bg-gradient-to-t from-[#030303] to-transparent" />
      </div>

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto select-none">

        {/* Eyebrow — minimal label, OpenAI style */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-display mb-10 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/30"
        >
          AI Research &amp; Robotics
        </motion.p>

        {/* Headline — Neuralink scale, tight tracking */}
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
          Intelligence
          <br />
          <span className="text-white/25">in motion.</span>
        </motion.h1>

        {/* Sub — restrained, Neuralink-tight */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "font-body max-w-md",
            "text-[clamp(0.875rem,1.6vw,1rem)]",
            "leading-[1.75] tracking-[0.01em]",
            "text-white/35",
            "mb-14"
          )}
        >
          We build systems that perceive, reason, and act —
          advancing the frontier of autonomous intelligence.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 flex-wrap justify-center"
        >
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.15 }}>
            <Link
              href="/lab"
              className={cn(
                "inline-flex items-center rounded-full px-8 py-3",
                "font-display text-[10px] font-semibold uppercase tracking-[0.16em]",
                "bg-white text-black",
                "hover:bg-white/90 transition-colors duration-200"
              )}
            >
              Explore Research
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.15 }}>
            <Link
              href="/about"
              className={cn(
                "inline-flex items-center rounded-full px-8 py-3",
                "font-display text-[10px] font-semibold uppercase tracking-[0.16em]",
                "border border-white/[0.12] text-white/50",
                "hover:border-white/30 hover:text-white/80",
                "backdrop-blur-sm",
                "transition-all duration-300"
              )}
            >
              About the Lab
            </Link>
          </motion.div>
        </motion.div>

      </div>

      {/* ── Scroll line ──────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5"
      >
        <div className="relative w-px h-12 overflow-hidden bg-white/[0.08] rounded-full">
          <motion.div
            className="absolute top-0 left-0 right-0 bg-gradient-to-b from-transparent via-white/40 to-transparent"
            style={{ height: "45%" }}
            animate={{ y: ["-100%", "280%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <span className="font-display text-[8px] uppercase tracking-[0.3em] text-white/15">Scroll</span>
      </motion.div>

    </section>
  )
}