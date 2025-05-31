import Link from "next/link"

export default function Header() {
  return (
    <header className="bg-gray-800 text-white p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <Link href="https://github.com/arjsh16" className="text-xl font-bold">
          Arjun Sharma
        </Link>
        <ul className="flex space-x-4 hover:grey-700 p-2 rounded-lg">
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
