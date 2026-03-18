"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, Flame, Lightbulb, Trophy, Award, Download } from "lucide-react";
import { useState } from "react";

const tabs = ["Education", "Achievements", "Extracurricular"];

export function Resume() {
  const [activeTab, setActiveTab] = useState("Education");

  return (
    <section id="resume" className="py-24 bg-[#0B1120] relative border-t border-slate-800/50">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            My <span className="text-indigo-500 underline decoration-indigo-500 decoration-4 underline-offset-[12px]">Resume</span>
          </h2>
          <a 
            href="/Hasamuddin_Ansari_CV.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-bold shadow-[0_0_15px_rgba(79,70,229,0.4)] transition-all hover:shadow-[0_0_25px_rgba(79,70,229,0.6)] hover:-translate-y-1"
          >
            <Download className="w-5 h-5 group-hover:animate-bounce" />
            View Full CV (PDF)
          </a>
        </motion.div>

        {/* Contact Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-14"
        >
          <a
            href="mailto:ansarihasamuddin852@gmail.com"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111827] border border-slate-800 text-slate-300 hover:text-white hover:border-indigo-500/50 transition-colors text-sm font-medium"
          >
            <Mail className="w-4 h-4 text-indigo-400" />
            ansarihasamuddin852@gmail.com
          </a>
          <a
            href="tel:+918874167474"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111827] border border-slate-800 text-slate-300 hover:text-white hover:border-indigo-500/50 transition-colors text-sm font-medium"
          >
            <Phone className="w-4 h-4 text-emerald-400" />
            +91-8874167474
          </a>
          <a
            href="https://linkedin.com/in/hasamuddin"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111827] border border-slate-800 text-slate-300 hover:text-white hover:border-indigo-500/50 transition-colors text-sm font-medium"
          >
            <Linkedin className="w-4 h-4 text-blue-500" />
            LinkedIn
          </a>
          <a
            href="https://github.com/ansari12321"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111827] border border-slate-800 text-slate-300 hover:text-white hover:border-indigo-500/50 transition-colors text-sm font-medium"
          >
            <Github className="w-4 h-4 text-slate-300" />
            GitHub
          </a>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-6 mb-10"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 ${
                activeTab === tab
                  ? "bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.3)]"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-4xl mx-auto space-y-6"
        >
          {activeTab === "Extracurricular" && (
            <>
              {/* Card 1 */}
              <div className="bg-[#111827]/80 border border-slate-800 rounded-xl p-6 hover:border-indigo-500/30 transition-colors">
                <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-3">
                  <div>
                    <span className="text-xs font-bold tracking-wider text-indigo-400 uppercase mb-2 block">
                      Training
                    </span>
                    <h3 className="text-xl font-bold text-white mb-1">
                      From Data to Insights: A Hands-on Approach to Data Science
                    </h3>
                    <p className="text-slate-400 font-medium">Lovely Professional University</p>
                  </div>
                  <div className="text-indigo-400 text-sm font-medium font-mono whitespace-nowrap">
                    Jun 2025 - Jul 2025
                  </div>
                </div>
                <ul className="list-disc list-outside ml-5 space-y-2 text-slate-300 mt-4 leading-relaxed marker:text-slate-600 mb-4">
                  <li>Gained practical hands-on experience in data cleaning, preprocessing, and exploratory data analysis.</li>
                  <li>Worked on real-world datasets to extract meaningful insights and build predictive models.</li>
                  <li>Improved skills in analytics reporting, data visualization, and result interpretation techniques.</li>
                  <li>Executed end-to-end machine learning processes using Python and libraries such as Pandas, NumPy, and Scikit-Learn.</li>
                </ul>
              </div>
            </>
          )}

          {activeTab === "Education" && (
            <>
              {/* Education Card 1 */}
              <div className="bg-[#111827]/80 border border-slate-800 rounded-xl p-7 hover:border-indigo-500/30 transition-colors">
                <div className="flex flex-col md:flex-row justify-between md:items-start gap-2 mb-2">
                  <h3 className="text-xl font-bold text-blue-300">
                    Lovely Professional University
                  </h3>
                  <div className="text-indigo-400 text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/10 whitespace-nowrap">
                    Aug 2023 – Present
                  </div>
                </div>
                <p className="text-slate-400 text-sm font-medium mb-3">Phagwara, Punjab</p>
                <div className="space-y-1">
                  <p className="text-slate-200 font-medium">Bachelor of Technology - Computer Science and Engineering</p>
                  <p className="text-slate-400 text-sm">CGPA: 6.38</p>
                </div>
              </div>

              {/* Education Card 2 */}
              <div className="bg-[#111827]/80 border border-slate-800 rounded-xl p-7 hover:border-indigo-500/30 transition-colors">
                <div className="flex flex-col md:flex-row justify-between md:items-start gap-2 mb-2">
                  <h3 className="text-xl font-bold text-blue-300">
                    MPIC
                  </h3>
                  <div className="text-indigo-400 text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/10 whitespace-nowrap">
                    April 2021 - March 2022
                  </div>
                </div>
                <p className="text-slate-400 text-sm font-medium mb-3">Deoria, Uttar Pradesh</p>
                <div className="space-y-1">
                  <p className="text-slate-200 font-medium">Intermediate (PCM)</p>
                  <p className="text-slate-400 text-sm">Percentage: 77%</p>
                </div>
              </div>

              {/* Education Card 3 */}
              <div className="bg-[#111827]/80 border border-slate-800 rounded-xl p-7 hover:border-indigo-500/30 transition-colors">
                <div className="flex flex-col md:flex-row justify-between md:items-start gap-2 mb-2">
                  <h3 className="text-xl font-bold text-blue-300">
                    MPIC
                  </h3>
                  <div className="text-indigo-400 text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/10 whitespace-nowrap">
                    April 2019 - March 2020
                  </div>
                </div>
                <p className="text-slate-400 text-sm font-medium mb-3">Deoria, Uttar Pradesh</p>
                <div className="space-y-1">
                  <p className="text-slate-200 font-medium">Matriculation</p>
                  <p className="text-slate-400 text-sm">Percentage: 90.5%</p>
                </div>
              </div>
            </>
          )}

          {activeTab === "Achievements" && (
            <>
              {/* HackerRank Achievement */}
              <div className="bg-[#111827]/80 border border-slate-800 rounded-xl p-6 hover:border-indigo-500/30 transition-colors flex flex-col md:flex-row gap-5 items-start">
                <div className="w-12 h-12 rounded-full bg-[#1e293b] shrink-0 flex items-center justify-center">
                  <Award className="w-5 h-5 text-yellow-500" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row justify-between md:items-start gap-2 mb-2">
                    <h3 className="text-xl font-bold text-blue-300">4★ Badge on HackerRank</h3>
                    <div className="text-indigo-400 text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/10 whitespace-nowrap self-start">
                      Current
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Earned a 4★ badge on HackerRank for consistent performance in competitive programming across three programming languages.
                  </p>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
