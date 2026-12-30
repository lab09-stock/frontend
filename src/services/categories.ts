import api from "./api";
import stockApi, { type ApiResponse } from "./stockApi";
import { getToken } from "../lib/session";
import { categoryMock } from "../mocks/categories";
import type { Category, CategoryInput } from "../types/category";

export interface CategoryService {
  list(): Promise<Category[]>;
  create(data: CategoryInput): Promise<Category>;
  update(id: string, data: CategoryInput): Promise<Category>;
  remove(id: string): Promise<void>;
}

// true = dados falsos. Trocar para false quando o backend tiver /categories
const USE_MOCK = true;

// TODO: confirmar rotas e campos com o backend
const CATEGORIES_PATH = "/categories";

const authConfig = () => ({
  headers: { Authorization: `Bearer ${getToken()}` },
});

// Os erros são tratados por quem chama, com getApiError
const categoryApi: CategoryService = {
  async list() {
    const response = await api.get<Category[]>(CATEGORIES_PATH, authConfig());
    return response.data;
  },

  async create(data) {
    const response = await api.post<Category>(CATEGORIES_PATH, data, authConfig());
    return response.data;
  },

  async update(id, data) {
    const response = await api.put<Category>(`${CATEGORIES_PATH}/${id}`, data, authConfig());
    return response.data;
  },

  async remove(id) {
    await api.delete(`${CATEGORIES_PATH}/${id}`, authConfig());
  },
};

export const categoryService = USE_MOCK ? categoryMock : categoryApi;

// Lista real (API Node), usada no cadastro de produtos
export async function listCategories() {
  const response = await stockApi.get<ApiResponse<Category[]>>("/categories");
  return response.data.data;
}
