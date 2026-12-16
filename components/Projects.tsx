"use client"

import Image from "next/image"
import Link from "next/link"
import PremisePic from "@/components/photos/project_photos/Premise_Pic.jpeg"
import TerrainPic from "@/components/photos/project_photos/Terrain_Pic.png"
import AgentPic from "@/components/photos/project_photos/Agent_Pic.png"
import DiscountBotPic from "@/components/photos/project_photos/DiscountBot_Pic.png"
import DijkstraPic from "@/components/photos/project_photos/Dijkstra_Pic.png"
import ChatBotPic from "@/components/photos/project_photos/Chatbot_Pic.png"

const projects = [
  {
    id: 1,
    title: "PREMISE",
    description:
      "Diagnosed positional memorization in protein fitness predictors using ProteinGym's CV schemes (Random, Modulo, Contiguous).\n Built a structural feature extraction pipeline (PDB + DSSP); per-residue ESM-2 embeddings improved Spearman rho by up to +0.158 on positional-extrapolation splits vs. mean-pool baseline.\n Technologies: Python, ESM-2 (650M), ProteinGym, DSSP, PyTorch, scikit-learn.",
    github: "https://github.com/protdiag/premise",
    pic: PremisePic,
  },
  {
    id: 2,
    title: "TerrainScope",
    description:
      " TerrainScope is an interactive computer-vision app that automatically tunes Watershed, DWT, K-Means, and Sato-Hough road/bridge detectors to classify RGB satellite and aerial imagery into 14 CORINE land cover classes.\n Technologies: Python, Streamlit, OpenCV, scikit-image, scikit-learn, SciPy, PyWavelets, Plotly, K-Means, Watershed, Hough Transform. ",
    github: "https://github.com/arjsh16/terrainscope",
    pic: TerrainPic,
  },
  {
    id: 3,
    title: "Smart Coding Assistant",
    description:
      "AI coding assistant combining Google Gemini with Stack Overflow retrieval (TF-IDF + cosine similarity), improving generation accuracy by 15%.\n Added complexity analysis and optimization suggestions on a FastAPI backend, containerized with Docker and deployed on Google Cloud.\n Technologies: Python, Streamlit, Google Generative AI, StackExchange API, TF-IDF, Cosine Similarity, FastAPI, Docker, Google Cloud.",
    github: "https://github.com/arjsh16/Smart_Coding_Assistant",
    pic: AgentPic,
  },
  {
    id: 4,
    title: "AI Chatbot",
    description: "A chatbot built on the Gemini API, TensorFlow-Hub, Pinecone, and Streamlit.",
    github: "https://github.com/arjsh16/Chatbot",
    pic: ChatBotPic,
  },
  {
    id: 5,
    title: "Dynamic Pathfinder",
    description: "Implemented Dijkstra's algorithm to optimize shortest-path search between two points.",
    github: "https://github.com/arjsh16/Dynamic_Path_Finder",
    pic: DijkstraPic,
  },
  {
    id: 6,
    title: "Amazon-Flipkart Discount Tracker",
    description: "A web scraper that tracks discount percentage on Amazon and Flipkart.",
    github: "https://github.com/arjsh16/amazon_flipkart_discount_bot",
    pic: DiscountBotPic,
  },
]

// Duplicate the list so the marquee track can loop seamlessly.
const track = [...projects, ...projects]

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <Link
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="w-[21rem] shrink-0"
    >
      <div className="soft-card flex h-[27rem] flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(15,23,42,0.1)]">
        <div className="border-b border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="overflow-hidden rounded-xl bg-white dark:bg-slate-950">
            <Image
              src={project.pic}
              alt={project.title}
              width={1200}
              height={800}
              className="aspect-[16/10] w-full rounded-xl object-contain"
            />
          </div>
        </div>

        <div className="flex min-h-0 flex-grow flex-col p-5">
          <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
            {project.title}
          </h3>
          <div className="mt-1 min-h-0 flex-1 overflow-y-auto pr-2">
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
              {project.description}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-shell">
      <div className="section-inner">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker">Selected work</p>
          <h2 className="section-heading">Projects</h2>
        </div>
      </div>

      <div className="group relative mt-12 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-100 to-transparent dark:from-slate-950" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-100 to-transparent dark:from-slate-950" />

        <div className="flex w-max animate-marquee gap-6 px-4 group-hover:[animation-play-state:paused]">
          {track.map((project, i) => (
            <ProjectCard project={project} key={`${project.id}-${i}`} />
          ))}
        </div>
      </div>
    </section>
  )
}