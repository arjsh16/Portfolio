"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import att_logo from "@/components/photos/internship_logo/AT&T_logo.jpg"
import cie_logo from "@/components/photos/internship_logo/cie_logo.png"
import cadence_logo from "@/components/photos/internship_logo/cadence_Logo.png"

const experiences = [
  {
    id: 1,
    company: "Cadence Design Systems",
    title: "Trainee",
    location: "Bengaluru, Karnataka",
    description:
      "Automated Jasper Sequential Equivalence Checking via a terminal-based agent, cutting a 2-hour manual workflow to 10 minutes. Built an end-to-end Python benchmarking pipeline for Jasper formal verification, reducing runtime effort from 60 to 10 minutes per run. Developed a FastAPI job-queuing service for a shared Jasper license, removing manual scheduling coordination across engineers. Authored a Rapid Adoption Kit for the Jasper AI Agent (v2026.06), covering setup, JedAI integration, and AI-assisted verification workflows.",
    pic: cadence_logo,
    duration: "June 2026 - July 2026",
    link: "https://drive.google.com/file/d/1fdfolK8L72kvSOdcxufhfEcoLrps1Wat/view?usp=sharing",
  },
  {
    id: 2,
    company: "AT&T Global Network Services India Private Ltd",
    title: "Solutioning Intern",
    location: "Bengaluru, Karnataka",
    description:
      "Quantified SD-WAN market growth ($8.3B by 2024 at 53.1% CAGR, 60%+ enterprise adoption) from four industry reports. Profiled AT&T deployment case studies across a 1,100-site retail bank and a 400+-site airline migration. Mapped cloud security architectures (ZTNA, CASB, SWG, FWaaS) to deployment scenarios and benchmarked AT&T's SD-WAN portfolio against the Gartner Magic Quadrant.",
    pic: att_logo,
    duration: "June 2025 - July 2025 · Part-time",
    link: "https://drive.google.com/file/d/1BxnsJI1sD5hnhTfxxUHO9AOx4R5mSoD1/view?usp=sharing",
  },
  {
    id: 3,
    company: "Centre of Innovation and Entrepreneurship, PES University",
    title: "SDE Intern",
    location: "Bengaluru, Karnataka",
    description:
      "Built a multimodal, domain-restricted RAG chatbot for student learning within academic scope. Improved response accuracy by 20%+ (RAGAs) via automated ingestion and optimized retrieval. Technologies: MistralAI, QDrant, LlamaIndex, Hugging Face, Vite, WebSockets, Redis, Kafka, FastAPI, Linux.",
    pic: cie_logo,
    duration: "June 2025 - July 2025",
    link: "https://github.com/CIE-RAG/CIE_RAG",
  },
]

const item = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="section-inner">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker">Career journey</p>
          <h2 className="section-heading">Experience</h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto mt-12 grid max-w-5xl gap-5"
        >
          {experiences.map((exp, index) => {
            const CardInner = (
              <motion.div
                variants={item}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="soft-card group flex h-full flex-col p-6 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(37,99,235,0.12)] dark:hover:shadow-[0_20px_50px_rgba(96,165,250,0.12)]"
              >
                <div className="mb-4 flex items-center gap-3">
                  {exp.pic ? (
                    <Image
                      src={exp.pic}
                      alt={exp.company}
                      width={40}
                      height={40}
                      className="rounded-lg border border-slate-200 bg-white object-contain p-1 dark:border-slate-700 dark:bg-slate-900"
                    />
                  ) : (
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-sm font-semibold text-white dark:bg-blue-500">
                      {exp.company
                        .split(" ")
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join("")}
                    </span>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 transition-colors duration-300 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-300">
                      {exp.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{exp.company}</p>
                  </div>
                </div>

                <p className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  {exp.location} &middot; {exp.duration}
                </p>

                <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {exp.description}
                </p>
              </motion.div>
            )

            return exp.link ? (
              <Link key={exp.id} href={exp.link} target="_blank" rel="noopener noreferrer" className="block">
                {CardInner}
              </Link>
            ) : (
              <div key={exp.id} className="block">
                {CardInner}
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}