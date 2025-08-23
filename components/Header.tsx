"use client"

import Link from "next/link"
import { useTheme } from "next-themes"

export default function Header() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="bg-gray-800 text-gray-100 dark:bg-gradient-to-b dark:from-gray-950 dark:to-gray-900 dark:text-gray-300 transition-colors duration-300 p-6">
      <nav className="container mx-auto flex justify-between items-center">
        <Link href="https://github.com/arjsh16" className="text-xl font-bold hover:underline">
          Arjun Sharma
        </Link>
        <ul className="flex items-center gap-6">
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
      </nav>
    </header>
  )
}
