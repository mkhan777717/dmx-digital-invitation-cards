import React from "react";
import { Music, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { SectionContainer } from "../../../common/SectionContainer";
import { GlassCard } from "../../../common/GlassCard";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

export function MusicPlayer({
  isPlaying = false,
  onToggle,
  trackName = "Backing Track",
}) {
  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-md mx-auto">
        <GlassCard
          variant="light"
          className="border border-gold/15 p-6 flex items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            {/* Pulsing Music Icon */}
            <div className={`h-12 w-12 rounded-full flex items-center justify-center border border-gold/30 bg-gold/10 text-gold ${isPlaying ? 'animate-spin-slow' : ''}`}>
              <Music size={18} />
            </div>

            {/* Track Info */}
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest text-[#F8F6F2]/40 font-semibold block">
                BACKGROUND ATMOSPHERE
              </span>
              <h4 className="font-display text-sm text-foreground font-semibold leading-normal truncate max-w-[200px]">
                {trackName}
              </h4>
            </div>
          </div>

          {/* Controls & Mini visualizer */}
          <div className="flex items-center gap-4">
            {isPlaying && (
              <div className="flex items-end gap-0.5 h-6">
                {[1, 2, 3, 4].map((bar) => (
                  <div
                    key={bar}
                    className="w-0.75 bg-gold rounded-full animate-bounce"
                    style={{
                      height: `${Math.random() * 100}%`,
                      animationDuration: `${0.5 + Math.random() * 0.5}s`,
                      animationDelay: `${Math.random() * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            )}
            
            <button
              onClick={onToggle}
              className="h-10 w-10 rounded-full bg-gold hover:bg-gold-soft text-noir flex items-center justify-center transition shadow-[0_4px_15px_-4px_rgba(212,175,55,0.4)] cursor-pointer"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
            </button>
          </div>
        </GlassCard>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
export default MusicPlayer;
