"use client";

import { useState, useEffect } from "react";
import { useScrollReveal } from "@/app/hooks/useScrollReveal";

const testimonials = [
  {
    name: "Kaveesha Nirmal",
    role: "CEO X365",
    image: "/test profile.png",
    quote: "I am always satisfied with the quality of work Sandika's delivers. The speed, professionalism, and communication always make working with this seller very smooth and pleasant.",
  },
  {
    name: "Sandika Sathsara",
    role: "CEO X365",
    image: "/test profile.png",
    quote: "Understand the problem, business goals, and user needs through context and discussion. Understand the problem, business goals, and user needs",
  },
  {
    name: "Kaveesha Premawardhane",
    role: "CEO X365",
    image: "/test profile.png",
    quote: "Understand the problem, business goals, and user needs through context and discussion. Understand the problem, business goals, and user needs",
  },
  {
    name: "Nirmal Vijesinhge",
    role: "CEO X365",
    image: "/test profile.png",
    quote: "Understand the problem, business goals, and user needs through context and discussion. Understand the problem, business goals, and user needs",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const total = testimonials.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  // Auto-play every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % total);
    }, 3000);
    return () => clearInterval(timer);
  }, [total]);

  const getVisible = () => {
    const p = (current - 1 + total) % total;
    const n = (current + 1) % total;
    return [p, current, n];
  };

  const visibleIndexes = getVisible();

  const labelRef    = useScrollReveal({ delay: 0 });
  const headlineRef = useScrollReveal({ delay: 80 });
  const descRef     = useScrollReveal({ delay: 160 });
  const carouselRef = useScrollReveal({ delay: 240 });

  return (
    <section id="testimonials" className="bg-[#0d0d0d] px-8 md:px-20 lg:px-28 pt-20 pb-16">

      {/* Top row */}
      <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-16 mb-14">
        <div className="flex-1">
          <div ref={labelRef}>
            <p className="text-orange-500 text-sm font-semibold mb-4 tracking-wide">Client Stories</p>
          </div>
          <div ref={headlineRef}>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-white leading-[1.15]">
              Results That<br />
              Speak for <span className="text-orange-500">—</span><br />
              Themselves
            </h2>
          </div>
        </div>
        <div ref={descRef} className="flex-1 md:pt-12">
          <p className="text-white text-xl md:text-2xl font-regular leading-snug">
            How design decisions translated into better systems, smoother flows, and real impact.
          </p>
        </div>
      </div>

      {/* Carousel */}
      <div ref={carouselRef} className="relative">

        {/* Mobile: single card + swipe nav */}
        <div className="md:hidden">
          <div
            className="relative rounded-2xl overflow-hidden flex flex-col justify-between p-6 cursor-pointer min-h-[360px] border border-orange-500/20 bg-[#1a1a1a]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
              style={{ backgroundImage: `url('${testimonials[current].image}')`, opacity: 0.15 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="w-10 h-10 rounded-full overflow-hidden mb-5 border border-white/10">
                  <img
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonials[current].name)}&background=333&color=fff`;
                    }}
                  />
                </div>
                <p className="text-white/60 text-sm leading-relaxed">{testimonials[current].quote}</p>
              </div>
              <div className="mt-20">
                <div className="h-[2px] bg-orange-500 mb-4 w-8" />
                <p className="text-white/70 font-bold text-base">{testimonials[current].name}</p>
                <p className="text-white/50 text-sm mt-0.5">{testimonials[current].role}</p>
              </div>
            </div>
          </div>

          {/* Mobile nav — dots only */}
          <div className="flex items-center justify-center mt-6 gap-1.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current ? "w-5 h-1.5 bg-orange-500" : "w-1.5 h-1.5 bg-white/15 hover:bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: 3 cards */}
        <div className="hidden md:grid grid-cols-3 gap-4 items-center">
          {visibleIndexes.map((dataIndex, position) => {
            const t = testimonials[dataIndex];
            const isFeatured = position === 1;
            const isHovered = hoveredIndex === position;

            return (
              <div
                key={`${dataIndex}-${position}`}
                onMouseEnter={() => setHoveredIndex(position)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative rounded-2xl overflow-hidden flex flex-col h-full justify-between p-6 cursor-pointer transition-all duration-500 min-h-[460px]
                  ${isHovered
                    ? "scale-105 border border-orange-500/40 bg-[#1e1e1e] opacity-100 z-10"
                    : isFeatured
                      ? "border border-orange-500/20 bg-[#1a1a1a] scale-100 opacity-80"
                      : "border border-white/5 bg-[#161616] scale-100 opacity-60"
                  }`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
                  style={{ backgroundImage: `url('${t.image}')`, opacity: isHovered ? 0.45 : 0 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-full overflow-hidden mb-5 border border-white/10">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=333&color=fff`;
                        }}
                      />
                    </div>
                    <p className="text-white/60 text-sm leading-relaxed transition-colors duration-300">{t.quote}</p>
                  </div>
                  <div className="mt-8">
                    <div className={`h-[2px] bg-orange-500 mb-4 transition-all duration-500 ${isHovered ? "w-14" : "w-8"}`} />
                    <p className="text-white/70 font-bold text-base">{t.name}</p>
                    <p className="text-white/50 text-sm mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop nav — dots only */}
        <div className="hidden md:flex items-center justify-center gap-1.5 mt-10">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? "w-5 h-1.5 bg-orange-500" : "w-1.5 h-1.5 bg-white/15 hover:bg-white/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}