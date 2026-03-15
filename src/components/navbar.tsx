"use client";

import * as React from "react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = React.useState(false);
  const [atTop, setAtTop] = React.useState(true);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setAtTop(latest < 50);
  });

  const links = [
    { href: "#home", label: "Home", active: true },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#resume", label: "Resume" },
    { href: "#certifications", label: "Certifications" },
    { href: "#contact", label: "Contact" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - 80, // Offset for navbar
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        atTop ? "bg-transparent py-6" : "glass py-4 border-b border-zinc-200 dark:border-zinc-800"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tighter text-white">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">HA</span> Portfolio
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className={`text-sm font-medium transition-colors ${
                link.active 
                  ? "bg-indigo-600 text-white px-4 py-1.5 rounded-full shadow-md" 
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>
        
        {/* Mobile Nav would go here, simplified for now: */}
        <div className="flex md:hidden items-center gap-4">
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}
