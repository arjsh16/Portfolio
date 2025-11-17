/*
import from '/components/';
  { id: ,
    company: "",
    title:"",
    location:"",
    description: "",
    pic: ,
    duration: "",
    link: ""
  }
*/ 
import Image from "next/image"
import Link from "next/link"
import att_logo from '/components/AT&T_logo.jpg';
import cie_logo from '/components/cie_logo.png';

const internships = [
  { id: 1,
    company: "AT&T Global Network Services India Private Ltd",
    title:"Sales and Solutioning Intern",
    location:"Bengaluru,Karnataka",
    description: "Researched and analyzed SD-WAN adoption and AT&T’s deployment strategy, recommending SASE and business composability frameworks to improve enterprise network scalability, security, and agility.",
    pic: att_logo,
    duration: "4th August 2025 - 30th September 2025",
    link: "https://drive.google.com/file/d/1BxnsJI1sD5hnhTfxxUHO9AOx4R5mSoD1/view?usp=sharing"},
  { id: 2,
    company: "Centre of Innovation and Entrepreneurship, PES University",
    title: "SDE Intern for team SW1",
    location:"Bengaluru,Karnataka",
    description: "Built a production-ready AI assistant (RAG + LLMs) with FAISS, Qdrant, FastAPI, and Kafka — enabling real-time semantic search and reliable query answering.",
    pic: cie_logo,
    duration: "2nd June 2025 - 31st July 2025",
    link: "https://github.com/CIE-RAG/CIE_RAG"},
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 bg-gray-100 dark:bg-black transition-colors duration-300"
    >
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-gray-300">
          INDUSTRY EXPERIENCE
        </h2>

        {/* Flexbox Centered Cards */}
        <div className="flex flex-wrap justify-center gap-8">
          {internships.map((project) => (
            <Link href={project.link} key={project.id}>
              <div
                className="w-80 h-[28rem] flex flex-col bg-white dark:bg-gray-950 dark:text-gray-300 
                           rounded-lg shadow-md overflow-hidden 
                           transition-all duration-300 ease-in-out 
                           hover:shadow-xl transform hover:-translate-y-1"
              >
                <Image
                  src={project.pic}
                  alt={project.company}
                  width={400}
                  height={250}
                  className="w-full h-56 object-contain"
                />
                <div className="flex flex-col flex-grow p-4">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
                    {project.title}
                  </h3>
                  <h4 className="text-gray-700 dark:text-gray-300 text-sm mb-2">
                    {project.company}, {project.location} during {project.duration}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm flex-grow">
                    {project.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
