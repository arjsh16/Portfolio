import Image from "next/image"
import Link from "next/link"
import portfolioPic from "/components/Portfolio_Pic.jpg";

export default function Hero() {
  return (
    <section className="bg-gray-100 py-20">
      <div className="container mx-auto text-center">
        <a href='https://www.linkedin.com/in/arjun-sharma-284256286/'
        className="inline-block">
        <Image
          src={portfolioPic}
          alt="Arjun Sharma"
          width={150}
          height={150}
          className="rounded-full mx-auto mb-4"
        /></a>
        <a href='https://www.linkedin.com/in/arjun-sharma-284256286/'
        className="inline-block">
        <h1 className="text-4xl font-bold mb-4">Arjun Sharma</h1>
        <p className="text-xl mb-8">Second year student at PES University</p>
        </a>
        
        <a
          href="#contact"
          className="mt-4 inline-block bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition-colors"
        >
        Get in touch
        </a>
      </div>
    </section>
  )
}
