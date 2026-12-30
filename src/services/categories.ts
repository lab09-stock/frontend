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

  // A API ainda não tem esta rota
  async create(data) {
    const response = await stockApi.post<ApiResponse<Category>>("/categories", data);
    return response.data.data;
  },

  async update(id, data) {
    await stockApi.patch(`/categories/${id}`, data);
    return { id, ...data };
  },

  async remove(id) {
    // A API exclui com PUT, sem corpo
    await stockApi.put(`/categories/${id}`);
  },
};

// Usada no cadastro de produtos
export const listCategories = categoryService.list;
