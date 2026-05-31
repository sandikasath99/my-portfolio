"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const roles = ["UI UX Designer", "UI UX Researcher", "Product Designer"];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  // Splash Loader
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2600);

    return () => clearTimeout(timer);
  }, []);

  // Typing Animation
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex <= currentRole.length) {
      setDisplayed(currentRole.slice(0, charIndex));
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 80);
    } else if (!isDeleting && charIndex > currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && charIndex >= 0) {
      setDisplayed(currentRole.slice(0, charIndex));
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 45);
    } else if (isDeleting && charIndex < 0) {
      setIsDeleting(false);
      setRoleIndex((r) => (r + 1) % roles.length);
      setCharIndex(0);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <>
      {/* SPLASH SCREEN */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Background Glow */}
            <motion.div
              className="absolute w-[500px] h-[500px] rounded-full bg-orange-500/20 blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            />

            {/* Animated Name */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="relative z-10 text-center"
            >
              <motion.h1
                className="text-5xl md:text-7xl font-semibold tracking-tight text-white"
                animate={{
                  letterSpacing: ["0px", "4px", "0px"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              >
                
              </motion.h1>

              <motion.div
                className="mt-6 flex justify-center gap-2"
                initial="hidden"
                animate="visible"
              >
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-3 h-3 rounded-full bg-orange-400"
                    variants={{
                      hidden: { opacity: 0.3, y: 0 },
                      visible: {
                        opacity: [0.3, 1, 0.3],
                        y: [0, -10, 0],
                      },
                    }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: i * 0.15,
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* Bottom text */}
            <motion.p
              className="absolute bottom-10 text-xs tracking-[0.3em] text-white/40 uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Crafting Digital Experiences
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative min-h-screen w-full overflow-hidden bg-black rounded-b-[5rem]">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <motion.img
            src="/bg.png"
            alt=""
            className="h-full w-full object-cover object-center select-none pointer-events-none"
            draggable={false}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2 }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        {/* Floating Blur */}
        <motion.div
          className="absolute top-20 right-20 w-72 h-72 rounded-full bg-orange-500/10 blur-3xl"
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />

        {/* HERO CONTENT */}
        <div className="relative z-20 flex min-h-screen flex-col justify-between px-6 pb-8 md:px-20 lg:px-28">

          {/* Desktop */}
          <div className="flex-1 hidden md:flex items-center justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="max-w-xs md:max-w-md md:mb-20"
            >
              <p className="mb-2 text-md font-medium text-white tracking-wide">
                Hey, I'm a
              </p>

              <h1 className="text-5xl md:text-7xl font-bold text-white leading-[0.95] tracking-tight">
                <span className="text-white inline-block min-w-[2ch]">
                  {displayed}
                  <span className="animate-pulse text-orange-400">|</span>
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="max-w-xs lg:max-w-sm mt-20"
            >
              <h2 className="text-xl md:text-2xl font-bold text-white leading-snug mb-3">
                Design should be intuitive,
                <br />
                not noticeable.
              </h2>

              <p className="text-sm text-white leading-relaxed">
                From user behavior to insights, I uncover what truly matters to
                create meaningful digital experiences.
              </p>
            </motion.div>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex flex-col justify-end flex-1 gap-4 mb-6">
            <div>
              <p className="mb-2 text-sm font-medium text-white/80 tracking-wide">
                Hey, I'm a
              </p>

              <h1 className="text-5xl font-bold text-white leading-[0.95] tracking-tight">
                <span className="inline-block min-w-[2ch]">
                  {displayed}
                  <span className="animate-pulse text-orange-400">|</span>
                </span>
              </h1>
            </div>

            <div>
              <h2 className="text-lg font-bold text-white leading-snug mb-2">
                Design should be intuitive,
                <br />
                not noticeable.
              </h2>

              <p className="text-xs text-white/70 leading-relaxed">
                From user behavior to insights, I uncover what truly matters to
                create meaningful digital experiences.
              </p>
            </div>
          </div>

          {/* Bottom Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-2 gap-y-4 md:grid-cols-4 md:gap-y-0 border-t border-white/10 pt-5"
          >
            {[
              { num: "01", label: "User Research" },
              { num: "02", label: "Usability Testing" },
              { num: "03", label: "Data Analysis" },
              { num: "04", label: "Experience Strategy" },
            ].map(({ num, label }) => (
              <motion.div
                whileHover={{ y: -4 }}
                key={num}
                className="flex flex-col gap-1"
              >
                <span className="text-sm font-bold tracking-wider">
                  <span className="text-orange-400">#</span>
                  <span className="text-white"> {num}</span>
                </span>

                <span className="text-white text-xs md:text-sm font-semibold">
                  {label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}