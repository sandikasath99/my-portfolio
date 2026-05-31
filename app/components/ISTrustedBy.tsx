"use client";

const logos = [
  { name: "600+ completed projects"},
  { name: "4+ years experience"},
  { name: "Product-focused workflows"},
  { name: "Cross-platform solutions"},
  { name: "600+ completed projects"},
  { name: "4+ years experience"},
  { name: "Product-focused workflows"},
  { name: "Cross-platform solutions"},
];

export default function TrustedBy() {
  return (
    <section className="bg-[#121212] h-40 md:h-50 overflow-hidden flex items-center ">
      <div className="flex items-center gap-0 w-full">

        {/* Left label — hidden on mobile */}
        

        {/* Scrolling logos */}
        <div className="relative flex-1 overflow-hidden">
          {/* Left fade */}
          <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-[#121212] to-transparent z-10 pointer-events-none" />
          {/* Right fade */}
          <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-[#121212] to-transparent z-10 pointer-events-none" />

          <div className="flex animate-marquee gap-16 items-center whitespace-nowrap w-max">
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300 shrink-0"
              >
                <span className="text-white font-bold text-lg md:text-xl tracking-tight">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 18s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}