import React from "react";
import { PrimaryButton } from "./PrimaryButton";

export function EmptyState({
  icon = "✉️",
  title = "No Content Available",
  description = "There is currently no information configured for this section.",
  actionText,
  onAction,
  className = "",
}) {
  return (
    <div className={`glass rounded-[2rem] p-12 md:p-16 text-center border border-dashed border-[#D4AF37]/20 flex flex-col items-center justify-center gap-6 max-w-lg mx-auto ${className}`}>
      <span className="text-4xl text-gold/60">{icon}</span>
      <div className="space-y-2">
        <h3 className="font-display text-xl text-foreground font-medium">{title}</h3>
        <p className="text-xs text-foreground/50 leading-relaxed max-w-sm">{description}</p>
      </div>
      {actionText && onAction && (
        <PrimaryButton onClick={onAction} className="!py-2.5 !px-6 text-[10px]">
          {actionText}
        </PrimaryButton>
      )}
    </div>
  );
}
