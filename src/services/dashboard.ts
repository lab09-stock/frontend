import { listMovements } from "./movements";
import { listActiveProducts } from "./products";
import { isMissingRoute } from "./stockApi";
import type { DailyFlow, DashboardSummary } from "../types/dashboard";
import type { Movement } from "../types/movement";

const RECENT_MOVEMENTS = 5;
const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

/** Entradas e saídas por dia, dos últimos sete dias até hoje. */
function buildWeeklyFlow(movements: Movement[], now: Date): DailyFlow[] {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + index);
    const flow = { day: WEEKDAYS[date.getDay()], in: 0, out: 0 };

    for (const movement of movements) {
      if (new Date(movement.date).toDateString() === date.toDateString()) {
        flow[movement.type] += movement.quantity;
      }
    }
    return flow;
  });
}

async function loadMovements(now: Date): Promise<DashboardSummary["movements"]> {
  try {
    const movements = await listMovements();
    return {
      weeklyFlow: buildWeeklyFlow(movements, now),
      recent: movements.slice(0, RECENT_MOVEMENTS),
    };
  } catch (error) {
    if (isMissingRoute(error)) return null;
    throw error;
  }
}

/** A API não tem um resumo pronto: os números saem da lista de produtos ativos. */
export async function getDashboard(): Promise<DashboardSummary> {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const [products, movements] = await Promise.all([
    listActiveProducts(),
    loadMovements(now),
  ]);

  return {
    totalProducts: products.length,
    newProductsThisMonth: products.filter((p) => new Date(p.createdAt) >= monthStart).length,
    totalUnits: products.reduce((total, p) => total + p.stock, 0),
    lowStock: products.filter((p) => p.stockLevel === "LOW").length,
    outOfStock: products.filter((p) => p.stockLevel === "OUT_OF_STOCK").length,
    movements,
    updatedAt: now.toISOString(),
  };
}
