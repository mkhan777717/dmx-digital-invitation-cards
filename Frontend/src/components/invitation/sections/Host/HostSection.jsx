import React from "react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { GlassCard } from "../../../common/GlassCard";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

export function HostSection({
  hosts = [
    { name: "Mr. & Mrs. Vance", role: "Parents of the Groom", note: "Welcoming you to join this family celebration." },
    { name: "Mr. & Mrs. Sophia", role: "Parents of the Bride", note: "Honored to celebrate this unionship with our loved ones." }
  ],
}) {
  if (!hosts || hosts.length === 0) return null;

  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-4xl mx-auto">
        <SectionHeading kicker="THE HOSTS" title="With Love From Hosts" align="center" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {hosts.map((host, index) => (
            <GlassCard
              key={index}
              variant="light"
              className="text-center border border-gold/15 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold block">
                  {host.role}
                </span>
                <h4 className="font-display text-xl text-foreground font-semibold">
                  {host.name}
                </h4>
                {host.note && (
                  <p className="text-xs text-foreground/60 leading-relaxed font-serif italic">
                    "{host.note}"
                  </p>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
