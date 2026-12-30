import stockApi, { type ApiResponse } from "./stockApi";
import type { DashboardSummary } from "../types/dashboard";

export async function getDashboard() {
  const response = await stockApi.get<ApiResponse<DashboardSummary>>("/dashboard");
  return response.data.data;
}
