"use client";

import { useScrollReveal } from "@/app/hooks/useScrollReveal";

export default function AboutMe() {
  const labelRef    = useScrollReveal({ delay: 0 });
  const headlineRef = useScrollReveal({ delay: 80 });
  const descRef     = useScrollReveal({ delay: 160 });
  const ctaRef      = useScrollReveal({ delay: 240 });
  const card1Ref    = useScrollReveal({ delay: 100 });
  const card2Ref    = useScrollReveal({ delay: 220 });
  const card3Ref    = useScrollReveal({ delay: 340 });

  return (
    <section id="about" className="bg-[#0d0d0d] px-8 md:px-20 lg:px-28 pt-20 pb-16">

      {/* Top row */}
      <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-16 mb-12">

        {/* Left: headline */}
        <div className="flex-1">
          <div ref={labelRef}>
            <p className="text-orange-500 text-sm font-semibold mb-4 tracking-wide">About Me</p>
          </div>
          <div ref={headlineRef}>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-white leading-[1.15]">
              Designing experiences<br />
              that make sense <span className="text-orange-500">—</span><br />
              not noise.
            </h2>
          </div>
        </div>

        {/* Right: description + CTA */}
        <div className="flex-1 flex flex-col justify-between gap-8 md:pt-8">
          <div ref={descRef}>
            <p className="text-white text-xl md:text-2xl font-regular leading-snug">
              I'm a UI/UX Engineer and Researcher focused on building user-centered digital products.
            </p>
          </div>
          <div ref={ctaRef} className="flex items-center justify-between gap-4">
            <p className="text-white/40 text-sm leading-relaxed">
              Let's Build Something<br />Meaningfull Together
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-orange-500 hover:bg-orange-600 transition-colors duration-300 pl-6 pr-2 py-2 text-sm font-semibold text-white shrink-0"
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
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Card 1 */}
        <div ref={card1Ref} className="group relative rounded-2xl overflow-hidden min-h-[400px] flex flex-col justify-end p-6 cursor-pointer">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-110"
             style={{ backgroundImage: "url('/card (2).jpg')" }} />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />
          <svg className="absolute inset-0 w-full h-full -z-10" viewBox="0 0 320 310" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="bg1" cx="50%" cy="40%" r="70%"><stop offset="0%" stopColor="#888" /><stop offset="100%" stopColor="#1a1a1a" /></radialGradient>
              <radialGradient id="circle1a" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ccc" /><stop offset="100%" stopColor="#555" /></radialGradient>
              <radialGradient id="circle1b" cx="40%" cy="35%" r="60%"><stop offset="0%" stopColor="#aaa" /><stop offset="100%" stopColor="#333" /></radialGradient>
            </defs>
            <rect width="320" height="310" fill="url(#bg1)" />
            <circle cx="160" cy="110" r="95" fill="url(#circle1a)" opacity="0.5" />
            <circle cx="160" cy="95" r="60" fill="url(#circle1b)" opacity="0.7" />
            <ellipse cx="80" cy="260" rx="110" ry="60" fill="#2a2a2a" opacity="0.8" />
            <ellipse cx="260" cy="270" rx="100" ry="55" fill="#222" opacity="0.7" />
            <circle cx="160" cy="195" r="11" fill="#111" />
            <line x1="160" y1="206" x2="160" y2="248" stroke="#111" strokeWidth="3.5" />
            <line x1="160" y1="220" x2="138" y2="238" stroke="#111" strokeWidth="3" />
            <line x1="160" y1="220" x2="182" y2="238" stroke="#111" strokeWidth="3" />
            <line x1="160" y1="248" x2="143" y2="270" stroke="#111" strokeWidth="3" />
            <line x1="160" y1="248" x2="177" y2="270" stroke="#111" strokeWidth="3" />
          </svg>
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="relative z-10 transform transition-transform duration-500 ease-in-out group-hover:-translate-y-2">
            <span className="text-orange-500 text-5xl font-bold">5+</span>
            <p className="text-white font-semibold text-lg mt-1">Years Experience</p>
            <p className="text-white/60 text-sm mt-1 transition-opacity duration-500 opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-20 overflow-hidden">Designing Digital<br />Experiences</p>
          </div>
          <div className="absolute bottom-0 left-0 h-[3px] bg-orange-500 w-0 group-hover:w-full transition-all duration-500 ease-in-out" />
        </div>

        {/* Card 2 */}
        <div ref={card2Ref} className="group relative rounded-2xl overflow-hidden min-h-[400px] flex flex-col justify-end p-6 cursor-pointer">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-110"
            style={{ backgroundImage: "url('/card (3).jpg')" }} />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />
          <svg className="absolute inset-0 w-full h-full -z-10" viewBox="0 0 320 310" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="bg2" cx="50%" cy="30%" r="80%"><stop offset="0%" stopColor="#999" /><stop offset="100%" stopColor="#1a1a1a" /></radialGradient>
              <radialGradient id="orb2a" cx="40%" cy="35%" r="60%"><stop offset="0%" stopColor="#eee" /><stop offset="100%" stopColor="#666" /></radialGradient>
              <radialGradient id="orb2b" cx="45%" cy="40%" r="55%"><stop offset="0%" stopColor="#555" /><stop offset="100%" stopColor="#111" /></radialGradient>
            </defs>
            <rect width="320" height="310" fill="url(#bg2)" />
            <ellipse cx="160" cy="120" rx="75" ry="105" fill="#666" opacity="0.3" />
            <circle cx="160" cy="100" r="60" fill="url(#orb2a)" opacity="0.85" />
            <circle cx="160" cy="220" r="50" fill="url(#orb2b)" opacity="0.95" />
            <circle cx="235" cy="255" r="18" fill="#333" opacity="0.7" />
            <circle cx="85" cy="265" r="12" fill="#444" opacity="0.5" />
          </svg>
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="relative z-10 transform transition-transform duration-500 ease-in-out group-hover:-translate-y-2">
            <span className="text-orange-500 text-5xl font-bold">100+</span>
            <p className="text-white font-semibold text-lg mt-1">Projects Completed</p>
            <p className="text-white/60 text-sm mt-1 transition-opacity duration-500 opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-20 overflow-hidden">Across Mobile and<br />Web Platforms</p>
          </div>
          <div className="absolute bottom-0 left-0 h-[3px] bg-orange-500 w-0 group-hover:w-full transition-all duration-500 ease-in-out" />
        </div>

        {/* Card 3 */}
        <div ref={card3Ref} className="group relative rounded-2xl overflow-hidden min-h-[400px] flex flex-col justify-end p-6 cursor-pointer">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-110"
            style={{ backgroundImage: "url('/card (1).jpg')" }} />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />
          <svg className="absolute inset-0 w-full h-full -z-10" viewBox="0 0 320 310" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="bg3" cx="50%" cy="50%" r="80%"><stop offset="0%" stopColor="#777" /><stop offset="100%" stopColor="#111" /></radialGradient>
              <radialGradient id="mtn1" cx="50%" cy="0%" r="100%"><stop offset="0%" stopColor="#bbb" /><stop offset="100%" stopColor="#333" /></radialGradient>
              <radialGradient id="mtn2" cx="50%" cy="0%" r="100%"><stop offset="0%" stopColor="#888" /><stop offset="100%" stopColor="#222" /></radialGradient>
              <radialGradient id="orb3" cx="45%" cy="40%" r="55%"><stop offset="0%" stopColor="#444" /><stop offset="100%" stopColor="#111" /></radialGradient>
            </defs>
            <rect width="320" height="310" fill="url(#bg3)" />
            <ellipse cx="160" cy="280" rx="220" ry="80" fill="#2a2a2a" opacity="0.6" />
            <polygon points="220,40 310,230 130,230" fill="url(#mtn1)" opacity="0.6" />
            <polygon points="130,70 240,240 20,240" fill="url(#mtn2)" opacity="0.75" />
            <circle cx="185" cy="210" r="38" fill="url(#orb3)" opacity="0.95" />
            <circle cx="185" cy="210" r="22" fill="#111" opacity="0.9" />
          </svg>
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="relative z-10 transform transition-transform duration-500 ease-in-out group-hover:-translate-y-2">
            <span className="text-orange-500 text-4xl font-bold leading-tight">Research<br />Driven</span>
            <p className="text-white/60 text-sm mt-2 transition-opacity duration-500 opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-20 overflow-hidden">Data Informed Decisions<br />for Better Outcomes</p>
          </div>
          <div className="absolute bottom-0 left-0 h-[3px] bg-orange-500 w-0 group-hover:w-full transition-all duration-500 ease-in-out" />
        </div>

      </div>
    </section>
  );
}