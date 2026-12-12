import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  iconRight?: ReactNode;
  badge?: ReactNode;
  number?: string | number;
};

const cardStyles = "rounded-2xl bg-white p-4 shadow-sm border border-gray-100";

export function Card({
  className = "",
  children,
  iconRight,
  badge,
  number,
  ...props
}: CardProps) {
  return (
    <div className={`${cardStyles} ${className}`} {...props}>
      <div className="flex items-center justify-between">
        <div>
          {badge}
          {children}

          {number !== undefined && (
            <p className="mt-1 text-3xl font-bold text-gray-900">{number}</p>
          )}
        </div>

        <div className="flex items-center">{iconRight}</div>
      </div>
    </div>
  );
}
