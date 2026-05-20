"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import { X, Menu } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
  label: string
  href: string
}

const NAV_ITEMS: NavItem[] = [
  { label: "Platform", href: "/#platform" },
  { label: "About",    href: "/about"     },
  { label: "Lab",      href: "/lab"       },
  { label: "Contact",  href: "/contact"   },
]

export function NavBar() {
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [activeItem, setActiveItem] = useState<string | null>(null)
  const [scrolled,   setScrolled]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          "h-20 px-16 lg:px-24",        // ← more px pushes logo away from edge
          "flex items-center justify-between",
          "transition-all duration-500",
          scrolled
            ? "bg-[rgba(5,5,5,0.92)] backdrop-blur-2xl border-b border-white/[0.05]"
            : "bg-transparent"
        )}
      >
        {/* LOGO */}
        <Link href="/" aria-label="AIxRobo" className="shrink-0 group">
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src="/logo.png"
              alt="AIxRobo"
              width={180}
              height={46}
              priority
              className="h-11 w-auto object-contain brightness-110"
            />
          </motion.div>
        </Link>

        {/* DESKTOP NAV — Glass pill */}
        <nav
          className={cn(
            "hidden md:flex items-center gap-1",
            "rounded-full px-3 py-2",
            // Glass layers
            "bg-white/[0.04]",
            "backdrop-blur-2xl",
            "border border-white/[0.09]",
            "shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_4px_24px_rgba(0,0,0,0.3)]"
          )}
          onMouseLeave={() => setActiveItem(null)}
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              isActive={activeItem === item.href}
              onHover={setActiveItem}
            />
          ))}

          {/* Divider */}
          <div className="w-px h-4 bg-white/[0.12] mx-2 shrink-0" />

          {/* CTA */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
          >
            <Link
              href="/contact"
              className={cn(
                "inline-flex items-center rounded-full px-5 py-2",
                "font-sans text-[10px] font-semibold uppercase tracking-[0.18em]",
                "border border-white/20 text-white",
                "hover:bg-white hover:text-black hover:border-transparent",
                "transition-all duration-200"
              )}
            >
              Work With Us
            </Link>
          </motion.div>
        </nav>

        {/* HAMBURGER */}
        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(v => !v)}
          className={cn(
            "md:hidden flex items-center justify-center h-9 w-9 rounded-full",
            "bg-white/[0.04] border border-white/[0.09] backdrop-blur-xl",
            "text-white/50 hover:text-white transition-colors duration-200"
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.span key="x"
                initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }} className="flex">
                <X size={15} strokeWidth={1.5} />
              </motion.span>
            ) : (
              <motion.span key="m"
                initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }} className="flex">
                <Menu size={15} strokeWidth={1.5} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mob"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden bg-[rgba(5,5,5,0.98)] backdrop-blur-2xl flex flex-col pt-20"
          >
            <div className="h-px bg-white/[0.06]" />
            <div className="flex flex-col flex-1 justify-center px-10">
              {NAV_ITEMS.map((item, i) => (
                <motion.div key={item.href}
                  initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.055, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-5 font-sans text-[32px] font-medium tracking-[-0.02em] text-white/25 hover:text-white border-b border-white/[0.06] transition-colors duration-200 uppercase"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="px-10 pb-12"
            >
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-full py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] border border-white/30 text-white hover:bg-white hover:text-black transition-all duration-200"
              >
                Work With Us
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

interface NavLinkProps {
  item: NavItem
  isActive: boolean
  onHover: (href: string) => void
}

function NavLink({ item, isActive, onHover }: NavLinkProps) {
  return (
    <Link
      href={item.href}
      onMouseEnter={() => onHover(item.href)}
      className={cn(
        "relative px-4 py-2 rounded-full",
        "font-sans text-[10px] font-semibold uppercase tracking-[0.18em]",
        "transition-colors duration-200",
        isActive ? "text-white" : "text-white/40 hover:text-white/70"
      )}
    >
      <AnimatePresence>
        {isActive && (
          <motion.span
            layoutId="nav-pill"
            className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/[0.1]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          />
        )}
      </AnimatePresence>
      <span className="relative z-10">{item.label}</span>
    </Link>
  )
}