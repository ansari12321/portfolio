"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type ProjectCategory = "All Projects" | "Backend" | "AI" | "Data Analysis";

const projects = [
  {
    title: "Course Management API",
    description: "A robust role-based Course Management REST API with built-in role-based access control. With user authentication, structured modules, and an interactive learning path, it offers a complete overview of educational progress.",
    tech: ["Django", "JWT Auth", "REST API", "Caching"],
    categories: ["Backend", "API Integration"],
    image: "/course_management_ui.png",
    featured: true,
    category: "Backend",
    sourceUrl: "https://github.com/ansari12321/Online-Course-Management-System",
  },
  {
    title: "AI Hotel Assistant",
    description: "An AI-powered virtual assistant tailored for hotel management and guest services. This project leverages natural language processing to fetch real-time booking results based on user queries, present detailed room views, and display service info.",
    tech: ["Python", "Django", "NLP"],
    categories: ["AI", "Web App"],
    image: "/ai_hotel_assistant_ui.png",
    featured: false,
    category: "AI",
    sourceUrl: "https://github.com/ansari12321/Chatboat",
  },
  {
    title: "EarthShake Visualizer",
    description: "Comprehensive data analysis and visualization dashboard of global earthquake data over 30 days. It uses powerful libraries to map out tectonic correlations, severity, and helps researchers monitor and analyze global seismic activity.",
    tech: ["Python", "Pandas", "Data Analysis", "Seaborn"],
    categories: ["Data Analysis", "Data Visualization"],
    image: "/earthshake_app_ui.png",
    featured: true,
    category: "Data Analysis",
    sourceUrl: "https://github.com/ansari12321/EarthShake-30-Days-of-Big-Quakes-",
  },
];

const filters: ProjectCategory[] = ["All Projects", "Backend", "AI", "Data Analysis"];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All Projects");

  const filteredProjects = projects.filter(
    (project) => activeFilter === "All Projects" || project.category === activeFilter
  );

  return (
    <section id="projects" className="py-24 bg-[#0B1120] relative border-t border-slate-800/50">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              Featured
            </span>{" "}
            Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full mb-6" />
          <p className="text-slate-400 text-base md:text-lg max-w-2xl">
            A showcase of my work spanning web applications, APIs, and data analysis systems.
          </p>
        </motion.div>

        {/* Project Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-16"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.3)]"
                  : "bg-[#111827] border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-indigo-500/50"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col rounded-2xl bg-[#111827] border border-slate-800 overflow-hidden hover:border-indigo-500/30 transition-colors"
              >
                {/* Image Section */}
                <div className="relative h-64 w-full overflow-hidden bg-zinc-900 border-b border-slate-800 p-2">
                  <div className="relative w-full h-full rounded-t-xl overflow-hidden shadow-inner">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    {project.featured && (
                      <div className="absolute top-4 right-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                        Featured
                      </div>
                    )}
                    <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
                      {project.categories.map((cat) => (
                        <span key={cat} className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 text-slate-200 text-xs font-semibold px-3 py-1 rounded-full">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold text-blue-400 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm mb-6 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium text-slate-300 bg-slate-800 px-3 py-1.5 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                    <button className="flex-1 flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors text-sm">
                      Live Demo
                    </button>
                    <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center bg-transparent border border-slate-700 hover:border-indigo-500 text-slate-300 hover:text-white font-semibold py-3 px-4 rounded-lg transition-colors text-sm text-center">
                      Source Code
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
