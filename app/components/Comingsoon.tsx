"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ComingSoon() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 72) {
          clearInterval(interval);
          return 72;
        }
        return prev + 0.4;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#1a1a1a] flex items-center justify-center overflow-hidden">

      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#2a2a2a_0%,_#111111_70%)]" />

      {/* Outer ambient glow ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 560,
          height: 560,
          background: "radial-gradient(ellipse at 50% 10%, rgba(255,120,30,0.18) 0%, transparent 65%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Eclipse corona — top glow arc */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 460,
          height: 460,
          background: "radial-gradient(ellipse at 50% 5%, rgba(255,100,20,0.45) 0%, rgba(255,80,0,0.12) 35%, transparent 60%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          filter: "blur(8px)",
        }}
        animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.03, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Main dark circle */}
      <div
        className="absolute rounded-full"
        style={{
          width: 420,
          height: 420,
          background: "radial-gradient(ellipse at 50% 50%, #252525 60%, #1a1a1a 100%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          boxShadow: "inset 0 0 60px rgba(0,0,0,0.6)",
        }}
      />

      {/* Inner highlight — subtle rim light at top edge */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 420,
          height: 420,
          background: "radial-gradient(ellipse at 50% -5%, rgba(255,120,40,0.25) 0%, transparent 50%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
        animate={{ opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Lens flare dot — top right of circle */}
      <motion.div
        style={{
          position: "absolute",
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "rgba(255,160,60,0.9)",
          top: "calc(50% - 195px)",
          left: "calc(50% + 155px)",
          filter: "blur(3px)",
        }}
        animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.3, 0.8] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content inside the circle */}
      <div className="relative z-10 flex flex-col items-center gap-8">

        {/* Coming Soon text */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          style={{
            fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
            fontWeight: 700,
            letterSpacing: "0.25em",
            color: "#ffffff",
            textTransform: "uppercase",
          }}
        >
          Page Coming Soon
        </motion.h1>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          style={{ width: 180, position: "relative" }}
        >
          {/* Track */}
          <div
            style={{
              width: "100%",
              height: 3,
              background: "rgba(255,255,255,0.1)",
              borderRadius: 99,
              overflow: "hidden",
            }}
          >
            {/* Fill */}
            <motion.div
              style={{
                height: "100%",
                background: "linear-gradient(90deg, #ff6a00, #ff9a3c)",
                borderRadius: 99,
                width: `${progress}%`,
                boxShadow: "0 0 8px rgba(255,100,0,0.7)",
              }}
              transition={{ ease: "linear" }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}