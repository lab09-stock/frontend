import type { HTMLAttributes } from "react";

type WideCardProps = HTMLAttributes<HTMLDivElement>;

const cardStyles = "w-full rounded-2xl bg-white p-6 shadow-sm border border-gray-100"
  

export function WideCard({
  className = "",
  children,
  ...props
}: WideCardProps) {
  return (
    <div className={`${cardStyles} ${className}`} {...props}>
      {children}
    </div>
  );
}
