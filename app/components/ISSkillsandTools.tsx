"use client";

import { useScrollReveal } from "@/app/hooks/useScrollReveal";

const skillstools = [
  {
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" className="w-8 h-8" />
    ),
    title: "Figma",
    desc: "Crafting experiences that make users go 'Wow' while avoiding those head-scratching 'Huh?' moments.",
  },
  {
    icon: (
      <img src="/framer-logo.svg" className="w-8 h-8 rounded-lg" />
    ),
    title: "Framer",
    desc: "Bringing pixels to life and colors to your world - because life's too short for boring visuals.",
  },
  {
    icon: (
      <img src="https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg" className="w-8 h-8 rounded-lg" />
    ),
    title: "Photoshop",
    desc: "Crafting products with user love, business sense, and a sprinkle of genius.",
  },
  {
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" className="w-8 h-8" />
    ),
    title: "React",
    desc: "Exploring the art of building bridges between chaos and consistency, one design system at a time.",
  },
  {
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" className="w-8 h-8 rounded-full bg-white p-0.5" />
    ),
    title: "Next.js",
    desc: "Channeling my inner detective to uncover what users want - with a magnifying glass and a pinch of curiosity.",
  },
  {
    icon: (
      <img src="https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg" className="w-8 h-8" />
    ),
    title: "Tailwind",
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
    <section id="ISSkillsandTools" className="bg-[#0d0d0d] px-8 md:px-20 lg:px-28 pt-20 pb-16">

      {/* Top row */}
      <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-16 mb-14">

        {/* Left headline */}
        <div className="flex-1">
          <div ref={labelRef}>
            <p className="text-orange-500 text-sm font-semibold mb-4 tracking-wide">Skills & Tools</p>
          </div>
          <div ref={headlineRef}>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-white leading-[1.15]">
              Tools that support<br />
              clarity, consistency <span className="text-orange-500">—</span><br />
              scalable design thinking.
            </h2>
          </div>
        </div>

        {/* Right description */}
        <div ref={descRef} className="flex-1 md:pt-12">
          <p className="text-white text-xl md:text-2xl font-regular leading-snug">
            Carefully selected platforms and workflows used to craft modern digital experiences.
          </p>
        </div>
      </div>

      {/* Service cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {skillstools.map(({ icon, title, desc }, i) => (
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