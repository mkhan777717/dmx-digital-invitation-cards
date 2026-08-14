import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionContainer } from "../../../common/SectionContainer";
import { ImageFrame } from "../../../common/ImageFrame";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";
import { motion, AnimatePresence } from "framer-motion";

export function PhotoCarousel({
  images = [],
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-3xl mx-auto">
        <div className="relative aspect-square sm:aspect-video w-full max-w-2xl mx-auto overflow-hidden rounded-[2.5rem] border border-gold/15 shadow-2xl">
          {/* Slides */}
          <div className="absolute inset-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8 }}
                className="w-full h-full"
              >
                <img
                  src={images[currentIndex]}
                  alt={`Slide ${currentIndex + 1}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-noir/50 via-transparent to-transparent pointer-events-none" />

          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full glass border border-white/10 text-gold flex items-center justify-center hover:bg-gold hover:text-noir transition duration-300 shadow-lg cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full glass border border-white/10 text-gold flex items-center justify-center hover:bg-gold hover:text-noir transition duration-300 shadow-lg cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === index ? "w-6 bg-gold" : "w-1.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
export default PhotoCarousel;
