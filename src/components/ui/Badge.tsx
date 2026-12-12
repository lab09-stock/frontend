import React from "react";

type BadgeProps = {
  text: string;
  className?: string;
};

export function Badge({ text, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-500 ${className}`}
    >
      {text}
    </span>
  );
}
