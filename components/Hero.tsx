import Image from "next/image"
import portfolioPic from "/components/Portfolio_Pic.jpg"

export default function Hero() {
  return (
    <section className="bg-gray-100 py-20">
      <div className="container mx-auto text-center">

        <a 
          href="https://www.linkedin.com/in/arjun-sharma-284256286/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block group"
        >
          <Image
            src={portfolioPic}
            alt="Arjun Sharma"
            width={150}
            height={150}
            className="rounded-full mx-auto mb-4 opacity-0 animate-fade-in"
          />
          <h1 className="text-4xl font-bold mb-4 opacity-0 animate-fade-in delay-200">
            Arjun Sharma
          </h1>
          <p className="text-xl mb-8 opacity-0 animate-fade-in delay-400">
            Second year student at PES University
          </p>
        </a>
        
        <div className="mt-4 opacity-0 animate-fade-in delay-600">
          <a
            href="#contact"
            className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition-all duration-300 ease-in-out shadow-md hover:shadow-xl transform hover:-translate-y-1 inline-block"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}
