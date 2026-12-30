import { Archive, CircleAlert, TriangleAlert, Warehouse } from "lucide-react";
import { StatCard } from "./StatCard";
import { Badge } from "./ui/Badge";
import { formatNumber } from "../lib/format";
import type { DashboardSummary } from "../types/dashboard";

export function DashboardStats({ summary }: { summary: DashboardSummary }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total de produtos cadastrados"
        value={formatNumber(summary.totalProducts)}
        icon={<Archive size={18} />}
        badge={
          <Badge tone="info" text={`+${summary.newProductsThisMonth} este mês`} />
        }
      />
      <StatCard
        title="Total de unidades em estoque"
        value={formatNumber(summary.totalUnits)}
        icon={<Warehouse size={18} />}
        badge={
          <Badge
            tone="info"
            className="px-2! text-[10px]!"
            text={`${summary.capacityPercent}% capacidade`}
          />
        }
      />
      <StatCard
        title="Produtos com estoque baixo"
        value={formatNumber(summary.lowStock)}
        tone="warning"
        icon={<TriangleAlert size={18} />}
        badge={<Badge tone="warning" dot text="Atenção" />}
      />
      <StatCard
        title="Produtos sem estoque"
        value={formatNumber(summary.outOfStock)}
        tone="danger"
        icon={<CircleAlert size={18} />}
        badge={<Badge tone="danger" dot text="Crítico" />}
      />
    </div>
  );
}
