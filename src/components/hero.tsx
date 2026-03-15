"use client";

import { motion } from "framer-motion";

import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 bg-[#0B1120]">
      {/* Background radial gradient to subtle match the deep dark space look */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-[#0B1120] to-[#0B1120]"></div>

      <div className="container mx-auto px-4 z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-6 relative"
        >
          <div className="relative h-32 w-32 md:h-44 md:w-44 rounded-full overflow-hidden shadow-[0_0_20px_rgba(79,70,229,0.2)]">
            <Image
              src="/profile.jpg"
              alt="Hasamuddin Ansari"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 leading-tight text-white flex flex-col items-center"
        >
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 mb-2">
            Hasamuddin Ansari
          </span>
          <span className="block text-2xl md:text-3xl lg:text-3xl mt-2 font-normal text-zinc-300 tracking-wide flex items-center gap-1">
            Data Analyst | Backend Python Developer <span className="text-indigo-500 font-bold animate-pulse text-4xl leading-none -mt-1">|</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          className="text-base md:text-lg text-zinc-400 max-w-2xl mb-10 font-normal leading-relaxed text-center"
        >
          Transforming raw data into actionable insights and building scalable backend systems. I specialize in analyzing real-world datasets and developing intelligent, data-driven applications.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.35 }}
          className="mb-12 flex flex-wrap justify-center gap-3 max-w-2xl"
        >
          {["Python", "Django", "SQL", "Data Analysis", "Machine Learning", "EDA", "REST APIs"].map((skill) => (
            <span 
              key={skill} 
              className="px-4 py-1.5 rounded-full bg-[#1e293b]/80 border border-indigo-900/50 text-indigo-300 text-sm font-medium hover:bg-indigo-900/40 hover:text-indigo-200 transition-colors cursor-default"
            >
              {skill}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <Link
            href="#projects"
            className="flex items-center justify-center h-12 px-8 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors w-full sm:w-auto min-w-[160px]"
          >
            View My Work
          </Link>
          <Link
            href="#contact"
            className="flex items-center justify-center h-12 px-8 rounded-lg bg-transparent border-2 border-slate-700 text-white font-medium hover:border-indigo-500 transition-colors w-full sm:w-auto min-w-[160px]"
          >
            Contact Me
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
