"use client"

import Link from "next/link"
import { useTheme } from "next-themes"
import { Raleway } from "next/font/google"

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "700"],
})

export default function Header() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="bg-gray-800 text-gray-100 dark:bg-gradient-to-b dark:from-black dark:to-gray-950 dark:text-gray-300 transition-colors duration-300 p-6">
      <nav className="container mx-auto relative flex flex-col md:flex-row md:justify-end md:items-center">
        
        {/* Nav Items */}
        <ul className="flex justify-center md:justify-end items-center gap-6 mb-4 md:mb-0">
          <li>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded text-lg hover:bg-gray-600 dark:hover:bg-gray-700 transition"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </li>
          <li>
            <Link href="#projects" className="hover:underline">
              Projects
            </Link>
          </li>
          <li>
            <Link href="#contact" className="hover:underline">
              Let's Connect
            </Link>
          </li>
        </ul>

        {/* Name */}
        <div className="text-center md:absolute md:left-1/2 md:-translate-x-1/2">
          <Link
            href="#"
            className={`text-4xl ${raleway.className}`}
          >
            ARJUN SHARMA
          </Link>
        </div>
      </nav>
    </header>
  )
}
