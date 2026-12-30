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
  lowStock: number;
  outOfStock: number;
  // null enquanto a API não tiver movimentações
  movements: { weeklyFlow: DailyFlow[]; recent: Movement[] } | null;
  updatedAt: string;
};
