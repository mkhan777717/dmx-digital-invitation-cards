import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export function RevealAnimation({ isRevealing, children, theme = "royal" }) {
  // Let's implement an elegant split screen panel reveal or slide-up reveal
  return (
    <AnimatePresence mode="wait">
      {isRevealing && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 pointer-events-none flex flex-col md:flex-row"
        >
          {/* Top or Left panel */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 1.2, ease: [0.85, 0, 0.15, 1], delay: 0.2 }}
            className={`flex-1 w-full h-1/2 md:h-full md:w-1/2 ${
              theme === "royal" ? "bg-[#1a0533]" : theme === "classic" ? "bg-[#12121c]" : "bg-[#0b0b12]"
            } border-b md:border-b-0 md:border-r border-gold/10`}
          />
          {/* Bottom or Right panel */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 1.2, ease: [0.85, 0, 0.15, 1], delay: 0.2 }}
            className={`flex-1 w-full h-1/2 md:h-full md:w-1/2 ${
              theme === "royal" ? "bg-[#1a0533]" : theme === "classic" ? "bg-[#12121c]" : "bg-[#0b0b12]"
            }`}
          />
          
          {/* Centered gold logo or seal fading away */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              initial={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-20 w-20 rounded-full bg-gradient-to-tr from-gold to-gold-soft border border-white/20 shadow-2xl flex items-center justify-center text-noir text-xl font-display font-medium"
            >
              ✧
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
