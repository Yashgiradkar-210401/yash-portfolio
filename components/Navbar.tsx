"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-[#0b1120]/95 backdrop-blur">
      <div className="container-custom flex h-16 items-center justify-between">
        <a
          href="#"
          className="text-lg font-bold tracking-wide"
        >
          Yash Giradkar
        </a>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#about" className="text-sm transition hover:text-blue-400">
            About
          </a>

          <a href="#focus" className="text-sm transition hover:text-blue-400">
            Focus
          </a>

          <a
            href="#experience"
            className="text-sm transition hover:text-blue-400"
          >
            Experience
          </a>

          <a
            href="#projects"
            className="text-sm transition hover:text-blue-400"
          >
            Projects
          </a>

          <a
            href="#skills"
            className="text-sm transition hover:text-blue-400"
          >
            Skills
          </a>

          <a
            href="#timeline"
            className="text-sm transition hover:text-blue-400"
          >
            Timeline
          </a>

          <a
            href="#resume"
            className="text-sm transition hover:text-blue-400"
          >
            Resume
          </a>

          <a
            href="#contact"
            className="text-sm transition hover:text-blue-400"
          >
            Contact
          </a>
        </nav>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="border-t border-gray-800 bg-[#0b1120] md:hidden">
          <div className="container-custom flex flex-col py-4">
            <a href="#about" onClick={closeMenu} className="py-3">
              About
            </a>

            <a href="#focus" onClick={closeMenu} className="py-3">
              Focus
            </a>

            <a href="#experience" onClick={closeMenu} className="py-3">
              Experience
            </a>

            <a href="#projects" onClick={closeMenu} className="py-3">
              Projects
            </a>

            <a href="#skills" onClick={closeMenu} className="py-3">
              Skills
            </a>

            <a href="#timeline" onClick={closeMenu} className="py-3">
              Timeline
            </a>

            <a href="#resume" onClick={closeMenu} className="py-3">
              Resume
            </a>

            <a href="#contact" onClick={closeMenu} className="py-3">
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}