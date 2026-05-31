"use client";

import { useScrollReveal } from "@/app/hooks/useScrollReveal";

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12" y2="18.5" strokeWidth={2} strokeLinecap="round" />
      </svg>
    ),
    title: "Ui Ux Design",
    desc: "Crafting experiences that make users go 'Wow' while avoiding those head-scratching 'Huh?' moments.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <rect x="3" y="4" width="4" height="16" rx="1" />
        <rect x="10" y="7" width="4" height="13" rx="1" />
        <rect x="17" y="2" width="4" height="18" rx="1" />
      </svg>
    ),
    title: "Visual Design",
    desc: "Bringing pixels to life and colors to your world - because life's too short for boring visuals.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path d="M12 2C8 2 5 5 5 8c0 2 1 3.5 2.5 4.5L6 20h12l-1.5-7.5C18 11.5 19 10 19 8c0-3-3-6-7-6z" />
        <path d="M9 20v1a1 1 0 001 1h4a1 1 0 001-1v-1" />
        <line x1="9" y1="12" x2="15" y2="12" />
      </svg>
    ),
    title: "Product Thinking",
    desc: "Crafting products with user love, business sense, and a sprinkle of genius.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <rect x="3" y="3" width="8" height="8" rx="1" />
        <rect x="13" y="3" width="8" height="8" rx="1" />
        <rect x="3" y="13" width="8" height="8" rx="1" />
        <rect x="13" y="13" width="8" height="8" rx="1" />
      </svg>
    ),
    title: "Design System",
    desc: "Exploring the art of building bridges between chaos and consistency, one design system at a time.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <circle cx="12" cy="10" r="3" />
        <path d="M12 2v2M12 18v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 10h2M20 10h2M4.22 15.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        <path d="M8 20h8" strokeLinecap="round" />
      </svg>
    ),
    title: "User Research",
    desc: "Channeling my inner detective to uncover what users want - with a magnifying glass and a pinch of curiosity.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <rect x="2" y="4" width="20" height="14" rx="2" />
        <line x1="8" y1="22" x2="16" y2="22" />
        <line x1="12" y1="18" x2="12" y2="22" />
      </svg>
    ),
    title: "SaaS Design",
    desc: "Making cloud software look and work so good, it's practically sky-high.",
  },
];

export default function MyExpertise() {
  const labelRef    = useScrollReveal({ delay: 0 });
  const headlineRef = useScrollReveal({ delay: 80 });
  const descRef     = useScrollReveal({ delay: 160 });

  // One ref per card with staggered delays
  const cardRefs = [
    useScrollReveal({ delay: 0 }),
    useScrollReveal({ delay: 100 }),
    useScrollReveal({ delay: 200 }),
    useScrollReveal({ delay: 300 }),
    useScrollReveal({ delay: 400 }),
    useScrollReveal({ delay: 500 }),
  ];

  return (
    <section id="expertise" className="bg-[#0d0d0d] px-8 md:px-20 lg:px-28 pt-20 pb-16">

      {/* Top row */}
      <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-16 mb-14">

        {/* Left headline */}
        <div className="flex-1">
          <div ref={labelRef}>
            <p className="text-orange-500 text-sm font-semibold mb-4 tracking-wide">My Expertise</p>
          </div>
          <div ref={headlineRef}>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-white leading-[1.15]">
              Building solutions<br />
              that work quietly <span className="text-orange-500">—</span><br />
              but powerfully.
            </h2>
          </div>
        </div>

        {/* Right description */}
        <div ref={descRef} className="flex-1 md:pt-12">
          <p className="text-white text-xl md:text-2xl font-regular leading-snug">
            Blending design and development, I craft intuitive interfaces and powerful systems that feel natural to use and easy to grow.
          </p>
        </div>
      </div>

      {/* Service cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {services.map(({ icon, title, desc }, i) => (
          <div
            key={title}
            ref={cardRefs[i]}
          >
            <div className="group relative bg-[#161616] hover:bg-[#1e1e1e] border border-white/5 hover:border-orange-500/30 rounded-2xl p-6 flex flex-col gap-4 cursor-pointer transition-all duration-300 overflow-hidden h-full">
              {/* Subtle orange glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(circle at 0% 0%, rgba(249,115,22,0.08) 0%, transparent 70%)" }}
              />

              {/* Icon */}
              <div className="text-orange-500 w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                {icon}
              </div>

              {/* Title */}
              <h3 className="text-white text-lg font-bold group-hover:text-orange-400 transition-colors duration-300">
                {title}
              </h3>

              {/* Description */}
              <p className="text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                {desc}
              </p>

              {/* Bottom orange line on hover */}
              <div className="absolute bottom-0 left-0 h-[2px] bg-orange-500 w-0 group-hover:w-full transition-all duration-500 ease-in-out" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}