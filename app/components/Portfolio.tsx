"use client";

import Link from "next/link";
import { useScrollReveal } from "@/app/hooks/useScrollReveal";

const projects = [
  {
    title: "Product Experience",
    desc: "Designing seamless digital experiences that balance user needs, business goals, and usability.",
    image: "/Product Experience.jpg",
    href: "/productexperience",
  },
  {
    title: "UX Research & Insights",
    desc: "Exploring user behavior, product patterns, and research-driven decisions to create meaningful solutions.",
    image: "/UX Research & Insights.jpg",
    href: "/uxresearchandanalysis",
  },
  {
    title: "Interface Systems",
    desc: "Building scalable and consistent UI systems that improve clarity, efficiency, and user interaction.",
    image: "/Interface Systems.jpg",
    href: "/interfacesystems",
  },
  {
    title: "Problem Solving",
    desc: "Transforming complex workflows into intuitive experiences through strategic thinking and design.",
    image: "/Problem Solving.jpg",
    href: "/problemsolving",
  },
];

export default function Portfolio() {
  const labelRef    = useScrollReveal({ delay: 0 });
  const headlineRef = useScrollReveal({ delay: 80 });
  const descRef     = useScrollReveal({ delay: 160 });
  const ctaRef      = useScrollReveal({ delay: 240 });
  const card0Ref    = useScrollReveal({ delay: 0 });
  const card1Ref    = useScrollReveal({ delay: 120 });
  const card2Ref    = useScrollReveal({ delay: 240 });
  const card3Ref    = useScrollReveal({ delay: 360 });
  const cardRefs    = [card0Ref, card1Ref, card2Ref, card3Ref];

  return (
    <section id="works" className="bg-[#0d0d0d] px-8 md:px-20 lg:px-28 pt-20 pb-16">

      {/* Top row */}
      <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-16 mb-12">
        <div className="flex-1">
          <div ref={labelRef}>
            <p className="text-orange-500 text-sm font-semibold mb-4 tracking-wide">Works That Speak</p>
          </div>
          <div ref={headlineRef}>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-white leading-[1.15]">
              Projects designed to<br />
              make sense <span className="text-orange-500">—</span><br />
              not add complexity
            </h2>
          </div>
        </div>
        <div className="flex-1 flex flex-col justify-between gap-8 md:pt-8">
          <div ref={descRef}>
            <p className="text-white text-xl md:text-2xl font-regular leading-snug">
              Projects showcasing simple, scalable, user-focused solutions— where every detail matters.
            </p>
          </div>
          <div ref={ctaRef} className="flex items-center justify-between gap-4">
            <p className="text-white/40 text-sm leading-relaxed">
              Design. Build. Grow.<br />Let's Create Something Meaningful
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-orange-500 hover:bg-orange-600 transition-colors duration-300 pl-6 pr-2 py-2 text-sm font-semibold text-white shrink-0"
            >
              View Portfolio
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

      {/* Mobile: horizontal snap carousel */}
      <div className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-8 px-8 scrollbar-hide">
        {projects.map((project, i) => (
          <div key={i} ref={cardRefs[i]} className="snap-start shrink-0 w-[80vw]">
            <Link href={project.href}>
              <ProjectCard {...project} className="min-h-[320px]" />
            </Link>
          </div>
        ))}
      </div>

      {/* Desktop: asymmetric grid */}
      <div className="hidden md:grid grid-cols-3 gap-4">
        {projects.map((project, i) => {
          const layouts = ["col-span-2", "col-span-1", "col-span-1", "col-span-2"];
          return (
            <div key={i} ref={cardRefs[i]} className={layouts[i % layouts.length]}>
              <Link href={project.href} className="block h-full">
                <ProjectCard {...project} className="min-h-[500px] w-full" />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ProjectCard({
  title,
  desc,
  image,
  className = "",
}: {
  title: string;
  desc: string;
  image: string;
  className?: string;
}) {
  return (
    <div className={`group relative rounded-2xl overflow-hidden cursor-pointer bg-zinc-900 flex flex-col justify-end ${className}`}>
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-105"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

      <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
        <span className="text-white text-xs font-semibold">View</span>
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-black">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>

      <div className="relative z-10 p-6 transform transition-transform duration-300 ease-in-out group-hover:-translate-y-1">
        <div className="w-12 h-[2px] bg-orange-500 mb-3 transition-all duration-500 group-hover:w-20" />
        <h3 className="text-white font-bold text-lg mb-1">{title}</h3>
        <p className="text-white/50 text-md leading-relaxed group-hover:text-white/70 transition-colors duration-300">{desc}</p>
      </div>
    </div>
  );
}