import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { GlassCard } from "../../../common/GlassCard";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";
import { motion, AnimatePresence } from "framer-motion";

export function FAQSection({
  faqs = [
    { question: "What is the dress code requirements?", answer: "We request formal black-tie attire. Men in tuxedos or dark formal suits, women in formal gowns." },
    { question: "Is there a guest limit or kids option?", answer: "To ensure an intimate family environment, our celebration will be adults-only." },
    { question: "When should I submit my RSVP responses?", answer: "Please submit your RSVP confirmations before August 15, 2026." }
  ],
}) {
  const [activeIndex, setActiveIndex] = useState(null);

  if (!faqs || faqs.length === 0) return null;

  const toggleIndex = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-3xl mx-auto">
        <SectionHeading kicker="QUESTIONS" title="Frequently Asked" align="center" />

        <div className="space-y-4 max-w-2xl mx-auto">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            
            return (
              <GlassCard
                key={index}
                variant="light"
                className="border border-white/5 overflow-hidden p-0 rounded-2xl"
              >
                {/* Header Question */}
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 transition duration-300 hover:bg-white/[0.01] cursor-pointer"
                >
                  <h4 className="font-display text-base text-foreground font-semibold leading-snug">
                    {faq.question}
                  </h4>
                  <span className="text-gold">
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </span>
                </button>

                {/* Answer Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 0.8 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-white/5 bg-white/[0.01]"
                    >
                      <div className="p-6 text-xs sm:text-sm text-foreground leading-relaxed font-serif italic">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            );
          })}
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
export default FAQSection;
