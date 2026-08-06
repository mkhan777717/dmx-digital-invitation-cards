import React from "react";
import { motion } from "framer-motion";
import { Crown } from "lucide-react";
import { ThemeProvider } from "../../themes/ThemeProvider";
import { royalTheme } from "../../themes/royalTheme";
import { InvitationWrapper } from "../../components/invitation/wrapper/InvitationWrapper";
import { HeroSection } from "../../components/invitation/sections/Hero/HeroSection";
import { CountdownSection } from "../../components/invitation/sections/Countdown/CountdownSection";
import { EventDetailsSection } from "../../components/invitation/sections/EventDetails/EventDetailsSection";
import { TimelineSection } from "../../components/invitation/sections/Timeline/TimelineSection";
import { GallerySection } from "../../components/invitation/sections/Gallery/GallerySection";
import { StorySection } from "../../components/invitation/sections/Story/StorySection";
import { DressCodeSection } from "../../components/invitation/sections/DressCode/DressCodeSection";
import { QuoteSection } from "../../components/invitation/sections/Quote/QuoteSection";
import { VenueSection } from "../../components/invitation/sections/Venue/VenueSection";
import { CTASection } from "../../components/invitation/sections/CTA/CTASection";
import { FooterSection } from "../../components/invitation/sections/Footer/FooterSection";
import { DecorativeDivider } from "../../components/common/DecorativeDivider";
import { AnimatedBackground } from "../../components/common/AnimatedBackground";

