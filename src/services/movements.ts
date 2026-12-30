import stockApi, { type ApiResponse } from "./stockApi";
import type { Movement, MovementInput } from "../types/movement";

// A API ainda não tem estas rotas: as telas avisam com getStockErrorMessage
export async function listMovements() {
  const response = await stockApi.get<ApiResponse<Movement[]>>("/movements");
  return response.data.data;
}

export async function createMovement(data: MovementInput) {
  await stockApi.post("/movements", data);
}
