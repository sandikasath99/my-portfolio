"use client";

import { useScrollReveal } from "@/app/hooks/useScrollReveal";

const steps = [
  {
    num: "01",
    title: "Discover",
    desc: "Understand the problem, business goals, and user needs through context and discussion.",
  },
  {
    num: "02",
    title: "Research",
    desc: "Analyze users, competitors, and behavior patterns to find real insights behind the problem.",
  },
  {
    num: "03",
    title: "Design",
    desc: "Translate insights into structured wireframes and intuitive, meaningful user experiences.",
  },
  {
    num: "04",
    title: "Test",
    desc: "Validate designs through feedback, usability checks, and real-world interaction scenarios.",
  },
  {
    num: "05",
    title: "Iterate",
    desc: "Refine continuously based on data, feedback, and performance to improve impact and clarity.",
  },
];

export default function MyApproach() {
  const labelRef    = useScrollReveal({ delay: 0 });
  const headlineRef = useScrollReveal({ delay: 80 });
  const descRef     = useScrollReveal({ delay: 160 });

  const step0Ref = useScrollReveal({ delay: 0 });
  const step1Ref = useScrollReveal({ delay: 100 });
  const step2Ref = useScrollReveal({ delay: 200 });
  const step3Ref = useScrollReveal({ delay: 300 });
  const step4Ref = useScrollReveal({ delay: 400 });
  const stepRefs = [step0Ref, step1Ref, step2Ref, step3Ref, step4Ref];

  return (
    <section id="process" className="bg-[#0d0d0d] px-8 md:px-20 lg:px-28 pt-20 pb-16">

      {/* Top row */}
      <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-16 mb-14">
        <div className="flex-1">
          <div ref={labelRef}>
            <p className="text-orange-500 text-sm font-semibold mb-4 tracking-wide">My Approach</p>
          </div>
          <div ref={headlineRef}>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-white leading-[1.15]">
              A System for<br />
              Creating <span className="text-orange-500">—</span><br />
              Meaningful Products
            </h2>
          </div>
        </div>

        <div ref={descRef} className="flex-1 md:pt-12">
          <p className="text-white text-xl md:text-2xl font-regular leading-snug">
            A structured approach that combines research, design thinking, and iteration to build meaningful products.
          </p>
        </div>
      </div>

      {/* Steps list */}
      <div className="flex flex-col gap-3">
        {steps.map(({ num, title, desc }, i) => (
          <div key={num} ref={stepRefs[i]}>
            <div className="group flex flex-col md:flex-row md:items-center gap-5 md:gap-0 bg-[#161616] hover:bg-[#1a1a1a] border border-white/5 hover:border-orange-500/20 rounded-2xl px-6 py-5 cursor-pointer transition-all duration-300 relative overflow-hidden min-h-[80px]">
              {/* Orange left border accent */}
              <div className="absolute left-0 top-0 h-full w-[3px] bg-orange-500 rounded-l-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Number + Title */}
              <div className="flex items-center gap-2 md:w-1/2">
                <span className="text-white text-2xl md:text-3xl font-semibold w-10 shrink-0">{num}</span>
                <h3 className="text-white font-semibold text-lg group-hover:text-orange-400 transition-colors duration-300">
                  {title}
                </h3>
              </div>

              {/* Divider — desktop only */}
              <div className="hidden md:block w-px h-8 bg-white/10 mx-8 shrink-0" />

              {/* Description */}
              <p className="text-white/40 text-sm leading-relaxed md:flex-1 group-hover:text-white/60 transition-colors duration-300 md:pl-4">
                {desc}
              </p>

              {/* Subtle orange glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(circle at 0% 50%, rgba(249,115,22,0.06) 0%, transparent 60%)" }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}