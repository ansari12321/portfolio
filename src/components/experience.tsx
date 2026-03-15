"use client";

import { motion } from "framer-motion";
import { GraduationCap, Trophy, Award, Calendar } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4">
            Journey & Growth
          </h2>
          <div className="w-12 h-1 bg-zinc-900 dark:bg-zinc-100 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education & Achievements Column */}
          <div className="space-y-12">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-zinc-900 dark:text-zinc-100" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Education</h3>
              </div>

              <div className="relative pl-6 border-l-2 border-zinc-200 dark:border-zinc-800 pb-8">
                <div className="absolute w-3 h-3 bg-zinc-900 dark:bg-zinc-100 rounded-full -left-[7px] top-2 shadow-[0_0_0_4px_var(--bg-opacity)] bg-white dark:bg-zinc-900" />
                <h4 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">
                  B.Tech Computer Science and Engineering
                </h4>
                <div className="text-lg text-zinc-600 dark:text-zinc-400 font-medium mb-3 flex items-center gap-2">
                  <span className="text-zinc-900 dark:text-zinc-300 font-semibold">Lovely Professional University</span>
                  <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">•</span>
                  <span className="sm:inline hidden italic text-zinc-500 text-sm">2023 – Present</span>
                </div>
                <div className="sm:hidden flex items-center gap-2 text-zinc-500 text-sm italic mb-4">
                  <Calendar className="w-4 h-4" /> 2023 – Present
                </div>
                <div className="space-y-2">
                  <p className="text-zinc-600 dark:text-zinc-400 font-medium">
                    <strong className="text-zinc-800 dark:text-zinc-200">Specialization:</strong> Backend Development & Data Structures
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400 font-medium">
                    <strong className="text-zinc-800 dark:text-zinc-200">Relevant Coursework:</strong> Machine Learning, Data Structures & Algorithms, Database Management Systems, Advanced Mathematics.
                  </p>
                </div>
              </div>

              <div className="relative pl-6 border-l-2 border-zinc-200 dark:border-zinc-800">
                <div className="absolute w-3 h-3 bg-zinc-900 dark:bg-zinc-100 rounded-full -left-[7px] top-2 shadow-[0_0_0_4px_var(--bg-opacity)] bg-white dark:bg-zinc-900" />
                <h4 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">
                  Higher Secondary Education
                </h4>
                <div className="text-lg text-zinc-600 dark:text-zinc-400 font-medium mb-3 flex items-center gap-2">
                  <span className="text-zinc-900 dark:text-zinc-300 font-semibold">High School</span>
                  <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">•</span>
                  <span className="sm:inline hidden italic text-zinc-500 text-sm">Graduated 2023</span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 font-medium">
                  Core focus on Mathematics, Physics, and Computer Science laying the foundation for analytical thinking.
                </p>
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                  <Trophy className="h-6 w-6 text-zinc-900 dark:text-zinc-100" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Achievements</h3>
              </div>

              <div className="space-y-4">
                <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 hover:bg-zinc-100 dark:hover:bg-zinc-950 transition-colors group">
                  <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2 flex items-center gap-2">
                    <span className="text-yellow-500 group-hover:scale-110 transition-transform">★★★★</span>
                    HackerRank Badge
                  </h4>
                  <p className="text-zinc-600 dark:text-zinc-400 font-medium">
                    4★ badge for competitive programming, demonstrating strong algorithmic problem-solving skills in C++.
                  </p>
                </div>

                <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 hover:bg-zinc-100 dark:hover:bg-zinc-950 transition-colors group">
                  <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2 flex items-center gap-2">
                    <span className="text-orange-500 font-mono font-black text-xl">L</span>
                    LeetCode Problem Solver
                  </h4>
                  <p className="text-zinc-600 dark:text-zinc-400 font-medium">
                    Active participant in competitive programming, consistently solving DSA challenges and refining algorithmic efficiency.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Certifications Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                <Award className="h-6 w-6 text-zinc-900 dark:text-zinc-100" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Certifications</h3>
            </div>

            <div className="space-y-4">
              {[
                { title: "Successful Career Development", issuer: "Coursera", color: "blue" },
                { title: "Introduction to Hardware and Operating Systems", issuer: "Coursera", color: "blue" },
                { title: "Build Generative AI Apps with No-Code Tools", issuer: "Udemy", color: "purple" },
                { title: "Finite Automata & Language Theory", issuer: "Infosys", color: "emerald" },
              ].map((cert, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 flex items-center gap-4 group"
                >
                  <div className={`hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700`}>
                    <Award className="h-5 w-5 text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-md font-bold text-zinc-900 dark:text-zinc-100 leading-tight mb-1 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">
                      {cert.title}
                    </h4>
                    <span className="text-sm font-semibold tracking-wide text-zinc-500 dark:text-zinc-500 uppercase">
                      {cert.issuer}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
