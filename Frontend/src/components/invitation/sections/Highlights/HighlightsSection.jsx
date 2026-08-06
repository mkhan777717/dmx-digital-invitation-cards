import React from "react";
import * as Icons from "lucide-react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { GlassCard } from "../../../common/GlassCard";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

export function HighlightsSection({
  highlights = [
    { icon: "Sparkles", title: "Valet Parking", description: "Complementary parking is arranged for all invited guests inside the main villa gates." },
    { icon: "Gift", title: "Gifting Guide", description: "Your presence is our ultimate gift. Should you wish, details are on the registry page." },
    { icon: "Users", title: "Adults Only", description: "To allow our guests to celebrate freely, we request an adults-only celebration." }
  ],
}) {
  if (!highlights || highlights.length === 0) return null;

  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-4xl mx-auto">
        <SectionHeading kicker="EVENT INFOS" title="Event Highlights" align="center" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {highlights.map((hl, index) => {
            // Dynamically load icon if it exists in lucide-react
            const IconComponent = Icons[hl.icon] || Icons.Sparkles;
            
            return (
              <GlassCard
                key={index}
                variant="light"
                className="border border-white/5 flex flex-col gap-4 text-left"
              >
                <div className="h-10 w-10 rounded-full bg-gold/15 flex items-center justify-center text-gold">
                  <IconComponent size={18} />
                </div>
                <div className="space-y-2">
                  <h4 className="font-display text-lg text-foreground font-semibold">
                    {hl.title}
                  </h4>
                  <p className="text-xs text-[#F8F6F2]/60 leading-relaxed font-serif italic">
                    {hl.description}
                  </p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
