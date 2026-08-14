import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Crown } from "lucide-react";

export function InvitationCover({
  theme = "royal", // royal, minimal, classic
  title = "YOU ARE CORDIALLY INVITED",
  names = "Elena Sophia & Julien Vance",
  subtitle = "To celebrate our holy union & wedding ceremony",
  onOpen,
  isOpening = false,
}) {
  const [isOpenStarted, setIsOpenStarted] = useState(false);

  // Helper to extract elegant initials for the wax seal monogram
  const getMonogram = (str) => {
    if (!str) return "✦";
    const clean = str.replace(/ROYAL WEDDING|WEDDING|INVITATION/gi, "").trim();
    const parts = clean.split(/&|\+|\bAND\b/i).map((s) => s.trim());
    if (parts.length >= 2 && parts[0] && parts[1]) {
      return `${parts[0].charAt(0).toUpperCase()} & ${parts[1].charAt(0).toUpperCase()}`;
    }
    const words = clean.split(/\s+/).filter(Boolean);
    if (words.length >= 2) {
      return `${words[0].charAt(0).toUpperCase()}&${words[words.length - 1].charAt(0).toUpperCase()}`;
    }
    return clean.charAt(0).toUpperCase() || "✧";
  };

  const monogram = getMonogram(names);
  const isUnsealing = isOpenStarted || isOpening;

  const handleTriggerOpen = () => {
    if (isUnsealing) return;
    setIsOpenStarted(true);
    setTimeout(() => {
      onOpen?.();
    }, 450);
  };

  // Theme presets for luxury physical stationery
  const themePresets = {
    royal: {
      bg: "from-[#140526] via-[#090312] to-[#1B0630]",
      envelopeOuter: "from-[#1F0A38] via-[#16062A] to-[#0E031B]",
      flapBg: "from-[#2A0E4B] via-[#1C0736] to-[#120424]",
      sealBg: "from-[#8B1229] via-[#610A1B] to-[#36030D]",
      sealText: "text-[#F7E7B6]",
      sealBorder: "border-[#D4AF37]/60",
      cardBg: "from-[#1D112E] via-[#140A22] to-[#0D0518]",
      foilColor: "#D4AF37",
    },
    classic: {
      bg: "from-[#15141E] via-[#0B0A12] to-[#191714]",
      envelopeOuter: "from-[#1E1C29] via-[#13121C] to-[#0C0B12]",
      flapBg: "from-[#272435] via-[#191724] to-[#100F1A]",
      sealBg: "from-[#D4AF37] via-[#997613] to-[#594403]",
      sealText: "text-[#0F0E17]",
      sealBorder: "border-[#FFE599]/70",
      cardBg: "from-[#1C1A28] via-[#12111C] to-[#0B0A12]",
      foilColor: "#E9D08A",
    },
    minimal: {
      bg: "from-[#0F0F14] via-[#08080B] to-[#121217]",
      envelopeOuter: "from-[#171720] via-[#0E0E14] to-[#08080C]",
      flapBg: "from-[#20202A] via-[#13131C] to-[#0D0D14]",
      sealBg: "from-[#32323D] via-[#1E1E26] to-[#101015]",
      sealText: "text-white",
      sealBorder: "border-white/50",
      cardBg: "from-[#16161E] via-[#0E0E14] to-[#07070A]",
      foilColor: "#E2E8F0",
    },
  };

  const style = themePresets[theme] || themePresets.royal;

  return (
    <div className={`relative w-full min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 overflow-hidden select-none bg-gradient-to-b ${style.bg} text-[#F8F6F2]`}>
      
      {/* Luxury viewport gold filigree border frame */}
      <div className="fixed inset-3 md:inset-6 border border-[#D4AF37]/20 rounded-2xl md:rounded-3xl pointer-events-none z-30 shadow-[inset_0_0_80px_rgba(0,0,0,0.8)]" />

      {/* Spotlight beam over center envelope */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_50%_45%,_rgba(212,175,55,0.13)_0%,_rgba(25,9,45,0.35)_45%,_rgba(6,2,12,0.92)_100%)]" />

      {/* Floating gold dust particles */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[
          { top: "12%", left: "15%", delay: 0 },
          { top: "68%", left: "10%", delay: 1.4 },
          { top: "22%", left: "84%", delay: 0.7 },
          { top: "82%", left: "78%", delay: 2.1 },
          { top: "45%", left: "8%", delay: 1.8 },
          { top: "50%", left: "90%", delay: 2.5 },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5, y: 0 }}
            animate={{
              opacity: [0, 0.75, 0],
              scale: [0.5, 1.2, 0.5],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: s.delay,
              ease: "easeInOut",
            }}
            className="absolute h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]"
            style={{ top: s.top, left: s.left }}
          />
        ))}
      </div>

      {/* Main Centered 3D Envelope Experience Container */}
      <div className="relative z-10 w-full max-w-lg md:max-w-xl flex flex-col items-center justify-center">
        
        {/* Top Header Label */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-center mb-7 space-y-1.5"
        >
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.45em] font-serif font-semibold text-gold block">
            PRIVATE INVITATION
          </span>
          <div className="h-px w-20 bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto" />
        </motion.div>

        {/* Floating 3D Envelope Container */}
        <motion.div
          animate={isUnsealing ? { y: 0 } : { y: [0, -7, 0] }}
          transition={
            isUnsealing
              ? { duration: 0.3 }
              : { repeat: Infinity, duration: 6, ease: "easeInOut" }
          }
          className="relative w-[320px] sm:w-[440px] md:w-[500px] h-[240px] sm:h-[300px] md:h-[340px] rounded-2xl shadow-[0_35px_100px_-20px_rgba(0,0,0,0.95)]"
          style={{ perspective: "1200px" }}
        >
          {/* SVG Definitions for metallic foil gradients */}
          <svg className="absolute w-0 h-0">
            <defs>
              <linearGradient id="goldFoilGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F7E7B6" />
                <stop offset="35%" stopColor="#D4AF37" />
                <stop offset="70%" stopColor="#A37E17" />
                <stop offset="100%" stopColor="#F7E7B6" />
              </linearGradient>
              <linearGradient id="pocketLeftGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#250F46" />
                <stop offset="100%" stopColor="#140628" />
              </linearGradient>
              <linearGradient id="pocketRightGrad" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#250F46" />
                <stop offset="100%" stopColor="#140628" />
              </linearGradient>
              <linearGradient id="pocketBottomGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#2F1356" />
                <stop offset="100%" stopColor="#180730" />
              </linearGradient>
              <linearGradient id="topFlapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#32145A" />
                <stop offset="100%" stopColor="#1C0938" />
              </linearGradient>
            </defs>
          </svg>

          {/* LAYER 1: Envelope Interior Lining */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#16072A] to-[#0B0314] border border-[#D4AF37]/25 overflow-hidden shadow-inner">
            {/* Silk wallpaper texture overlay */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px]" />
          </div>

          {/* LAYER 2: The Sliding Invitation Card inside the Envelope */}
          <motion.div
            initial={{ y: 0, scale: 0.95 }}
            animate={{
              y: isUnsealing ? -145 : 0,
              scale: isUnsealing ? 1.02 : 0.95,
            }}
            transition={{
              duration: 0.95,
              ease: [0.16, 1, 0.3, 1],
              delay: isUnsealing ? 0.2 : 0,
            }}
            className={`absolute inset-x-3 sm:inset-x-5 top-3 bottom-3 z-10 rounded-xl p-5 sm:p-8 bg-gradient-to-b ${style.cardBg} border border-gold/40 shadow-2xl flex flex-col items-center justify-between text-center overflow-hidden`}
          >
            {/* Card inner double border frame */}
            <div className="absolute inset-2 sm:inset-3 border border-gold/25 rounded-lg pointer-events-none" />

            {/* Corner flourishes */}
            <div className="absolute top-4 left-4 h-4 w-4 border-t border-l border-gold/40 pointer-events-none" />
            <div className="absolute top-4 right-4 h-4 w-4 border-t border-r border-gold/40 pointer-events-none" />
            <div className="absolute bottom-4 left-4 h-4 w-4 border-b border-l border-gold/40 pointer-events-none" />
            <div className="absolute bottom-4 right-4 h-4 w-4 border-b border-r border-gold/40 pointer-events-none" />

            {/* Top crown emblem */}
            <div className="space-y-1 pt-1">
              <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-gold mx-auto opacity-90" />
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.35em] text-gold font-serif font-semibold block">
                {title}
              </span>
            </div>

            {/* Center Names */}
            <div className="py-2 px-2">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-gold-gradient font-medium leading-tight tracking-wide">
                {names}
              </h2>
              <div className="h-px w-16 bg-gradient-to-r from-transparent via-gold/40 to-transparent mx-auto mt-2" />
            </div>

            {/* Subtitle */}
            <p className="text-[10px] sm:text-xs font-serif italic text-[#F8F6F2]/80 max-w-xs mx-auto pb-1 leading-relaxed">
              {subtitle}
            </p>
          </motion.div>

          {/* LAYER 3: Envelope Front Pocket (Left, Right, Bottom Folds) */}
          <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden rounded-2xl">
            <svg
              className="w-full h-full drop-shadow-2xl"
              viewBox="0 0 500 340"
              preserveAspectRatio="none"
              fill="none"
            >
              {/* Left Flap Fold */}
              <path
                d="M 0 0 L 250 170 L 0 340 Z"
                fill="url(#pocketLeftGrad)"
                stroke="rgba(212,175,55,0.25)"
                strokeWidth="1"
              />
              {/* Right Flap Fold */}
              <path
                d="M 500 0 L 250 170 L 500 340 Z"
                fill="url(#pocketRightGrad)"
                stroke="rgba(212,175,55,0.25)"
                strokeWidth="1"
              />
              {/* Bottom Triangular Pocket Overlay */}
              <path
                d="M 0 340 L 250 160 L 500 340 Z"
                fill="url(#pocketBottomGrad)"
                stroke="url(#goldFoilGrad)"
                strokeWidth="1.5"
              />
            </svg>

            {/* Corner Gold Trim Accents */}
            <div className="absolute bottom-3 left-3 h-5 w-5 border-l-2 border-b-2 border-gold/40 rounded-bl-sm" />
            <div className="absolute bottom-3 right-3 h-5 w-5 border-r-2 border-b-2 border-gold/40 rounded-br-sm" />
          </div>

          {/* LAYER 4: 3D Top Opening Flap */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={{ rotateX: isUnsealing ? -180 : 0 }}
            transition={{ duration: 0.85, ease: [0.4, 0, 0.2, 1] }}
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
              zIndex: isUnsealing ? 5 : 30,
            }}
            className="absolute top-0 inset-x-0 h-[55%] pointer-events-none"
          >
            <svg
              className="w-full h-full drop-shadow-xl"
              viewBox="0 0 500 187"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M 0 0 L 250 187 L 500 0 Z"
                fill="url(#topFlapGrad)"
                stroke="url(#goldFoilGrad)"
                strokeWidth="2"
              />
            </svg>

            {/* Top Corner Filigree */}
            <div className="absolute top-3 left-3 h-4 w-4 border-l border-t border-gold/40" />
            <div className="absolute top-3 right-3 h-4 w-4 border-r border-t border-gold/40" />
          </motion.div>

          {/* LAYER 5: Handcrafted Royal Wax Seal & Monogram (Primary Interaction) */}
          <AnimatePresence>
            {!isUnsealing && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.45, opacity: 0 }}
                transition={{ duration: 0.4 }}
                onClick={handleTriggerOpen}
                className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 cursor-pointer group"
                title="Tap the wax seal to open invitation"
              >
                {/* Outer pulsing golden aura */}
                <div className="absolute -inset-2 rounded-full bg-gold/25 blur-md group-hover:scale-125 transition-transform duration-300 animate-pulse" />

                {/* 3D Handcrafted Metallic Wax Seal */}
                <div className={`relative h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-gradient-to-br ${style.sealBg} border-2 ${style.sealBorder} shadow-[0_14px_35px_rgba(0,0,0,0.9),inset_0_2px_5px_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center transition-transform duration-300 group-hover:scale-110 active:scale-95`}>
                  {/* Outer indented wax ridge ring */}
                  <div className="absolute inset-1.5 rounded-full border border-gold/40 pointer-events-none" />

                  {/* Embossed Monogram inside */}
                  <span className={`font-display text-base sm:text-lg font-bold tracking-widest ${style.sealText} drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]`}>
                    {monogram}
                  </span>
                  
                  {/* Subtle sparkle icon */}
                  <Sparkles className="w-3 h-3 text-gold opacity-90 mt-0.5" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Elegant Subtle Instruction Label (No modern rounded button!) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-9 text-center space-y-1 z-30"
        >
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#D4AF37]/80 font-serif font-medium block">
            ✦ TAP THE WAX SEAL TO OPEN ✦
          </span>
          <p className="text-[10px] font-serif italic text-[#F8F6F2]/45">
            An exclusive digital experience awaits you
          </p>
        </motion.div>

      </div>
    </div>
  );
}

export default InvitationCover;