export function RoyalWeddingTemplate({
  eventDetails = {},
  images = [],
  music,
  onRsvpClick,
}) {
  const formattedDate = eventDetails.date || "Date Unspecified";
  const formattedTime = eventDetails.time || "Time Unspecified";

  const brideGroomNames =
    eventDetails.brideName && eventDetails.groomName
      ? `${eventDetails.brideName} & ${eventDetails.groomName}`
      : null;

  const namesText =
    brideGroomNames ||
    eventDetails.names ||
    eventDetails.celebrantName ||
    eventDetails.eventTitle ||
    "Elena Sophia & Julien Vance";

  // Monogram for top crest
  const getMonogram = (str) => {
    if (!str) return "✧";
    const clean = str.replace(/ROYAL WEDDING|WEDDING|INVITATION/gi, "").trim();
    const parts = clean.split(/&|\+|\bAND\b/i).map((s) => s.trim());
    if (parts.length >= 2 && parts[0] && parts[1]) {
      return `${parts[0].charAt(0).toUpperCase()} & ${parts[1].charAt(0).toUpperCase()}`;
    }
    const words = clean.split(/\s+/).filter(Boolean);
    if (words.length >= 2) {
      return `${words[0].charAt(0).toUpperCase()}&${words[words.length - 1].charAt(0).toUpperCase()}`;
    }
    return clean.charAt(0).toUpperCase() || "✧";
  };

  const monogram = getMonogram(namesText);
  const musicUrl = typeof music === "string" ? music : music?.url;

  const coverProps = {
    theme: "royal",
    title: "YOU ARE CORDIALLY INVITED",
    names: namesText,
    subtitle:
      eventDetails.subtitle ||
      "To celebrate our holy union & wedding ceremony",
  };

  const heroImage = images && images.length > 0 ? images[0] : null;
  const galleryImages = images && images.length > 1 ? images.slice(1) : images;
  const storyImages = images && images.length > 1 ? [images[1]] : images;

  return (
    <InvitationWrapper musicUrl={musicUrl} coverProps={coverProps}>
      {/*
       * ─────────────────────────────────────────────────────────────────────
       * ROYAL TEMPLATE CHROME
       * Everything below is Royal-specific visual identity. The reusable
       * section components inside ThemeProvider inherit theming through CSS
       * custom properties — they contain no hardcoded Royal styling.
       * ─────────────────────────────────────────────────────────────────────
       */}
      <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#0F051C] via-[#080210] to-[#150426] text-[#FAF6F0] selection:bg-[#D4AF37]/30 selection:text-white py-6 sm:py-10 md:py-16 px-3 sm:px-6">

        {/* Luxury sparkle particle layer */}
        <AnimatedBackground variant="sparkles" />

        {/* Velvet spotlight radial gradient */}
        <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_50%_25%,_rgba(212,175,55,0.11)_0%,_rgba(24,8,44,0.4)_45%,_rgba(6,2,12,0.98)_100%)]" />

        {/* Fixed viewport gold filigree border */}
        <div className="fixed inset-3 md:inset-6 border border-[#D4AF37]/20 rounded-2xl md:rounded-3xl pointer-events-none z-30 shadow-[inset_0_0_80px_rgba(0,0,0,0.8)]" />

        {/* ── MAIN CONTINUOUS INVITATION PAPER BODY ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-4xl mx-auto rounded-[2.5rem] sm:rounded-[3rem] md:rounded-[3.5rem] bg-gradient-to-b from-[#1A0B34]/95 via-[#130726]/95 to-[#0B0418]/95 border-2 border-[#D4AF37]/35 p-6 sm:p-12 md:p-18 shadow-[0_40px_120px_rgba(0,0,0,0.95),inset_0_1px_3px_rgba(212,175,55,0.2)] backdrop-blur-md overflow-hidden"
        >
          {/* Corner gold foil filigree — TEMPLATE CHROME (not in components) */}
          <div className="absolute top-6 left-6 h-10 w-10 border-t-2 border-l-2 border-[#D4AF37]/60 rounded-tl-sm pointer-events-none" />
          <div className="absolute top-6 right-6 h-10 w-10 border-t-2 border-r-2 border-[#D4AF37]/60 rounded-tr-sm pointer-events-none" />
          <div className="absolute bottom-6 left-6 h-10 w-10 border-b-2 border-l-2 border-[#D4AF37]/60 rounded-bl-sm pointer-events-none" />
          <div className="absolute bottom-6 right-6 h-10 w-10 border-b-2 border-r-2 border-[#D4AF37]/60 rounded-br-sm pointer-events-none" />

          {/* Inner hairline gold border */}
          <div className="absolute inset-4 sm:inset-6 border border-[#D4AF37]/20 rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3rem] pointer-events-none" />

          {/* Silk paper dot texture overlay */}
          <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:14px_14px] pointer-events-none" />

          {/*
           * ── THEMED SECTION CONTENT ──────────────────────────────────────
           * ThemeProvider injects royalTheme tokens as CSS custom properties.
           * All section components read var(--theme-*) — zero hardcoded colors.
           * Variant props control layout/presentation.
           */}
          <ThemeProvider theme={royalTheme}>
            <div className="relative z-10 space-y-16 sm:space-y-24 py-4">

              {/* Royal Monogram Crest — TEMPLATE CHROME */}
              <div className="flex flex-col items-center gap-2 pt-4 text-center">
                <div className="h-14 w-14 rounded-full border-2 border-[#D4AF37]/50 flex items-center justify-center bg-[#D4AF37]/10 text-[#D4AF37] shadow-lg">
                  <Crown size={22} />
                </div>
                <span className="font-serif text-xs tracking-[0.4em] text-[#D4AF37] font-bold uppercase mt-1">
                  ✦ {monogram} ✦
                </span>
                <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent mt-2" />
              </div>

              {/* 1. HERO */}
              <HeroSection
                names={namesText}
                title="ROYAL WEDDING"
                kicker="THE HONOR OF YOUR PRESENCE IS REQUESTED"
                dateText={`${formattedDate} · ${formattedTime}`}
                bgImage={heroImage}
                variant="royal"
              />

              <DecorativeDivider variant="diamond" className="max-w-xl mx-auto opacity-75" />

              {/* 2. COUNTDOWN */}
              {eventDetails.date && (
                <CountdownSection
                  targetDate={eventDetails.date}
                  title="THE MOMENT APPROACHES IN"
                  variant="tiles"
                />
              )}

              {/* 3. QUOTE / BLESSING */}
              {eventDetails.quote ? (
                <QuoteSection
                  quote={eventDetails.quote}
                  author="OUR BLESSINGS"
                  variant="centered"
                />
              ) : (
                <QuoteSection
                  quote="Two lives, two hearts, joined together in friendship, united forever in love."
                  author="THE ROYAL BLESSING"
                  variant="centered"
                />
              )}

              <DecorativeDivider variant="flourish" className="max-w-xl mx-auto opacity-75" />

              {/* 4. EVENT DETAILS */}
              <EventDetailsSection
                date={formattedDate}
                time={formattedTime}
                venue={eventDetails.venue || "Venue Address Unspecified"}
                mapsUrl={eventDetails.mapsUrl}
                variant="cards"
              />

              {/* 5. VENUE */}
              {eventDetails.venueDescription && (
                <>
                  <DecorativeDivider variant="simple" className="max-w-xl mx-auto opacity-60" />
                  <VenueSection
                    title={eventDetails.venueName || "The Grand Sanctuary"}
                    description={eventDetails.venueDescription}
                    address={eventDetails.venue}
                    images={images}
                    variant="image-left"
                  />
                </>
              )}

              <DecorativeDivider variant="simple" className="max-w-xl mx-auto opacity-60" />

              {/* 6. STORY */}
              <StorySection
                title="Our Wedding Story"
                paragraphs={[
                  "Love is patient, love is kind. It does not envy, it does not boast, it is not proud. It always protects, always trusts, always hopes, always perseveres.",
                  "Under the golden light of this beautiful sanctuary, we invite you to join us in celebrating our eternal union, as two lives merge into one beautiful story.",
                ]}
                images={storyImages}
                variant="image-right"
              />

              <DecorativeDivider variant="diamond" className="max-w-xl mx-auto opacity-75" />

              {/* 7. TIMELINE */}
              <TimelineSection
                events={[
                  { time: "05:00 PM", title: "Welcoming Reception", description: "Arrival of guests, welcome cocktails, and visual harp string music." },
                  { time: "06:00 PM", title: "Sacred Ceremony", description: "Holy vows exchanges and blessing ritual proceedings." },
                  { time: "07:30 PM", title: "Cocktail Reception", description: "Champagne service, high-end appetizers, and greetings." },
                  { time: "09:00 PM", title: "Dinner & Dance Gala", description: "Sit-down fine dining experience followed by live orchestra dance opening." },
                ]}
                variant="vertical"
              />

              {/* 8. GALLERY */}
              {galleryImages.length > 0 && (
                <>
                  <DecorativeDivider variant="flourish" className="max-w-xl mx-auto opacity-75" />
                  <GallerySection
                    images={galleryImages}
                    variant="grid"
                  />
                </>
              )}

              {/* 9. DRESS CODE */}
              {eventDetails.dressCode && (
                <>
                  <DecorativeDivider variant="diamond" className="max-w-xl mx-auto opacity-75" />
                  <DressCodeSection
                    title="Attire Requirements"
                    guidelines={eventDetails.dressCode}
                    variant="swatches"
                  />
                </>
              )}

              <DecorativeDivider variant="simple" className="max-w-xl mx-auto opacity-60" />

              {/* 10. RSVP CTA */}
              <CTASection
                title="Will You Attend?"
                description="Kindly RSVP to confirm your seat. We look forward to sharing this magical union with you."
                buttonText="Confirm Attendance"
                onAction={onRsvpClick}
                variant="card"
              />

              {/* 11. FOOTER */}
              <FooterSection
                text="Designed by Premier Invites Studio · All Rights Reserved"
                variant="full"
              />

            </div>
          </ThemeProvider>
        </motion.div>
      </div>
    </InvitationWrapper>
  );
}

export default RoyalWeddingTemplate;
