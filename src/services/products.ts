import stockApi, { type ApiResponse } from "./stockApi";
import type { Product, ProductInput } from "../types/product";

export async function listProducts() {
  const response = await stockApi.get<ApiResponse<Product[]>>("/products", {
    params: { status: "all" },
  });
  return response.data.data;
}

export async function getProduct(id: string) {
  const response = await stockApi.get<ApiResponse<Product>>(`/products/${id}`);
  return response.data.data;
}

export async function createProduct({ description, ...data }: ProductInput) {
  await stockApi.post("/products", {
    ...data,
    ...(description && { description }),
  });
}

export async function updateProduct(id: string, data: ProductInput) {
  await stockApi.patch(`/products/${id}`, data);
}

export async function setProductActive(id: string, active: boolean) {
  await stockApi.patch(`/products/${id}/status`, { active });
}
