"use client"

import { motion } from "framer-motion"

const skillGroups = [
  {
    category: "ML & AI",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Hugging Face",
      "Gemini",
      "MistralAI",
      "LlamaIndex",
      "QDrant",
      "Pinecone",
      "OpenCV",
      "MediaPipe",
      "MCP",
      "LLM",
    ],
  },
  {
    category: "Languages",
    skills: ["Python", "C", "C++"],
  },
  {
    category: "Web & Backend",
    skills: ["FastAPI", "Next.js", "Node.js", "React.js", "MySQL", "PostgreSQL", "Redis"],
  },
  {
    category: "Cloud & Tools",
    skills: ["Docker", "Git", "Linux", "Google Cloud", "Vercel", "Streamlit"],
  },
  {
    category: "Concepts",
    skills: ["DSA", "OOP", "RAG", "NLP", "Computer Vision", "DBMS", "Computer Networks"],
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const groupVariant = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export default function Skills() {
  return (
    <section id="skills" className="section-shell">
      <div className="section-inner">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker">Capabilities</p>
          <h2 className="section-heading">Skills</h2>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.category}
              variants={groupVariant}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="soft-card group p-6 backdrop-blur-md transition-all duration-300 hover:shadow-[0_20px_50px_rgba(37,99,235,0.12)] dark:hover:shadow-[0_20px_50px_rgba(96,165,250,0.12)]"
            >
              <h3 className="mb-4 text-lg font-semibold text-slate-900 transition-colors duration-300 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-300">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.08, y: -2 }}
                    transition={{ type: "spring", stiffness: 420, damping: 18 }}
                    className="rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1.5 text-sm text-slate-700 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-blue-300 hover:bg-blue-100/80 hover:text-blue-700 hover:shadow-[0_10px_25px_rgba(59,130,246,0.1)] dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:bg-blue-500/10 dark:hover:text-blue-200"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
