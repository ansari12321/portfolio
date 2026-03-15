"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Code2, Database, Layout, Terminal, Server, BarChart, PenTool } from "lucide-react";

const skillsData = [
  { name: "Python", category: "Programming Languages", percentage: 85, icon: Code2, color: "text-yellow-400", bg: "bg-yellow-400/10" },
  { name: "SQL", category: "Databases", percentage: 90, icon: Database, color: "text-blue-400", bg: "bg-blue-400/10" },
  { name: "C++", category: "Programming Languages", percentage: 75, icon: Code2, color: "text-blue-500", bg: "bg-blue-500/10" },
  { name: "C", category: "Programming Languages", percentage: 70, icon: Code2, color: "text-blue-600", bg: "bg-blue-600/10" },
  { name: "JavaScript", category: "Programming Languages", percentage: 80, icon: Code2, color: "text-yellow-300", bg: "bg-yellow-300/10" },
  { name: "Django", category: "Backend", percentage: 80, icon: Server, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { name: "Node.js", category: "Backend", percentage: 70, icon: Server, color: "text-green-500", bg: "bg-green-500/10" },
  { name: "React.js", category: "Frontend", percentage: 80, icon: Layout, color: "text-cyan-400", bg: "bg-cyan-400/10" },
  { name: "HTML & CSS", category: "Frontend", percentage: 90, icon: Layout, color: "text-orange-500", bg: "bg-orange-500/10" },
  { name: "MongoDB", category: "Databases", percentage: 75, icon: Database, color: "text-green-600", bg: "bg-green-600/10" },
  { name: "MySQL", category: "Databases", percentage: 80, icon: Database, color: "text-blue-400", bg: "bg-blue-400/10" },
  { name: "Pandas", category: "Data Analytics", percentage: 85, icon: BarChart, color: "text-purple-400", bg: "bg-purple-400/10" },
  { name: "Power BI", category: "Data Analytics", percentage: 75, icon: BarChart, color: "text-yellow-500", bg: "bg-yellow-500/10" },
  { name: "Excel", category: "Data Analytics", percentage: 90, icon: BarChart, color: "text-green-600", bg: "bg-green-600/10" },
  { name: "Git", category: "Tools", percentage: 85, icon: Terminal, color: "text-orange-600", bg: "bg-orange-600/10" },
  { name: "Jupyter", category: "Tools", percentage: 80, icon: PenTool, color: "text-orange-400", bg: "bg-orange-400/10" },
];

const categories = ["All Skills", "Programming Languages", "Data Analytics", "Backend", "Frontend", "Databases", "Tools"];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState("All Skills");

  const filteredSkills = activeCategory === "All Skills" 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="py-24 bg-[#0B1120] relative border-t border-slate-800/50">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              Technical
            </span>{" "}
            Arsenal
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full mb-6" />
          <p className="text-slate-400 text-base md:text-lg max-w-2xl">
            A showcase of technologies I&apos;ve mastered on my journey as a data analyst and developer.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                activeCategory === category
                  ? "bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.3)]"
                  : "bg-[#111827] border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-indigo-500/50"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-[#111827] border border-slate-800 rounded-xl p-5 hover:border-indigo-500/30 transition-colors flex flex-col"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${skill.bg} ${skill.color}`}>
                  <skill.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="text-lg font-bold text-white">{skill.name}</h3>
                    <span className="text-indigo-400 font-mono text-sm font-semibold">{skill.percentage}%</span>
                  </div>
                  {/* Progress Bar Container */}
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-auto text-right">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{skill.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
