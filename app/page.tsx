import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Projects from "@/components/Projects"
import Experience from "@/components/experience"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import ScrollAnimated from "@/components/ScrollAnimated"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
      <Header />
      <main className="flex-grow">
        <Hero />
        <ScrollAnimated>
        <Experience />
        </ScrollAnimated>
        <ScrollAnimated>
        <Projects />
        </ScrollAnimated>
        <ScrollAnimated>
        <Contact />
        </ScrollAnimated>
      </main>
      <Footer />
    </div>
  )
}

