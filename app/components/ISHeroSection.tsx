"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroSection() {
  // Splash Loader
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2600);

    return () => clearTimeout(timer);
  }, []);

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
      <section className="relative min-h-screen w-full overflow-hidden bg-black rounded-b-none md:rounded-b-[5rem]">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <motion.img
            src="/ISHS.png"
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
        <div className="relative z-20 flex min-h-screen flex-col justify-end px-6 pb-16 md:px-24 md:pb-14 lg:px-28">
          
          {/* Desktop */}
          <div className="hidden md:flex items-center justify-between gap-8 mb-10">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="max-w-xs md:max-w-md"
            >
              <p className="mb-2 text-md font-medium text-white tracking-wide">
                Works That Speaks
              </p>

              <h1 className="text-5xl md:text-7xl font-bold text-white leading-[0.95] tracking-tight">
                Interface
                <br />
                Systems
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="max-w-xs lg:max-w-sm pb-2"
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
          <div className="md:hidden flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <p className="mb-2 text-sm font-medium text-white/80 tracking-wide">
                Works That Speaks
              </p>

              <h1 className="text-5xl font-bold text-white leading-[0.95] tracking-tight">
                Interface
                <br />
                Systems
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <h2 className="text-lg font-bold text-white leading-snug mb-2">
                Design should be intuitive,
                <br />
                not noticeable.
              </h2>

              <p className="text-xs text-white/70 leading-relaxed">
                From user behavior to insights, I uncover what truly matters to
                create meaningful digital experiences.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}