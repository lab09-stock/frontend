import React from "react";

type BadgeProps = {
  text: string;
  tone?: "neutral" | "info" | "warning" | "danger";
  dot?: boolean;
  className?: string;
};

const toneStyles = {
  neutral: "border-gray-200 bg-gray-50 text-gray-500",
  info: "border-transparent bg-blue-100 text-blue-700",
  warning: "border-transparent bg-orange-100 text-orange-800",
  danger: "border-transparent bg-red-100 text-red-700",
};

export function Badge({
  text,
  tone = "neutral",
  dot = false,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap ${toneStyles[tone]} ${className}`}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {text}
    </span>
  );
}
