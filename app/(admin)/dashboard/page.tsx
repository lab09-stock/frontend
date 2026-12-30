"use client";

import { DashboardStats } from "@/src/components/DashboardStats";
import { LoadFeedback } from "@/src/components/LoadFeedback";
import { RecentMovementsTable } from "@/src/components/RecentMovementsTable";
import { WeeklyFlowChart } from "@/src/components/WeeklyFlowChart";
import { useLoad } from "@/src/hooks/useLoad";
import { getDashboard } from "@/src/services/dashboard";

export default function DashboardPage() {
  const { data: summary, error, reload } = useLoad(getDashboard);

  if (!summary) {
    return <LoadFeedback text="Carregando painel..." error={error} onRetry={reload} />;
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="sr-only">Dashboard</h1>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <DashboardStats summary={summary} />

      <div className="grid gap-6 lg:grid-cols-[10fr_7fr]">
        <WeeklyFlowChart data={summary.weeklyFlow} updatedAt={summary.updatedAt} />
        <RecentMovementsTable movements={summary.recentMovements} />
      </div>
    </div>
  );
}
