import type { CategoryService } from "../services/categories";
import type { Category } from "../types/category";

// Dados em memória: voltam ao estado inicial ao recarregar a página
let categories: Category[] = [
  { id: "1", name: "Eletrônicos" },
  { id: "2", name: "Escritório" },
  { id: "3", name: "Limpeza" },
];

// Simula o tempo de resposta da API
const wait = () => new Promise((resolve) => setTimeout(resolve, 600));

export const categoryMock: CategoryService = {
  async list() {
    await wait();
    return [...categories];
  },

  async create(data) {
    await wait();
    const category = { id: crypto.randomUUID(), ...data };
    categories = [...categories, category];
    return category;
  },

  async update(id, data) {
    await wait();
    const category = { id, ...data };
    categories = categories.map((item) => (item.id === id ? category : item));
    return category;
  },

  async remove(id) {
    await wait();
    categories = categories.filter((item) => item.id !== id);
  },
};
