import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { InvitationCover } from "./InvitationCover";
import { RevealAnimation } from "./RevealAnimation";
import { Volume2, VolumeX } from "lucide-react";

export function InvitationWrapper({
  musicUrl,
  coverProps = {},
  children,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioObj, setAudioObj] = useState(null);
  
  // Prevent scrolling when closed
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Audio setup
  useEffect(() => {
    if (musicUrl) {
      const audio = new Audio(musicUrl);
      audio.loop = true;
      setAudioObj(audio);
    }
    return () => {
      if (audioObj) {
        audioObj.pause();
      }
    };
  }, [musicUrl]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if (audioObj) {
        audioObj.pause();
      }
    };
  }, [audioObj]);

  const handleOpen = () => {
    setIsRevealing(true);
    
    // Play music after user interaction
    if (audioObj) {
      audioObj.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Audio play blocked: ", err));
    }

    // Delay setting isOpen so reveal animation finishes
    setTimeout(() => {
      setIsOpen(true);
      setIsRevealing(false);
    }, 1200);
  };

  const handleToggleMusic = () => {
    if (!audioObj) return;
    if (isPlaying) {
      audioObj.pause();
      setIsPlaying(false);
    } else {
      audioObj.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Audio play blocked: ", err));
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0B0B12] text-[#F8F6F2]">
      {/* Cover Screen */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="cover"
            className="fixed inset-0 z-40 overflow-y-auto"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <InvitationCover
              {...coverProps}
              onOpen={handleOpen}
              isOpening={isRevealing}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen Reveal transition panels */}
      <RevealAnimation isRevealing={isRevealing} theme={coverProps.theme} />

      {/* Main Invitation Page Content */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative w-full"
        >
          {children}

          {/* Music Control Widget */}
          {audioObj && (
            <button
              onClick={handleToggleMusic}
              className="fixed bottom-6 right-6 z-50 rounded-full bg-[#0B0B12]/80 backdrop-blur-md border border-[#D4AF37]/30 p-4 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0B12] transition-all duration-300 shadow-2xl flex items-center gap-2"
            >
              {isPlaying ? (
                <>
                  <Volume2 size={16} className="animate-bounce" />
                  <span className="text-[10px] font-semibold tracking-wider uppercase pr-1">Mute</span>
                </>
              ) : (
                <>
                  <VolumeX size={16} />
                  <span className="text-[10px] font-semibold tracking-wider uppercase pr-1">Play Music</span>
                </>
              )}
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
}
