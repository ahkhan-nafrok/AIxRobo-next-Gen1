"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import { X, Menu, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
  label: string
  href:  string
}

const NAV_ITEMS: NavItem[] = [
  { label: "Platform", href: "/#platform" },
  { label: "About",    href: "/about"     },
  { label: "Lab",      href: "/lab"       },
  { label: "Contact",  href: "/contact"   },
]

export function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  return (
    <>
      {/* ─── NAV ROW ─────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0   }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 sm:top-5 left-0 right-0 z-50 flex justify-center px-4 sm:px-6"
      >
        <div className="w-full max-w-4xl flex items-center justify-between gap-6">

          {/* ── LOGO — no background ─────────────────────────────────── */}
          <Link
            href="/"
            aria-label="AIxRobo home"
            className="group shrink-0 flex items-center"
          >
            <Image
              src="/logo.png"
              alt="AIxRobo"
              width={160}
              height={40}
              priority
              className={cn(
                "h-[30px] sm:h-[34px] w-auto object-contain",
                "opacity-80 group-hover:opacity-100",
                "transition-opacity duration-200"
              )}
            />
          </Link>

          {/* ── RIGHT PANEL ──────────────────────────────────────────────
              Desktop (md+): [Platform | About | Lab | Contact | CTA ↗]
                             No hamburger — all links are visible.
              Mobile (<md):  [☰] only — overlay handles nav.
          ──────────────────────────────────────────────────────────── */}
          <div
            className={cn(
              "flex items-stretch h-11 sm:h-12",
              "bg-[#0c0c0c]/80 backdrop-blur-xl",
              "border border-white/[0.09]",
              "rounded-none",
              "transition-colors duration-300",
              scrolled && "bg-[#0a0a0a]/92",
            )}
          >

            {/* ── Desktop nav links — visible md+, hidden below ──────── */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-stretch"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </nav>

            {/* Divider — only between nav links and CTA on desktop */}
            <div className="hidden md:block w-px self-stretch bg-white/[0.08] shrink-0" />

            {/* CTA — desktop only */}
            <Link
              href="/contact"
              className={cn(
                "hidden md:inline-flex items-center gap-1.5",
                "px-5 h-full",
                "font-sans font-medium text-[10px] uppercase tracking-[0.20em]",
                // Same invert hover as nav links — consistent panel behaviour
                "text-white/50",
                "hover:bg-white hover:text-black/70",
                "transition-all duration-200",
              )}
            >
              Work With Us
              <ArrowUpRight className="w-3 h-3" />
            </Link>

            {/* ── Mobile hamburger — ONLY on small screens (<md) ──────── */}
            {/*
                On desktop all links are in the panel — no hamburger needed.
                md:hidden ensures it disappears at the md breakpoint.
            */}
            <button
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen(v => !v)}
              className={cn(
                "md:hidden",                    // ← hidden on desktop
                "flex items-center justify-center",
                "w-11 sm:w-12 h-full",
                "text-white/40 hover:text-white",
                "hover:bg-white/[0.05]",
                "transition-colors duration-200"
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen ? (
                  <motion.span
                    key="x"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit={{    rotate: 90,  opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex"
                  >
                    <X size={13} strokeWidth={1.5} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="m"
                    initial={{ rotate: 90,  opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit={{    rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex"
                  >
                    <Menu size={13} strokeWidth={1.5} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

          </div>
        </div>
      </motion.div>

      {/* ─── MOBILE OVERLAY — full-screen, triggered by hamburger ────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{    opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 md:hidden bg-[#080808]/98 backdrop-blur-2xl flex flex-col"
          >
            {/* Spacer aligns rule with bottom of floating panel */}
            <div className="h-[60px] sm:h-[68px] shrink-0" />
            <div className="h-px bg-white/[0.06]" />

            {/* Nav links */}
            <div className="flex flex-col flex-1 justify-center px-6 sm:px-12">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0   }}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "group flex items-center justify-between",
                      "py-4 sm:py-5 border-b border-white/[0.06]",
                      "font-sans font-medium tracking-[-0.02em] uppercase",
                      "text-[clamp(1.75rem,5vw,3rem)]",
                      "text-white/20 hover:text-white",
                      "transition-colors duration-200",
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-6 h-6 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200" />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0  }}
              transition={{ duration: 0.4, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="px-6 sm:px-12 pb-10 sm:pb-14"
            >
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "flex w-full items-center justify-center gap-2",
                  "py-4 rounded-none",
                  "font-sans font-medium text-[11px] uppercase tracking-[0.18em]",
                  "border border-white/20 text-white",
                  "hover:bg-white hover:text-black hover:border-transparent",
                  "transition-all duration-200",
                )}
              >
                Work With Us
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ─── NAV LINK ─────────────────────────────────────────────────────────────────
// Hover: full white background fills the cell, text shifts to dark grey.
// No rounding. No glow. Smooth 200ms ease-out — precise and clean.

interface NavLinkProps {
  item: NavItem
}

function NavLink({ item }: NavLinkProps) {
  return (
    <Link
      href={item.href}
      className={cn(
        "group relative flex items-center px-4 lg:px-5 h-full",
        "font-sans font-medium text-[10px] uppercase tracking-[0.18em]",

        // Default state
        "text-white/45",

        // Hover — white bg fill, grey text. The bg is on the element itself
        // (not a pseudo-element) so it's perfectly flush with the panel border.
        "hover:bg-white hover:text-black/60",

        "transition-all duration-200 ease-out",
      )}
    >
      {item.label}
    </Link>
  )
}