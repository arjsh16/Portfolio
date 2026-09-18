"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Raleway } from "next/font/google"
import { motion } from "framer-motion"

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "700"],
})

const navLinks = [
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Let's Connect" },
]

export default function Header() {
  const { resolvedTheme, setTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isDark = mounted && resolvedTheme === "dark"

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? isDark
            ? "border-slate-800 bg-slate-950/80 text-slate-100 shadow-[0_8px_30px_rgba(15,23,42,0.18)] backdrop-blur-md"
            : "border-slate-200/70 bg-white/80 text-slate-900 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-md"
          : isDark
            ? "border-slate-800 bg-slate-950 text-slate-100"
            : "border-slate-200/80 bg-white/90 text-slate-900"
      }`}
    >
      <nav className="section-inner relative flex flex-col items-center justify-center gap-3 py-4 md:flex-row md:justify-between md:py-5">
        <div className="text-center md:text-left">
          <Link href="/" className={`text-xl tracking-[0.2em] md:text-2xl ${raleway.className}`}>
            ARJUN SHARMA
          </Link>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-1 md:gap-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`group relative inline-block rounded-full px-3 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors duration-300 md:text-[0.7rem] ${
                  isDark ? "text-slate-200 hover:text-white" : "text-slate-700 hover:text-slate-900"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                    isDark ? "bg-blue-300" : "bg-blue-500"
                  }`}
                />
              </Link>
            </li>
          ))}
          <li>
            <button
              type="button"
              aria-label="Toggle color theme"
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={`group relative ml-1 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                isDark
                  ? "border-slate-700 bg-slate-800/80 hover:border-slate-500 hover:bg-slate-700"
                  : "border-slate-200 bg-white/80 hover:border-slate-300 hover:bg-white"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className={`h-4 w-4 transition-all duration-300 ${
                  isDark ? "text-slate-100" : "text-slate-700"
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9.5 18h5" />
                <path d="M10.5 21h3" />
                <path d="M12 2.75a6.25 6.25 0 0 0-4 10.7c.8.74 1.3 1.79 1.3 2.95v.35h5.4v-.35c0-1.16.5-2.21 1.3-2.95a6.25 6.25 0 0 0-4-10.7Z" />
                <path d="M9.6 9.8c.6-.7 1.3-1.1 2.4-1.1 1.3 0 2 .5 2.7 1.3" />
              </svg>
            </button>
          </li>
        </ul>
      </nav>
    </motion.header>
  )
}
