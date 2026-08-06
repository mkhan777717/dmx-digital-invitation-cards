import React, { useState } from "react";
import { Play, Pause } from "lucide-react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { GlassCard } from "../../../common/GlassCard";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

export function VideoSection({
  videoUrl,
  thumbnailUrl,
  title = "Video Presentation",
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!videoUrl) return null;

  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-4xl mx-auto">
        <SectionHeading kicker="THE INSIGHT" title={title} align="center" />

        <GlassCard variant="light" className="border border-gold/15 p-0 overflow-hidden aspect-video rounded-[2.5rem] relative group shadow-2xl">
          {isPlaying ? (
            <video
              src={videoUrl}
              controls
              autoPlay
              className="w-full h-full object-cover"
              onPause={() => setIsPlaying(false)}
              onPlay={() => setIsPlaying(true)}
            />
          ) : (
            <div className="absolute inset-0 w-full h-full">
              {thumbnailUrl ? (
                <img
                  src={thumbnailUrl}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full bg-[#160a2b]/30" />
              )}
              
              {/* Overlay shading */}
              <div className="absolute inset-0 bg-[#0b0b12]/50 group-hover:bg-[#0b0b12]/40 transition duration-300" />

              {/* Play Button */}
              <button
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 flex items-center justify-center pointer-events-auto"
              >
                <div className="h-16 w-16 rounded-full bg-gold hover:bg-gold-soft text-noir flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 shadow-2xl cursor-pointer">
                  <Play size={24} className="ml-1 text-noir" />
                </div>
              </button>
            </div>
          )}
        </GlassCard>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
export default VideoSection;
