import { DashboardStats } from "@/src/components/DashboardStats";
import { RecentMovementsTable } from "@/src/components/RecentMovementsTable";
import { WeeklyFlowChart } from "@/src/components/WeeklyFlowChart";
import type { DashboardSummary } from "@/src/types/dashboard";

const summary: DashboardSummary = {
  totalProducts: 148,
  newProductsThisMonth: 6,
  totalUnits: 3420,
  capacityPercent: 94,
  lowStock: 12,
  outOfStock: 4,
  weeklyFlow: [
    { day: "Seg", in: 85, out: 65 },
    { day: "Ter", in: 105, out: 75 },
    { day: "Qua", in: 70, out: 90 },
    { day: "Qui", in: 110, out: 82 },
    { day: "Sex", in: 95, out: 100 },
    { day: "Sáb", in: 50, out: 40 },
    { day: "Dom", in: 35, out: 30 },
  ],
  recentMovements: [
    { id: "1", productName: "Teclado Mecânico K2", type: "in", quantity: 45, date: "2026-05-14T14:10:00" },
    { id: "2", productName: "Mouse Óptico Pro", type: "out", quantity: 18, date: "2026-05-14T11:25:00" },
    { id: "3", productName: 'Monitor 27" IPS 4K', type: "out", quantity: 6, date: "2026-05-13T16:40:00" },
    { id: "4", productName: "Cabo USB-C 2m", type: "in", quantity: 120, date: "2026-05-13T09:15:00" },
    { id: "5", productName: "Hub HDMI 6-em-1", type: "out", quantity: 12, date: "2026-05-12T17:05:00" },
  ],
  updatedAt: "2026-05-14T14:30:00",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="sr-only">Dashboard</h1>

      <DashboardStats summary={summary} />

      <div className="grid gap-6 lg:grid-cols-[10fr_7fr]">
        <WeeklyFlowChart data={summary.weeklyFlow} updatedAt={summary.updatedAt} />
        <RecentMovementsTable movements={summary.recentMovements} />
      </div>
    </div>
  );
}
