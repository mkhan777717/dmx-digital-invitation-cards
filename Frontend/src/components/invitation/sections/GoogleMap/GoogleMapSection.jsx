import React from "react";
import { MapPin, Navigation } from "lucide-react";
import { SectionContainer } from "../../../common/SectionContainer";
import { GlassCard } from "../../../common/GlassCard";
import { PrimaryButton } from "../../../common/PrimaryButton";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

export function GoogleMapSection({
  mapsUrl = "https://maps.google.com",
  embedUrl,
  title = "Map & Directions",
}) {
  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-4xl mx-auto">
        <GlassCard variant="light" className="border border-gold/15 overflow-hidden p-0 rounded-[2.5rem]">
          {/* Header Bar inside card */}
          <div className="p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 bg-white/[0.01]">
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1.5">
                <MapPin size={12} />
                THE LOCATION
              </span>
              <h3 className="font-display text-xl text-foreground font-semibold">
                {title}
              </h3>
            </div>
            {mapsUrl && (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <PrimaryButton className="!py-2.5 !px-5 text-[10px] flex items-center gap-1.5">
                  <Navigation size={12} />
                  Get Directions
                </PrimaryButton>
              </a>
            )}
          </div>

          {/* Map display */}
          <div className="w-full aspect-video md:aspect-[21/9] bg-noir/25 relative">
            {embedUrl ? (
              <iframe
                title="Google Map Venue"
                src={embedUrl}
                className="w-full h-full border-0 filter invert grayscale opacity-80 contrast-125"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-center p-8 bg-gradient-to-tr from-white/[0.01] via-transparent to-white/[0.02]">
                <MapPin size={36} className="text-gold/30 animate-bounce" />
                <p className="text-xs text-foreground/40 font-serif italic max-w-xs">
                  Interact with the directions button above to view map details on Google Maps.
                </p>
              </div>
            )}
          </div>
        </GlassCard>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
export default GoogleMapSection;
