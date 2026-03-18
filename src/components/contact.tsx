"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0B1120] relative border-t border-slate-800/50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">In Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full mb-6" />
          <p className="text-slate-400 text-base md:text-lg max-w-2xl">
            Have a question or want to work together? Fill out the form below or reach out directly through my contact information.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 bg-[#0B1120]">
          {/* Left Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3 bg-[#111827] border border-slate-800 rounded-2xl p-8 shadow-lg"
          >
            <form className="space-y-6 flex flex-col h-full justify-between">
              <div>
                <div className="mb-6">
                  <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Your name"
                    className="w-full bg-[#1e293b]/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="your.email@example.com"
                    className="w-full bg-[#1e293b]/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Your message..."
                    className="w-full bg-[#1e293b]/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none"
                  ></textarea>
                </div>
              </div>
              <button
                type="button"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-6 rounded-lg transition-colors mt-auto text-center shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] hover:-translate-y-0.5"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Right Column - Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 bg-[#111827] border border-slate-800 rounded-2xl p-8 shadow-lg flex flex-col"
          >
            <h3 className="text-xl font-bold text-blue-400 mb-8">Contact Information</h3>

            <div className="space-y-8 flex-1">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#1e293b] flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/20 transition-colors">
                  <Mail className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-300 mb-1 block">Email</p>
                  <a href="mailto:ansarihasamuddin852@gmail.com" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm break-all">
                    ansarihasamuddin852@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#1e293b] flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/20 transition-colors">
                  <Phone className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-300 mb-1 block">Phone</p>
                  <a href="tel:+918874167474" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm">
                    +91-8874167474
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#1e293b] flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/20 transition-colors">
                  <Linkedin className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-300 mb-1 block">LinkedIn</p>
                  <a href="https://linkedin.com/in/hasamuddinLinkedin" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm break-all">
                    linkedin.com/in/hasamuddinLinkedin
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#1e293b] flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/20 transition-colors">
                  <Github className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-300 mb-1 block">GitHub</p>
                  <a href="https://github.com/ansari12321" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm break-all">
                    github.com/ansari12321
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-800">
              <p className="text-sm font-semibold text-white mb-4">Follow Me</p>
              <div className="flex items-center gap-3">
                <a href="#" className="w-10 h-10 rounded-full bg-[#1e293b] flex items-center justify-center text-slate-400 hover:bg-slate-700 hover:text-white transition-colors">
                  <span className="font-bold text-sm">T</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#1e293b] flex items-center justify-center text-slate-400 hover:bg-slate-700 hover:text-white transition-colors">
                  <span className="font-bold text-sm">I</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
