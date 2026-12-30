import stockApi, { type ApiResponse } from "./stockApi";
import { categoryMock } from "../mocks/categories";
import type { Category, CategoryInput } from "../types/category";

export interface CategoryService {
  list(): Promise<Category[]>;
  create(data: CategoryInput): Promise<Category>;
  update(id: string, data: CategoryInput): Promise<Category>;
  remove(id: string): Promise<void>;
}

// true = dados falsos. Trocar para false quando o backend tiver /categories
const USE_MOCK = false;

// TODO: confirmar rotas e campos com o backend
const CATEGORIES_PATH = "/categories";

// Os erros são tratados por quem chama, com getApiError
const categoryApi: CategoryService = {
  async list() {
    const response = await stockApi.get<ApiResponse<Category[]>>(CATEGORIES_PATH);
    return response.data.data;
  },

  async create(data) {
    const response = await stockApi.post<ApiResponse<Category>>(CATEGORIES_PATH, data);
    return response.data.data;
  },

  async update(id, data) {
    const response = await stockApi.patch<Category>(`${CATEGORIES_PATH}/${id}`, data);
    return response.data;
  },

  async remove(id) {
    await stockApi.put(`${CATEGORIES_PATH}/${id}`);
  },
};

export const categoryService = USE_MOCK ? categoryMock : categoryApi;

// Lista real (API Node), usada no cadastro de produtos
export async function listCategories() {
  const response = await stockApi.get<ApiResponse<Category[]>>("/categories");
  return response.data.data;
}
