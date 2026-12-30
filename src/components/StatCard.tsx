import type { ReactNode } from "react";
import { WideCard } from "./ui/WideCard";

type StatCardProps = {
  title: string;
  value: string;
  icon: ReactNode;
  tone?: "info" | "warning" | "danger";
  badge?: ReactNode;
};

const iconStyles = {
  info: "bg-blue-100 text-blue-700",
  warning: "bg-orange-100 text-orange-800",
  danger: "bg-red-100 text-red-700",
};

export function StatCard({
  title,
  value,
  icon,
  tone = "info",
  badge,
}: StatCardProps) {
  return (
    <WideCard className="flex flex-col justify-between gap-4 px-4!">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs text-gray-600">{title}</p>
        <div
          className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${iconStyles[tone]}`}
        >
          {icon}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-1.5 gap-y-2">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        {badge}
      </div>
    </WideCard>
  );
}
