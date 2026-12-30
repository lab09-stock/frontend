import stockApi, { type ApiResponse } from "./stockApi";
import type { Category, CategoryInput } from "../types/category";

export interface CategoryService {
  list(): Promise<Category[]>;
  create(data: CategoryInput): Promise<Category>;
  update(id: string, data: CategoryInput): Promise<Category>;
  remove(id: string): Promise<void>;
}

// Os erros são tratados por quem chama, com getStockErrorMessage
export const categoryService: CategoryService = {
  async list() {
    const response = await stockApi.get<ApiResponse<Category[]>>("/categories");
    return response.data.data;
  },

  async create(data) {
    const response = await stockApi.post<ApiResponse<Category>>("/categories", data);
    return response.data.data;
  },

  async update(id, data) {
    const response = await stockApi.patch<ApiResponse<Category>>(`/categories/${id}`, data);
    return response.data.data;
  },

  async remove(id) {
    await stockApi.delete(`/categories/${id}`);
  },
};

// Usada no cadastro de produtos
export const listCategories = categoryService.list;
