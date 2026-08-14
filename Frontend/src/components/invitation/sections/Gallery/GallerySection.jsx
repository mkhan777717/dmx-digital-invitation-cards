import React, { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { ImageFrame } from "../../../common/ImageFrame";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";
import { motion, AnimatePresence } from "framer-motion";

/**
 * GallerySection
 *
 * Photo gallery with lightbox. All overlay colors from theme CSS vars.
 *
 * Variants:
 *   "grid"       → uniform 3-column grid with gold-corners frames (default)
 *   "editorial"  → asymmetric mosaic — first image spans 2 rows, rest fill in
 *   "masonry"    → single-column on mobile, 2-col on md, 3-col on lg (Pinterest style)
 *
 * @param {string[]} images
 * @param {"grid"|"editorial"|"masonry"} variant
 */
export function GallerySection({
  images = [],
  variant = "grid",
}) {
  const [selectedImg, setSelectedImg] = useState(null);

  if (!images || images.length === 0) return null;

  const overlayStyle = {
    background: "var(--theme-overlay-bg, rgba(11,11,18,0.5))",
  };

  const iconContainerStyle = {
    background: "rgba(255,255,255,0.10)",
    color: "var(--theme-accent, #D4AF37)",
  };

  const renderGrid = () => {
    if (variant === "editorial") {
      return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px] md:auto-rows-[220px]">
          {images.map((img, index) => (
            <div
              key={index}
              className={`relative group cursor-pointer overflow-hidden rounded-[1.5rem] ${
                index === 0 ? "row-span-2 col-span-1" : ""
              }`}
              onClick={() => setSelectedImg(img)}
            >
              <img
                src={img}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={overlayStyle}
              >
                <div className="h-10 w-10 rounded-full flex items-center justify-center" style={iconContainerStyle}>
                  <ZoomIn size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (variant === "masonry") {
      return (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative group cursor-pointer break-inside-avoid overflow-hidden rounded-[1.5rem]"
              onClick={() => setSelectedImg(img)}
            >
              <img
                src={img}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={overlayStyle}
              >
                <div className="h-10 w-10 rounded-full flex items-center justify-center" style={iconContainerStyle}>
                  <ZoomIn size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    // Default: "grid" variant
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((img, index) => (
          <div
            key={index}
            className="relative group cursor-pointer"
            onClick={() => setSelectedImg(img)}
          >
            <ImageFrame
              src={img}
              alt={`Gallery image ${index + 1}`}
              aspectRatio="square"
              frameType="gold-corners"
            />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[2rem] flex items-center justify-center pointer-events-none"
              style={overlayStyle}
            >
              <div
                className="h-10 w-10 rounded-full flex items-center justify-center"
                style={iconContainerStyle}
              >
                <ZoomIn size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-5xl mx-auto">
        <SectionHeading kicker="CAPTURED MOMENTS" title="Gallery" align="center" />
        {renderGrid()}
      </AnimatedSectionWrapper>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImg && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImg(null)}
              className="fixed inset-0 backdrop-blur-sm"
              style={{ background: "rgba(11,11,18,0.95)" }}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl max-h-[90vh] z-10 overflow-hidden rounded-[2rem]"
              style={{
                border: "1px solid var(--theme-card-border, rgba(212,175,55,0.2))",
              }}
            >
              <img
                src={selectedImg}
                alt="Selected Gallery Preview"
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setSelectedImg(null)}
                className="absolute top-4 right-4 p-2 rounded-full transition-colors"
                style={{
                  color: "rgba(255,255,255,0.7)",
                  background: "rgba(0,0,0,0.4)",
                }}
              >
                <X size={20} />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </SectionContainer>
  );
}

export default GallerySection;
