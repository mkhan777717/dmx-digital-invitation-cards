import React from "react";

export function LoadingSkeleton({
  type = "text", // text, card, avatar, image
  className = "",
}) {
  const typeClasses = {
    text: "h-4 w-3/4 rounded bg-white/[0.04] relative overflow-hidden",
    card: "h-48 w-full rounded-[2rem] bg-white/[0.03] border border-white/5 relative overflow-hidden",
    avatar: "h-12 w-12 rounded-full bg-white/[0.04] relative overflow-hidden",
    image: "h-64 w-full rounded-[2rem] bg-white/[0.03] border border-white/5 relative overflow-hidden",
  };

  return (
    <div className={`animate-pulse ${typeClasses[type] || typeClasses.text} ${className}`}>
      {/* Golden shimmer effect */}
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/10 to-transparent animate-shimmer" 
        style={{
          animationName: 'shimmer',
          animationDuration: '2s',
          animationIterationCount: 'infinite',
        }}
      />
    </div>
  );
}
