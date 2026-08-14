import React from "react";
import { motion } from "framer-motion";

/**
 * ImageFrame
 *
 * A themed photo frame wrapper. Corner/border decoration reads from theme vars.
 *
 * @param {string} src
 * @param {string} alt
 * @param {"square"|"portrait"|"video"} aspectRatio
 * @param {"gold-corners"|"arched"|"double-border"} frameType
 * @param {string} className
 */
export function ImageFrame({
  src,
  alt = "",
  aspectRatio = "square",
  frameType = "gold-corners",
  className = "",
}) {
  const aspectClasses = {
    square: "aspect-square",
    portrait: "aspect-[3/4]",
    video: "aspect-video",
  };

  const frameClasses = {
    "gold-corners": "rounded-[2rem]",
    arched: "rounded-t-[10rem] rounded-b-[2rem]",
    "double-border": "rounded-[2rem] p-2 border border-white/5",
  };

  // Corner accent color from theme
  const cornerStyle = {
    borderColor: "var(--theme-frame-corner, #D4AF37)",
    opacity: "var(--theme-frame-corner-opacity, 0.6)",
  };

  return (
    <div
      className={`relative overflow-hidden group select-none ${
        aspectClasses[aspectRatio] || aspectClasses.square
      } ${frameClasses[frameType] || ""} ${className}`}
      style={
        frameType === "double-border"
          ? {
              background:
                "linear-gradient(135deg, var(--theme-accent-muted, rgba(212,175,55,0.15)), transparent, var(--theme-accent-muted, rgba(212,175,55,0.15)))",
            }
          : {}
      }
    >
      {/* Gold corner decorators */}
      {frameType === "gold-corners" && (
        <>
          <div
            className="absolute left-3 top-3 h-5 w-5 border-l border-t z-10 transition-all group-hover:left-2 group-hover:top-2"
            style={cornerStyle}
          />
          <div
            className="absolute right-3 top-3 h-5 w-5 border-r border-t z-10 transition-all group-hover:right-2 group-hover:top-2"
            style={cornerStyle}
          />
          <div
            className="absolute left-3 bottom-3 h-5 w-5 border-l border-b z-10 transition-all group-hover:left-2 group-hover:bottom-2"
            style={cornerStyle}
          />
          <div
            className="absolute right-3 bottom-3 h-5 w-5 border-r border-b z-10 transition-all group-hover:right-2 group-hover:bottom-2"
            style={cornerStyle}
          />
        </>
      )}

      {/* Main Image Container */}
      <div
        className={`h-full w-full overflow-hidden border border-white/10 ${
          frameType === "arched"
            ? "rounded-t-[10rem] rounded-b-[2rem]"
            : "rounded-[2rem]"
        }`}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105 img-motion"
          />
        ) : (
          <div
            className="h-full w-full flex items-center justify-center text-[10px] tracking-widest font-serif italic"
            style={{
              background: "var(--theme-frame-placeholder-bg, rgba(11,11,18,0.4))",
              color: "var(--theme-frame-placeholder-text, rgba(212,175,55,0.3))",
            }}
          >
            PREMIER FRAME
          </div>
        )}
      </div>

      {/* Gradient overlay */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
          frameType === "arched"
            ? "rounded-t-[10rem] rounded-b-[2rem]"
            : "rounded-[2rem]"
        }`}
        style={{
          background: "var(--theme-frame-overlay, linear-gradient(to top, rgba(11,11,18,0.4), transparent))",
        }}
      />
    </div>
  );
}
