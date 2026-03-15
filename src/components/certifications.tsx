"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const certificates = [
  {
    title: "Successful Career Development",
    issuer: "Coursera",
    date: "Mar 2026",
    description: "Course authorized by Kennesaw State University covering professional skills and successful career development strategies.",
    image: "/cert_career.png",
    link: "https://coursera.org/verify/0S1DG0W2KWJK",
  },
  {
    title: "Introduction to Hardware and Operating Systems",
    issuer: "Coursera",
    date: "Sep 2024",
    description: "IBM authorized credential covering the core fundamentals of computer hardware components and operating systems architecture.",
    image: "/cert_hardware.png",
    link: "https://coursera.org/verify/K5TFYNNA82E0",
  },
  {
    title: "Build Generative AI Apps and Solutions with No-Code Tools",
    issuer: "Udemy",
    date: "Sep 2025",
    description: "Advanced guide to building and deploying Generative AI applications utilizing modern no-code platforms and intelligent workflows.",
    image: "/cert_genai.png",
    link: "https://ude.my/UC-a6c7df76-3428-4efa-9e6d-54958ae5acff",
  },
  {
    title: "Computational Theory: Language Principle & Finite Automata Theory",
    issuer: "Infosys",
    date: "Aug 2025",
    description: "Deep dive into computational theory, automata, and fundamental programming language principles provided by Infosys Springboard.",
    image: "/cert_computational.png",
    link: "https://verify.onwingspan.com",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-[rgb(11,17,32)] relative border-t border-slate-800/50">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              Certifications
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full mb-6" />
          <p className="text-slate-300 text-lg max-w-3xl">
            Professional credentials that validate my technical expertise and continuous learning journey.
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {certificates.map((cert, index) => (
            <motion.a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              key={cert.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col rounded-xl bg-[#111827] border border-slate-800 overflow-hidden hover:border-indigo-500/50 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(79,70,229,0.15)] hover:-translate-y-2 relative"
            >
              {/* Image Banner */}
              <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  className="object-cover object-top filter brightness-95 group-hover:brightness-100 transition-all duration-500 group-hover:scale-105"
                />
                
                {/* Issuer Badge overlay */}
                <div className="absolute top-4 left-4 bg-indigo-600 font-bold text-white text-xs px-3 py-1 rounded-full shadow-lg z-10">
                  {cert.issuer}
                </div>

                {/* Faded bottom gradient on image for date clarity */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#111827] to-transparent z-10 opacity-70" />
                <div className="absolute bottom-3 right-4 text-white text-sm font-bold z-20 drop-shadow-md">
                  {cert.date}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-blue-400 leading-tight mb-3 line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6 line-clamp-4 flex-grow">
                  {cert.description}
                </p>

                {/* Sub Metadata */}
                <div className="flex justify-between items-center text-xs font-semibold text-slate-500 mt-auto pt-4 border-t border-slate-800/60">
                  <span className="uppercase tracking-wider">{cert.issuer}</span>
                  <span>{cert.date}</span>
                </div>
              </div>

              {/* Hover to view details footer */}
              <div className="w-full py-2.5 bg-slate-800/40 text-center text-xs text-slate-500 font-bold uppercase tracking-widest group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                Hover to view details
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
