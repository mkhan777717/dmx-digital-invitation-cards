import React, { useState } from "react";
import { Gift, Copy, Check, ExternalLink } from "lucide-react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { GlassCard } from "../../../common/GlassCard";
import { PrimaryButton } from "../../../common/PrimaryButton";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

export function GiftRegistrySection({
  registries = [
    { name: "Luxury Registry", accountInfo: "IBAN: IT99 A123 4567 8901 2345 6789 012", link: "https://registry.com", logo: "" }
  ],
}) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  if (!registries || registries.length === 0) return null;

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-4xl mx-auto">
        <SectionHeading kicker="SUPPORT & WISHES" title="Gift Registry" align="center" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {registries.map((item, index) => (
            <GlassCard
              key={index}
              variant="light"
              className="border border-gold/15 p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <Gift size={18} />
                </div>
                
                <h4 className="font-display text-lg text-foreground font-semibold">
                  {item.name}
                </h4>

                {item.accountInfo && (
                  <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 flex items-center justify-between gap-3">
                    <span className="text-[10px] text-foreground/70 font-mono break-all leading-normal">
                      {item.accountInfo}
                    </span>
                    <button
                      onClick={() => handleCopy(item.accountInfo, index)}
                      className="text-gold hover:text-gold-soft transition p-1"
                    >
                      {copiedIndex === index ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    </button>
                  </div>
                )}
              </div>

              {item.link && (
                <div className="border-t border-white/5 pt-4 mt-6">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full"
                  >
                    <PrimaryButton className="w-full !py-2.5 text-[10px] flex items-center justify-center gap-1.5">
                      Visit Registry
                      <ExternalLink size={12} />
                    </PrimaryButton>
                  </a>
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
export default GiftRegistrySection;
