import React from "react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { GlassCard } from "../../../common/GlassCard";
import { ImageFrame } from "../../../common/ImageFrame";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

export function FamilySection({
  members = [
    { name: "Diana Sophia", role: "Maid of Honor", relation: "Sister of the Bride", image: "" },
    { name: "Arthur Vance", role: "Best Man", relation: "Brother of the Groom", image: "" },
  ],
}) {
  if (!members || members.length === 0) return null;

  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-4xl mx-auto">
        <SectionHeading kicker="THE BRIDAL PARTY" title="Family & Friends" align="center" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {members.map((member, index) => (
            <GlassCard
              key={index}
              variant="light"
              className="text-center border border-white/5 flex flex-col items-center gap-4"
            >
              <ImageFrame
                src={member.image}
                alt={member.name}
                aspectRatio="square"
                frameType="gold-corners"
                className="w-24 h-24 rounded-full border border-gold/20"
              />
              <div className="space-y-1">
                <h4 className="font-display text-lg text-foreground font-semibold">
                  {member.name}
                </h4>
                <span className="text-[10px] uppercase tracking-wider text-gold block font-semibold">
                  {member.role}
                </span>
                {member.relation && (
                  <span className="text-[10px] text-foreground/40 block">
                    {member.relation}
                  </span>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
