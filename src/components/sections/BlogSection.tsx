"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

/* ─── Data ──────────────────────────────────────────────────────────────── */

interface BlogPost {
  id: string
  index: string      // editorial number label
  category: string
  title: string
  excerpt: string
  date: string
  readTime: string
  imageUrl: string
  imageAlt: string
  href: string
}

const POSTS: BlogPost[] = [
  {
    id: "autonomous-navigation",
    index: "01",
    category: "Autonomy",
    title: "The Future of Autonomous Navigation in Dynamic Environments",
    excerpt:
      "How our latest perception stack handles real-world unpredictability at millisecond latency — and what it means for deployment at scale.",
    date: "May 2025",
    readTime: "6 min read",
    imageUrl:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900&q=80&auto=format&fit=crop",
    imageAlt: "Autonomous robot standing in a lab environment",
    href: "/lab/autonomous-navigation",
  },
  {
    id: "neural-interfaces",
    index: "02",
    category: "Neural Interfaces",
    title: "Bridging Mind and Machine: The Next Frontier",
    excerpt:
      "Exploring bidirectional neural signal processing and what it unlocks for seamless human-machine collaboration in the coming decade.",
    date: "Apr 2025",
    readTime: "8 min read",
    imageUrl:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900&q=80&auto=format&fit=crop",
    imageAlt: "AI neural network visualization",
    href: "/lab/neural-interfaces",
  },
  {
    id: "reinforcement-learning",
    index: "03",
    category: "Research",
    title: "Reinforcement Learning in Physical Robotic Systems",
    excerpt:
      "Translating simulation-trained policies into real-world hardware with minimal transfer loss — our latest findings from six months of testing.",
    date: "Mar 2025",
    readTime: "5 min read",
    imageUrl:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&q=80&auto=format&fit=crop",
    imageAlt: "Robotic AI face close-up in lab",
    href: "/lab/reinforcement-learning",
  },
]

/* ─── Card ───────────────────────────────────────────────────────────────── */

interface BlogCardProps {
  post: BlogPost
  index: number
}

function BlogCard({ post, index }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative flex flex-col cursor-pointer"
    >
      {/* Card shell */}
      <div
        className={cn(
          "relative flex flex-col h-full rounded-2xl overflow-hidden",
          "bg-[#0d0d0d]",
          "border border-white/[0.06]",
          "transition-all duration-500 ease-out",
          "group-hover:border-[var(--color-accent)]/20",
          "group-hover:shadow-[0_0_40px_-8px_rgba(0,229,255,0.12)]"
        )}
      >

        {/* ── Image ─────────────────────────────────────────────────────── */}
        <div className="relative w-full aspect-[16/10] overflow-hidden">
          <Image
            src={post.imageUrl}
            alt={post.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            quality={85}
            className={cn(
              "object-cover object-center",
              "transition-transform duration-700 ease-out",
              "group-hover:scale-[1.04]"
            )}
          />
          {/* Image overlay — darkens slightly, lifts on hover */}
          <div
            className={cn(
              "absolute inset-0",
              "bg-gradient-to-t from-[#0d0d0d]/80 via-[#0d0d0d]/10 to-transparent",
              "transition-opacity duration-500",
              "group-hover:opacity-60"
            )}
          />

          {/* Editorial index — top-right corner */}
          <span
            className={cn(
              "absolute top-4 right-4",
              "font-mono text-[10px] tracking-[0.2em] uppercase",
              "text-white/20",
              "transition-colors duration-300",
              "group-hover:text-[var(--color-accent)]/50"
            )}
          >
            {post.index}
          </span>
        </div>

        {/* ── Body ──────────────────────────────────────────────────────── */}
        <div className="flex flex-col flex-1 p-6 gap-3">

          {/* Category badge */}
          <span
            className={cn(
              "inline-flex items-center self-start",
              "font-mono text-[9px] uppercase tracking-[0.25em]",
              "text-[var(--color-accent)]",
              "px-2.5 py-1 rounded-full",
              "bg-[var(--color-accent)]/[0.08]",
              "border border-[var(--color-accent)]/[0.12]",
              "transition-colors duration-300",
              "group-hover:bg-[var(--color-accent)]/[0.14]"
            )}
          >
            {post.category}
          </span>

          {/* Title */}
          <h3
            className={cn(
              "font-display font-semibold",
              "text-[clamp(1.05rem,1.5vw,1.2rem)]",
              "leading-[1.3] tracking-[-0.02em]",
              "text-white/90",
              "transition-colors duration-300",
              "group-hover:text-white",
              "line-clamp-2"
            )}
          >
            {post.title}
          </h3>

          {/* Excerpt */}
          <p
            className={cn(
              "font-body text-sm leading-[1.7] tracking-[0.005em]",
              "text-white/35",
              "line-clamp-3",
              "flex-1"
            )}
          >
            {post.excerpt}
          </p>

          {/* ── Footer ──────────────────────────────────────────────────── */}
          <div
            className={cn(
              "flex items-center justify-between pt-4",
              "border-t border-white/[0.05]",
              "mt-auto"
            )}
          >
            {/* Meta */}
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-white/25">
                {post.date}
              </span>
              <span className="w-px h-3 bg-white/[0.08]" />
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-white/20">
                {post.readTime}
              </span>
            </div>

            {/* Arrow CTA */}
            <div
              className={cn(
                "flex items-center justify-center",
                "w-7 h-7 rounded-full",
                "border border-white/[0.08]",
                "text-white/30",
                "transition-all duration-300",
                "group-hover:border-[var(--color-accent)]/40",
                "group-hover:text-[var(--color-accent)]",
                "group-hover:bg-[var(--color-accent)]/[0.06]",
                "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              )}
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

/* ─── Section ────────────────────────────────────────────────────────────── */

export function BlogSection() {
  return (
    <section className="relative w-full bg-[#030303] py-[clamp(5rem,10vw,9rem)]">

      {/* Subtle top separator line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">

        {/* ── Section header ─────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Eyebrow */}
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-accent)]/70 mb-3">
              From the Lab
            </p>
            {/* Heading */}
            <h2
              className={cn(
                "font-display font-semibold",
                "text-[clamp(2rem,4vw,3rem)]",
                "leading-[1.05] tracking-[-0.035em]",
                "text-white"
              )}
            >
              Latest Research
              <br />
              <span className="text-white/20">& Insights</span>
            </h2>
          </motion.div>

          {/* View all link */}
          <motion.a
            href="/lab"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "group inline-flex items-center gap-2",
              "font-mono text-[11px] uppercase tracking-[0.2em]",
              "text-white/30 hover:text-white/70",
              "transition-colors duration-300",
              "shrink-0 pb-1"
            )}
          >
            View all posts
            <ArrowUpRight
              className={cn(
                "w-3 h-3 transition-transform duration-300",
                "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              )}
            />
          </motion.a>
        </div>

        {/* ── Cards grid ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {POSTS.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>

      </div>

      {/* Bottom bleed into next section */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#030303] to-transparent pointer-events-none" />
    </section>
  )
}