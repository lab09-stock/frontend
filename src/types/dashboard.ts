import type { Movement } from "./movement";

export type DailyFlow = {
  day: string;
  in: number;
  out: number;
};

export type DashboardSummary = {
  totalProducts: number;
  newProductsThisMonth: number;
  totalUnits: number;
  capacityPercent: number;
  lowStock: number;
  outOfStock: number;
  weeklyFlow: DailyFlow[];
  recentMovements: Movement[];
  updatedAt: string;
};
