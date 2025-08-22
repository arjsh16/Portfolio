import Link from "next/link"
"use client"
import { useTheme } from "next-themes"
const { theme, setTheme } = useTheme()
export default function Header() {
  return (
    <header className="bg-gray-800 text-white p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <Link href="https://github.com/arjsh16" className="text-xl font-bold">
          Arjun Sharma
        </Link>
        <ul>
          <li>
            <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}className="p-2 rounded text-lg">
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </li>
          <li>
            <Link href="#dark-mode"></Link>
          </li>
          <li>
            <Link href="#projects">Featured Projects</Link>
          </li>
          <li>
            <Link href="#contact">Let's Connect</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
