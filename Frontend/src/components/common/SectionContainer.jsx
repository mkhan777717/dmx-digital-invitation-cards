import React from "react";

export function SectionContainer({
  id,
  className = "",
  bgType = "none", // none, dark, glass, glass-strong, royal
  children,
  ...props
}) {
  const bgClasses = {
    none: "bg-transparent",
    dark: "bg-[#0B0B12]",
    glass: "glass",
    "glass-strong": "glass-strong",
    royal: "bg-[#2D0A54] text-[#F8F6F2]",
  };

  return (
    <section
      id={id}
      className={`relative w-full py-16 px-4 md:py-24 md:px-8 max-w-7xl mx-auto rounded-[2rem] overflow-hidden ${bgClasses[bgType] || ""} ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}
