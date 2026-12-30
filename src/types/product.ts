export type StockLevel = "NORMAL" | "LOW" | "OUT_OF_STOCK";

export type Product = {
  id: string;
  name: string;
  sku: string;
  description: string | null;
  price: number;
  stock: number;
  minStock: number;
  stockLevel: StockLevel;
  active: boolean;
  category: { id: string; name: string };
  createdAt: string;
};

// Dados que o formulário envia (cadastro e edição). O estoque não é editável.
export type ProductInput = {
  name: string;
  sku: string;
  description: string;
  price: number;
  minStock: number;
  categoryId: string;
};
