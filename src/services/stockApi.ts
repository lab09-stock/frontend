import axios from "axios";
import { getApiError } from "../lib/apiErrorHandler";
import { clearSession, getToken } from "../lib/session";

// API Node (produtos, categorias e movimentações)
const stockApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_STOCK_API_URL || "http://localhost:3001/api",
  timeout: 15000,
});

// Toda resposta de sucesso vem neste formato
export type ApiResponse<T> = { success: true; message?: string; data: T };

stockApi.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

stockApi.interceptors.response.use(undefined, (error) => {
  // Token ausente ou vencido: volta para o login
  if (axios.isAxiosError(error) && error.response?.status === 401) {
    clearSession();
    window.location.assign("/login?expired=1");
  }
  return Promise.reject(error);
});

type StockErrorBody = {
  error?: { message?: string; details?: Array<{ message: string }> };
};

/** Mensagem para mostrar ao usuário: a da API, quando houver. */
export function getStockErrorMessage(error: unknown): string {
  if (axios.isAxiosError<StockErrorBody>(error)) {
    const body = error.response?.data?.error;
    const message = body?.details?.[0]?.message ?? body?.message;
    if (message) return message;
  }
  return getApiError(error).message;
}

export default stockApi;
