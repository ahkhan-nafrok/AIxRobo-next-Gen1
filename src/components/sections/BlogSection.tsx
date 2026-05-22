"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef, useState, useCallback } from "react"
import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

/* ─── Data ──────────────────────────────────────────────────────────────── */

interface BlogPost {
  id:       string
  index:    string
  category: string
  title:    string
  date:     string
  readTime: string
  imageUrl: string
  imageAlt: string
  href:     string
}

const POSTS: BlogPost[] = [
  {
    id:       "autonomous-navigation",
    index:    "01",
    category: "Autonomy",
    title:    "The Future of Autonomous Navigation in Dynamic Environments",
    date:     "May 2025",
    readTime: "6 min",
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&q=85&auto=format&fit=crop",
    imageAlt: "Autonomous robot standing in a lab environment",
    href:     "/lab/autonomous-navigation",
  },
  {
    id:       "neural-interfaces",
    index:    "02",
    category: "Neural Interfaces",
    title:    "Bridging Mind and Machine: The Next Frontier",
    date:     "Apr 2025",
    readTime: "8 min",
    imageUrl: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900&q=85&auto=format&fit=crop",
    imageAlt: "AI neural network visualization",
    href:     "/lab/neural-interfaces",
  },
  {
    id:       "reinforcement-learning",
    index:    "03",
    category: "Research",
    title:    "Reinforcement Learning in Physical Robotic Systems",
    date:     "Mar 2025",
    readTime: "5 min",
    imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&q=85&auto=format&fit=crop",
    imageAlt: "Robotic AI face close-up in lab",
    href:     "/lab/reinforcement-learning",
  },
]

/* ─── Shared card inner ──────────────────────────────────────────────────── */
// Extracted so both the carousel and the desktop grid render identical cards.

interface BlogCardProps {
  post:      BlogPost
  index:     number
  featured?: boolean
  animate?:  boolean   // false inside carousel (already in view)
}

function BlogCard({ post, index, featured = false, animate = true }: BlogCardProps) {
  const card = (
    <Link
      href={post.href}
      className={cn(
        "group relative flex h-full w-full overflow-hidden rounded-none",
        "border border-white/[0.07]",
      )}
    >
      {/* Full-bleed image */}
      <Image
        src={post.imageUrl}
        alt={post.imageAlt}
        fill
        sizes="(max-width: 1024px) 90vw, 50vw"
        quality={90}
        className={cn(
          "object-cover object-center",
          "[filter:grayscale(28%)_brightness(0.82)]",
          "transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
          "group-hover:scale-[1.04]",
          "group-hover:[filter:grayscale(12%)_brightness(0.88)]",
        )}
      />

      {/* Bottom-up gradient — depth behind glass panel */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(3,3,3,0.93) 0%, rgba(3,3,3,0.42) 40%, transparent 68%)",
        }}
        aria-hidden="true"
      />

      {/* Diagonal upper-left atmospheric sweep */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(135deg, rgba(3,3,3,0.52) 0%, transparent 52%)",
        }}
        aria-hidden="true"
      />

      {/* Hover border brightening */}
      <div
        className="absolute inset-0 pointer-events-none border border-transparent transition-colors duration-500 group-hover:border-white/[0.13]"
        aria-hidden="true"
      />

      {/* Editorial index — top right */}
      <span
        className="absolute top-5 right-5 font-mono text-[10px] tracking-[0.25em] uppercase text-white/15 transition-colors duration-300 group-hover:text-white/25"
        aria-hidden="true"
      >
        {post.index}
      </span>

      {/* ── Dark glass panel — pinned to bottom ──────────────────────────── */}
      <div
        className={cn(
          "absolute bottom-0 inset-x-0",
          "backdrop-blur-md",
          "bg-[#030303]/62",
          "border-t border-white/[0.09]",
          featured ? "p-6" : "p-5",
          "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          "group-hover:-translate-y-1",
        )}
      >
        {/* Category tag — sharp, no pill */}
        <span
          className={cn(
            "inline-flex items-center mb-3 rounded-none",
            "font-mono text-[9px] uppercase tracking-[0.25em]",
            "text-white/40 border border-white/[0.10] bg-white/[0.04]",
            "px-2.5 py-1",
          )}
        >
          {post.category}
        </span>

        {/* Title */}
        <h3
          className={cn(
            "font-sans font-bold mb-4",
            featured
              ? "text-[clamp(1.15rem,2vw,1.55rem)]"
              : "text-[clamp(1rem,1.4vw,1.1rem)]",
            "leading-[1.2] tracking-[-0.025em]",
            "text-white/90 transition-colors duration-300 group-hover:text-white",
            featured ? "line-clamp-3" : "line-clamp-2",
          )}
        >
          {post.title}
        </h3>

        {/* Footer — meta + arrow */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-white/22">
              {post.date}
            </span>
            <span className="w-px h-2.5 bg-white/[0.08]" />
            <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-white/18">
              {post.readTime}
            </span>
          </div>

          <div
            className={cn(
              "flex items-center justify-center w-7 h-7 rounded-none",
              "border border-white/[0.10] text-white/30",
              "transition-all duration-300",
              "group-hover:border-white/30 group-hover:text-white group-hover:bg-white/[0.06]",
              "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
            )}
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </Link>
  )

  if (!animate) return <div className="h-full">{card}</div>

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      {card}
    </motion.div>
  )
}

