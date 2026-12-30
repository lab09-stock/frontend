export type MovementType = "in" | "out";

export type Movement = {
  id: string;
  productName: string;
  productSku: string;
  type: MovementType;
  quantity: number;
  reason: string | null;
  note: string | null;
  date: string;
};

export type MovementInput = {
  productId: string;
  type: MovementType;
  quantity: number;
  reason?: string;
  note?: string;
};
