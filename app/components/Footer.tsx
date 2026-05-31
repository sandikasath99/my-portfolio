"use client";

import { useScrollReveal } from "@/app/hooks/useScrollReveal";

export default function Footer() {
  const navLinks = ["About", "Expertise", "Works", "Process", "Testimonials", "Contact"];
  const proLinks = [
    { label: "LinkedIn",  href: "https://www.linkedin.com/in/sandika-sathsara" },
    { label: "Facebook",  href: "https://web.facebook.com/sandika.s.sathsara" },
    { label: "Instagram", href: "https://www.instagram.com/sandika_sathsara" },
    { label: "WhatsApp", href: "https://wa.me/94768812232" },
    { label: "Email",     href: "mailto:sandikasathsara8066@gmail.com" },
  ];

  const headlineRef  = useScrollReveal({ delay: 0 });
  const taglineRef   = useScrollReveal({ delay: 100 });
  const navRef       = useScrollReveal({ delay: 150 });
  const proRef       = useScrollReveal({ delay: 250 });
  const copyrightRef = useScrollReveal({ delay: 300 });

  return (
    <footer className="bg-[#0d0d0d] px-8 md:px-20 lg:px-28 pt-16 pb-8">

      {/* Top row */}
      <div className="flex flex-col md:flex-row md:items-start gap-12 md:gap-8 pb-12 border-b border-white/10">

        {/* Left — big headline + tagline */}
        <div className="flex-1">
          <div ref={headlineRef}>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-regular text-white leading-[0.95] tracking-tight uppercase">
              LET'S MAKE IT<br />
              <span className="text-orange-500">HAPPEN</span>{" "}
              <span className="text-white">NOW</span>
            </h2>
          </div>
          <div ref={taglineRef}>
            <p className="text-white text-sm leading-relaxed mt-4 max-w-md">
              Designing meaningful digital experiences through research, systems, and strategy.
            </p>
          </div>
        </div>

        {/* Right — nav links + professional links */}
        <div className="flex gap-16 md:gap-20 shrink-0">

          {/* Navigation */}
          <div ref={navRef}>
            <p className="text-white text-sm font-semibold mb-5">Navigation</p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    className="text-white/50 text-sm hover:text-orange-400 transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Professional Links */}
          <div ref={proRef}>
            <p className="text-white text-sm font-semibold mb-5">Professional Links</p>
            <ul className="flex flex-col gap-3">
              {proLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="text-white/50 text-sm hover:text-orange-400 transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom — copyright */}
      <div ref={copyrightRef} className="pt-6 flex items-center justify-center">
        <p className="text-white/30 text-sm text-center">
          © 2026 Sandika Sathsara. <span className="italic">Designed with clarity and purpose.</span>
        </p>
      </div>
    </footer>
  );
}