/* ─── Section ────────────────────────────────────────────────────────────── */

export function BlogSection() {
  const [featured, ...rest] = POSTS

  /* Mobile carousel ─────────────────────────────────────────────────────── */
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const handleScroll = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    // Card width = 82vw; gap = 12px (gap-3). Derive index from scrollLeft.
    const cardW = el.scrollWidth / POSTS.length
    setActive(Math.min(Math.max(Math.round(el.scrollLeft / cardW), 0), POSTS.length - 1))
  }, [])

  const scrollTo = useCallback((i: number) => {
    const el = trackRef.current
    if (!el) return
    const card = el.children[i] as HTMLElement | undefined
    card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" })
  }, [])

  return (
    <section className="relative w-full bg-[#030303] py-[clamp(5rem,10vw,9rem)]">

      {/* Top separator */}
      <div
        className="absolute top-0 inset-x-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)" }}
      />

      {/* Section header — padded container */}
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 lg:mb-12">

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-sans font-medium text-[10px] uppercase tracking-[0.28em] text-white/35 mb-3">
              From the Lab
            </p>
            <h2 className="font-sans font-bold text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.04em] text-white">
              Latest Research
              <br />
              <span className="font-light text-white/20">& Insights</span>
            </h2>
          </motion.div>

          <motion.a
            href="/lab"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/28 hover:text-white/70 transition-colors duration-200 shrink-0 pb-1"
          >
            View all posts
            <ArrowUpRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          MOBILE — horizontal snap carousel                       (hidden lg+)
          ─────────────────────────────────────────────────────────────────────
          · Cards are 82vw — next card peeks at ~14vw on the right
          · snap-x snap-mandatory — native browser snap, no JS drag needed
          · scrollbar hidden via [scrollbar-width:none] + webkit pseudo
          · pl-6 aligns card left edge with section header text
          · Trailing spacer lets the last card snap flush to leading edge
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="lg:hidden">

        {/* Track */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className={cn(
            "flex overflow-x-auto",
            "snap-x snap-mandatory scroll-smooth",
            "gap-3",
            "pl-6",                          // aligns with header gutter
            "[scrollbar-width:none]",         // Firefox
            "[&::-webkit-scrollbar]:hidden",  // Chrome / Safari
          )}
        >
          {POSTS.map((post, i) => (
            <div
              key={post.id}
              className="shrink-0 snap-start w-[82vw] h-[440px] sm:h-[500px]"
            >
              <BlogCard post={post} index={i} featured={i === 0} animate={false} />
            </div>
          ))}

          {/*
            Trailing spacer = section right padding (px-6 = 24px) minus one gap (12px)
            This ensures the last card snaps to the leading edge correctly.
          */}
          <div className="shrink-0 w-3" aria-hidden="true" />
        </div>

        {/* Dash indicators — tappable, expand on active */}
        <div className="flex items-center justify-center gap-[7px] mt-5 px-6">
          {POSTS.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Slide ${i + 1}`}
              className={cn(
                "h-px rounded-none transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                i === active
                  ? "w-9 bg-white/60"    // active — long white dash
                  : "w-4 bg-white/18",   // inactive — short dim dash
              )}
            />
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          DESKTOP — asymmetric editorial grid                    (hidden below lg)
          ┌──────────────────┬────────────────────────────────┐
          │                  │  Post 02 (right-top)           │
          │  Post 01         ├────────────────────────────────┤
          │  (featured left) │  Post 03 (right-bottom)        │
          └──────────────────┴────────────────────────────────┘
          5-col grid · 40 / 60 split · 600px fixed height
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="hidden lg:block mx-auto max-w-[1400px] px-10">
        <div className="grid grid-cols-5 grid-rows-2 gap-3 h-[600px]">
          <div className="col-span-2 row-span-2">
            <BlogCard post={featured} index={0} featured />
          </div>
          <div className="col-span-3 row-span-1">
            <BlogCard post={rest[0]} index={1} />
          </div>
          <div className="col-span-3 row-span-1">
            <BlogCard post={rest[1]} index={2} />
          </div>
        </div>
      </div>

      {/* Bottom bleed into next section */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#030303] to-transparent pointer-events-none" />

    </section>
  )
}