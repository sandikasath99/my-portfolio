"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-20 lg:px-28 backdrop-blur-sm">
        <a href="/" className="text-white text-xl font-bold tracking-tight select-none">
          Planet<span className="text-orange-400">Team</span><span className="text-orange-400">.</span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          <ul className="flex items-center gap-10 text-white text-sm font-medium">
            {["About", "Expertise", "Works", "Process", "Testimonials"].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="hover:text-white/70 transition-colors duration-200">
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="flex items-center gap-2 rounded-full border border-white px-5 py-2 text-sm font-semibold text-white hover:bg-white hover:text-orange-600 transition-all duration-300 group"
          >
            Get In Touch
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 group-hover:bg-orange-600 transition-colors duration-300 text-white text-xs">
              →
            </span>
          </a>
        </div>

        <button
          className="md:hidden text-white p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu — fullscreen overlay */}
      <div
        className={`fixed inset-0 z-50 md:hidden flex flex-col px-6 py-8 bg-black/95 backdrop-blur-lg transition-all duration-500 ease-in-out
          ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        <div className="flex items-center justify-between mb-12">
          <a href="/" className="text-white text-xl font-bold tracking-tight select-none">
            Planet<span className="text-orange-400">Team</span><span className="text-orange-400">.</span>
          </a>
          <button onClick={() => setMenuOpen(false)} className="text-white/60 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-2 flex-1">
          {["About", "Expertise", "Works", "Process", "Testimonials"].map((item, i) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-white/80 hover:text-orange-400 transition-colors border-b border-white/5 py-5 text-xl font-semibold"
              style={{
                transform: menuOpen ? "translateY(0)" : "translateY(-40px)",
                opacity: menuOpen ? 1 : 0,
                transition: `transform 500ms cubic-bezier(0.16,1,0.3,1) ${i * 80}ms, opacity 400ms ease ${i * 80}ms, color 200ms`,
              }}
            >
              {item}
            </a>
          ))}
        </div>

        <div
          className="mt-8"
          style={{
            transform: menuOpen ? "translateY(0)" : "translateY(20px)",
            opacity: menuOpen ? 1 : 0,
            transition: `transform 500ms cubic-bezier(0.16,1,0.3,1) 360ms, opacity 400ms ease 360ms`,
          }}
        >
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="group flex items-center justify-center gap-3 w-full rounded-full bg-orange-500 hover:bg-orange-600 transition-colors duration-300 pl-6 pr-2 py-3 text-sm font-semibold text-white"
          >
            Get In Touch
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-orange-500 overflow-hidden relative">
              <svg className="w-3.5 h-3.5 absolute transition-all duration-300 ease-in-out group-hover:translate-x-7 group-hover:opacity-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              <svg className="w-3.5 h-3.5 absolute -translate-x-7 opacity-0 transition-all duration-300 ease-in-out group-hover:translate-x-0 group-hover:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </>
  );
}