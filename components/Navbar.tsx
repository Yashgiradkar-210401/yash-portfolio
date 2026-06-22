"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#focus", label: "Focus" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#timeline", label: "Timeline" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-blue-400/10 bg-[#060d1a]/90 backdrop-blur-xl shadow-lg shadow-black/20"
            : "bg-[#060d1a]/70 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Brand */}
            <a
              href="#"
              onClick={() => setIsOpen(false)}
              className="text-base font-semibold gradient-text-blue"
            >
              Yash Giradkar
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-sm text-slate-400 rounded-lg transition-all duration-200 hover:text-white hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Mobile Toggle */}
            <button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <span className="text-lg leading-none">
                {isOpen ? "✕" : "☰"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#060d1a] md:hidden"
          style={{ top: "64px" }}
        >
          <div className="h-full overflow-y-auto">
            <nav className="flex flex-col px-6 pt-4 pb-10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between py-4 text-base font-medium text-slate-300 border-b border-white/5 hover:text-blue-400 transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-slate-600 text-sm">→</span>
                </a>
              ))}

              {/* Mobile CTA */}
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href="/resume/Yash_Giradkar_Resume.pdf"
                  download
                  onClick={() => setIsOpen(false)}
                  className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-center text-sm font-semibold text-white"
                >
                  ⬇ Download Resume
                </a>

                <a
                  href="https://www.linkedin.com/in/yash-giradkar-a9725021b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full rounded-xl border border-white/10 px-6 py-3 text-center text-sm font-semibold text-slate-300"
                >
                  LinkedIn →
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}