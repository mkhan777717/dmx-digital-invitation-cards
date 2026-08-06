import React from "react";
import { Phone, Mail, User } from "lucide-react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { GlassCard } from "../../../common/GlassCard";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

export function ContactSection({
  contacts = [
    { name: "Julien Vance", role: "Groom Office", phone: "+39 123 4567 890", email: "groom@premier.com" },
    { name: "Elena Sophia", role: "Bride Office", phone: "+39 098 7654 321", email: "bride@premier.com" }
  ],
}) {
  if (!contacts || contacts.length === 0) return null;

  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-4xl mx-auto">
        <SectionHeading kicker="ASSISTANCE" title="Contact Us" align="center" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {contacts.map((contact, index) => (
            <GlassCard
              key={index}
              variant="light"
              className="border border-white/5 p-6 flex flex-col gap-4 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <User size={14} />
                </div>
                <div>
                  <h4 className="font-display text-base text-foreground font-semibold leading-normal">
                    {contact.name}
                  </h4>
                  <span className="text-[9px] uppercase tracking-wider text-gold font-semibold block">
                    {contact.role}
                  </span>
                </div>
              </div>

              <div className="space-y-2 border-t border-white/5 pt-4">
                {contact.phone && (
                  <a
                    href={`tel:${contact.phone}`}
                    className="flex items-center gap-2.5 text-xs text-foreground/70 hover:text-gold transition-colors"
                  >
                    <Phone size={12} className="text-gold/60" />
                    <span>{contact.phone}</span>
                  </a>
                )}
                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-2.5 text-xs text-foreground/70 hover:text-gold transition-colors"
                  >
                    <Mail size={12} className="text-gold/60" />
                    <span className="truncate">{contact.email}</span>
                  </a>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
export default ContactSection;
