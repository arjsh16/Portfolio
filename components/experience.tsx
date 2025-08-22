import Image from "next/image"
import Link from "next/link"
import att_logo from '/components/AT&T_logo.png';
import cie_logo from '/components/cie_logo.png';

/*
import from '/components/';
  { id: ,
    company: "",
    title:"",
    location:"",
    description: "",
    pic: ,
    duration: ""
  }
*/ 
const internships = [
  { id: 1,
    company: "AT&T Global Network Services India Private Ltd",
    title:"Sales and Solutioning Intern",
    location:"Bengaluru,Karnataka",
    description: "Researched and analyzed SD-WAN adoption and AT&T’s deployment strategy, recommending SASE and business composability frameworks to improve enterprise network scalability, security, and agility.",
    pic: att_logo,
    duration: "3rd June 2025 - 31st July 2025"},
  { id: 2,
    company: "Centre of Innovation and Entrepreneurship, PES University",
    title: "SDE Intern for team SW1",
    location:"Bengaluru,Karnataka",
    description: "Built a production-ready AI assistant (RAG + LLMs) with FAISS, Qdrant, FastAPI, and Kafka — enabling real-time semantic search and reliable query answering.",
    pic: cie_logo,
    duration: "2nd June 2025 - Present" },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Industry Experience</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {internships.map((project) => (
            <Link href="#projects" key={project.id}>
            <div key={project.id} className="bg-white rounded-lg shadow-md overflow-hidden hover: transition-all duration-300 ease-in-out shadow-md hover:shadow-xl transform hover:-translate-y-1 inline-block">
              <Image
                src={project.pic}
                alt= {project.company}
                width={300}
                height={200}
                className="w-full h-48 object-contain"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <h6 className="font-semibold mb-2 text-gray-500">{project.company}, {project.location} during {project.duration}</h6>
                <p className="text-gray-600">{project.description}</p>
              </div>
            </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

