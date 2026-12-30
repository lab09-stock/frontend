import axios from "axios";
import { getApiError } from "../lib/apiErrorHandler";
import { withAuth } from "./authClient";

// API Node (produtos, categorias e movimentações)
const stockApi = withAuth(
  axios.create({
    baseURL: process.env.NEXT_PUBLIC_STOCK_API_URL || "http://localhost:3001/api",
    timeout: 15000,
  }),
);

// Toda resposta de sucesso vem neste formato
export type ApiResponse<T> = { success: true; message?: string; data: T };

type StockErrorBody = {
  error?: { message?: string; details?: Array<{ message: string }> };
};

/** A API ainda não tem a rota chamada (diferente de um registro não encontrado). */
export function isMissingRoute(error: unknown): boolean {
  return (
    axios.isAxiosError<StockErrorBody>(error) &&
    error.response?.status === 404 &&
    Boolean(error.response.data?.error?.message?.startsWith("Rota não encontrada"))
  );
}

/** Mensagem para mostrar ao usuário: a da API, quando houver. */
export function getStockErrorMessage(error: unknown): string {
  if (isMissingRoute(error)) return "Esta função ainda não está disponível no servidor.";

  if (axios.isAxiosError<StockErrorBody>(error)) {
    const body = error.response?.data?.error;
    const message = body?.details?.[0]?.message ?? body?.message;
    if (message) return message;
  }
  return getApiError(error).message;
}

export default stockApi;
