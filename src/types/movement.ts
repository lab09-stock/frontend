export type MovementType = "in" | "out";

export type Movement = {
  id: string;
  productName: string;
  type: MovementType;
  quantity: number;
  date: string;
};

export type MovementInput = {
  productId: string;
  type: MovementType;
  quantity: number;
  reason?: string;
  note?: string;
};

export type StockProduct = {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  capacity: number;
};
