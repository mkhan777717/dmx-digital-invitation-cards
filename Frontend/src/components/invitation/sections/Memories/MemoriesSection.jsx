import React from "react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { GlassCard } from "../../../common/GlassCard";
import { ImageFrame } from "../../../common/ImageFrame";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

export function MemoriesSection({
  memories = [
    { image: "", caption: "Our first trip together to the mountains.", year: "2024" },
    { image: "", caption: "The day we got engaged under the warm sun.", year: "2025" }
  ],
}) {
  if (!memories || memories.length === 0) return null;

  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-4xl mx-auto">
        <SectionHeading kicker="MEMORIES" title="Our Captured Path" align="center" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {memories.map((item, index) => (
            <GlassCard
              key={index}
              variant="light"
              className="border border-white/5 flex flex-col gap-4"
            >
              <ImageFrame
                src={item.image}
                alt={item.caption}
                aspectRatio="square"
                frameType="gold-corners"
              />
              <div className="space-y-2 mt-2">
                <span className="text-[10px] tracking-widest text-gold font-semibold uppercase block">
                  YEAR {item.year}
                </span>
                <p className="text-xs text-foreground/75 leading-relaxed font-serif italic">
                  "{item.caption}"
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
