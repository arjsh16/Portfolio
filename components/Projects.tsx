import Image from "next/image"
import Link from "next/link"
import DiscountBotPic from '/components/DiscountBot_Pic.png';
import DijkstraPic from '/components/Dijkstra_Pic.png';
import ChatBotPic from '/components/Chatbot_Pic.png';
import AgentPic from '/components/Agent_Pic.png';

const projects = [
  { id: 1, title: "Smart Coding Assistant", description: "A scalable AI-powered coding assistant delivering high-relevancy code suggestions, complexity analysis, and optimizations for CP and interviews—backed by Google Cloud.", github: "https://github.com/arjsh16/Smart_Coding_Assistant", pic: AgentPic},
  { id: 2, title: "AI Chatbot", description: "A Chatbot based of Gemini API, TensorFlow-Hub, Pinecone and Streamlit.", github: "https://github.com/arjsh16/Chatbot", pic: ChatBotPic },
  { id: 3, title: "Dynamic Pathfinder", description: "Implemented Dijkstra's algorithm, to optimize the searching of the shortest path in between two points.", github: "https://github.com/arjsh16/Dynamic_Path_Finder", pic: DijkstraPic },
  { id: 4, title: "Amazon-Flipkart Discount Tracker", description: "A web scraper that tracks the discount percentage on Amazon and Flipkart.", github: "https://github.com/arjsh16/amazon_flipkart_discount_bot", pic: DiscountBotPic },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Explore my Projects!</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <Link href={project.github}>
              <Image
                src={project.pic}
                alt={project.title}
                width={300}
                height={200}
                className="w-full h-48 object-contain hover: transition-all duration-300 ease-in-out shadow-md hover:shadow-xl transform hover:-translate-y-1 inline-block"
              />
              </Link>
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

