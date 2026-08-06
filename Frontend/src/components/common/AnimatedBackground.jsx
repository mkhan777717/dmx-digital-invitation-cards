import React from "react";
import { motion } from "framer-motion";

export function AnimatedBackground({ variant = "glow", className = "" }) {
  return (
    <div className={`absolute inset-0 z-0 pointer-events-none overflow-hidden ${className}`}>
      {/* Background gradients/blobs */}
      {(variant === "glow" || variant === "sparkles") && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#160a2b]/60 via-[#0B0B12] to-[#0d071a]/70" />
          <motion.div
            animate={{
              x: [0, 20, -10, 0],
              y: [0, -30, 20, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-36 top-1/4 h-[30rem] w-[30rem] rounded-full bg-royal/10 blur-[130px] opacity-70"
          />
          <motion.div
            animate={{
              x: [0, -25, 15, 0],
              y: [0, 20, -25, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-[-10rem] bottom-10 h-[30rem] w-[30rem] rounded-full bg-gold/5 blur-[120px]"
          />
        </>
      )}

      {/* Sparks particles */}
      {variant === "sparkles" && (
        <div className="absolute inset-0">
          {[
            { top: "10%", left: "15%", delay: 0.2 },
            { top: "40%", left: "80%", delay: 0.8 },
            { top: "70%", left: "25%", delay: 1.4 },
            { top: "85%", left: "70%", delay: 2.0 },
          ].map((s, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 0.7, 0], scale: [0.5, 1, 0.5] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: s.delay,
                ease: "easeInOut",
              }}
              className="sparkle-dot"
              style={{ top: s.top, left: s.left }}
            />
          ))}
        </div>
      )}

      {variant === "minimal" && (
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B0B12]/80 to-[#0B0B12]" />
      )}
    </div>
  );
}
