"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Briefcase, Laptop, BookOpen, Music } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-[#0B1120] relative border-t border-slate-800/50">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col items-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              About
            </span>{" "}
            Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left Column (1/3) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* Quick Facts Card */}
            <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 hover:border-indigo-500/30 transition-colors">
              <h3 className="text-xl font-semibold text-white mb-6">Quick Facts</h3>
              
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Location</p>
                    <p className="text-sm font-medium text-slate-200">Uttar Pradesh, India</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Education</p>
                    <p className="text-sm font-medium text-slate-200">Pursuing B.Tech in CS</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Experience</p>
                    <p className="text-sm font-medium text-slate-200">2+ Years</p>
                  </div>
                </div>
              </div>
            </div>

            {/* When I'm Not Coding Card */}
            <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 hover:border-indigo-500/30 transition-colors">
              <h3 className="text-xl font-semibold text-white mb-6">When I&apos;m Not Coding</h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                  <Laptop className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-medium text-slate-200">Surfing Web</span>
                </div>
                <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                  <BookOpen className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-medium text-slate-200">Reading</span>
                </div>
                <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                  <Music className="w-5 h-5 text-purple-400" />
                  <span className="text-sm font-medium text-slate-200">Music</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (2/3) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* My Journey Card */}
            <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 md:p-8 hover:border-indigo-500/30 transition-colors text-slate-300 leading-relaxed">
              <h3 className="text-2xl font-semibold text-blue-400 mb-6">My Journey</h3>
              <p className="mb-4">
                Hello! I&apos;m <span className="text-indigo-400 font-medium text-lg">Hasamuddin Ansari</span>, a Computer Science student and aspiring Data Analyst with a strong interest in extracting meaningful insights from data and building backend systems that support data-driven applications.
              </p>
              <p className="mb-4">
                My primary focus is data analysis using Python, SQL, and analytical tools to explore datasets, identify patterns, and generate actionable insights. I enjoy working with real-world data, performing exploratory data analysis (EDA), and communicating findings through clear visualizations and reports.
              </p>
              <p>
                Alongside analytics, I also work as a Backend Python Developer using Django and Django REST Framework. I build secure and scalable APIs that power applications and allow data to be processed, analyzed, and delivered efficiently.
              </p>
            </div>

            {/* My Approach Card */}
            <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 md:p-8 hover:border-indigo-500/30 transition-colors text-slate-300 leading-relaxed">
              <h3 className="text-2xl font-semibold text-blue-400 mb-6">My Approach</h3>
              <p className="mb-4">
                By combining data analytics with backend development, I aim to create intelligent systems where data not only informs decisions but also powers real-world applications.
              </p>
              <p>
                I am continuously improving my skills in data analytics, backend development, and problem solving through real-world projects and hands-on experimentation with datasets. Every line of code I write aims to solve real problems and enhance data-driven decisions.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
