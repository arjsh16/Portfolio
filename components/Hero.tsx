"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { FaLinkedin, FaGithub } from "react-icons/fa"
import portfolioPic from "@/components/photos/main_photo/Portfolio_Pic.jpg"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export default function Hero() {
  return (
    <section className="section-shell overflow-hidden">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="section-inner text-center"
      >
        <motion.div variants={item} className="mb-8">
          <Image
            src={portfolioPic}
            alt="Arjun Sharma"
            width={150}
            height={150}
            priority
            className="mx-auto rounded-full border border-slate-200 bg-white object-cover shadow-[0_18px_45px_rgba(15,23,42,0.12)] ring-8 ring-white/60 dark:border-slate-700 dark:bg-slate-900 dark:ring-slate-950/40"
          />
        </motion.div>

        <motion.p variants={item} className="section-kicker mb-4 text-center">
          Learning. Building. Iterating.
        </motion.p>

        <motion.h1
          variants={item}
          className="mx-auto max-w-4xl text-4xl font-semibold tracking-[-0.06em] text-slate-900 md:text-6xl dark:text-slate-100"
        >
          Arjun Sharma
        </motion.h1>

        <motion.p variants={item} className="mx-auto mt-5 max-w-2xl text-base text-slate-600 md:text-xl dark:text-slate-300">
          PES University &middot; Electronics &amp; Communication Engineering &middot; Minor in Computer Science
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-[0_18px_35px_rgba(37,99,235,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-500 dark:bg-blue-500 dark:hover:bg-blue-400"
          >
            Get in touch
          </a>
          <a
            href="https://www.linkedin.com/in/arjunnn-sharmaa/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href="https://github.com/arjsh16"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
          >
            <FaGithub size={18} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
