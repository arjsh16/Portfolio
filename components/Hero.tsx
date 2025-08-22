import Image from "next/image"
import portfolioPic from "/components/Portfolio_Pic.jpg";

export default function Hero() {
  return (
    <section className="bg-gray-100 dark:bg-gray-900 py-20">
      <div className="container mx-auto text-center">
        <a
          href="https://www.linkedin.com/in/arjun-sharma-284256286/"
          className="inline-block"
        >
          <Image
            src={portfolioPic}
            alt="Arjun Sharma"
            width={150}
            height={150}
            className="rounded-full mx-auto mb-4 inline-block"
          />
        </a>
        <div className="mt-4">
          <a
            href="https://www.linkedin.com/in/arjun-sharma-284256286/"
            className="inline-block"
          >
            <h1 className="text-4xl font-bold mb-4 inline-block text-gray-900 dark:text-gray-300">
              Arjun Sharma
            </h1>
          </a>
          <div className="mt-4">
            <a
              href="https://www.linkedin.com/in/arjun-sharma-284256286/"
              className="inline-block"
            >
              <p className="text-xl mb-8 inline-block text-gray-700 dark:text-gray-300">
                Third year Engineering Student at PES University
              </p>
            </a>
            <div className="mt-4">
              <a
                href="#contact"
                className="bg-blue-500 dark:bg-yellow-400 text-white dark:text-black px-6 py-2 rounded-full 
                           hover:bg-blue-600 dark:hover:bg-yellow-500 transition-all duration-300 ease-in-out 
                           shadow-md hover:shadow-xl transform hover:-translate-y-1 inline-block"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
