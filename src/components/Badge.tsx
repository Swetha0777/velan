import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "green" | "yellow" | "outline";
  className?: string;
}

export function Badge({
  children,
  variant = "green",
  className = "",
}: BadgeProps) {
  const styles = {
    green: "bg-brand-50 text-brand-700 border border-brand-100",
    yellow: "bg-sun-100 text-ink-900 border border-sun-400/40",
    outline: "bg-white/95 text-brand-700 border border-[#E5EAE6]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
