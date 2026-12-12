import type { ReactNode } from "react";

export type ProductStatus = "normal" | "estoq.baixo" | "zerado";

export type Product = {
  id: number;
  icon: ReactNode;
  name: string;
  sku: string;
  category: string;
  categoryValue: string;
  quantity: number;
  minimumStock: number;
  status: ProductStatus;
};
