"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BestPracticesCard } from "./BestPracticesCard";
import { CurrentStockPanel } from "./CurrentStockPanel";
import { MovementForm, type MovementDraft } from "./MovementForm";
import { createMovement } from "../services/movements";
import type { StockProduct } from "../types/movement";

type NewMovementProps = {
  products: StockProduct[];
};

function getQuantityError(quantity: number, draft: MovementDraft, stock: number) {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    return "Informe um número inteiro maior que 0";
  }
  if (draft.type === "out" && quantity > stock) {
    return "Quantidade maior que o estoque disponível";
  }
  return "";
}

export function NewMovement({ products }: NewMovementProps) {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [draft, setDraft] = useState<MovementDraft>({
    productId: products[0].id,
    type: "in",
    quantity: "",
    reason: "",
    note: "",
  });

  const product =
    products.find((item) => item.id === draft.productId) ?? products[0];
  const quantity = Number(draft.quantity);
  const error = getQuantityError(quantity, draft, product.stock);
  const delta = draft.type === "in" ? quantity : -quantity;

  function handleSubmit() {
    setSubmitted(true);
    if (error) return;

    createMovement({
      productId: product.id,
      type: draft.type,
      quantity,
      reason: draft.reason || undefined,
      note: draft.note.trim() || undefined,
    });
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
      <MovementForm
        products={products}
        draft={draft}
        error={submitted || draft.quantity ? error : ""}
        onChange={(changes) => setDraft((prev) => ({ ...prev, ...changes }))}
        onSubmit={handleSubmit}
        onCancel={() => router.push("/dashboard")}
      />

      <div className="flex flex-col gap-6">
        <CurrentStockPanel product={product} nextStock={product.stock + delta} />
        <BestPracticesCard />
      </div>
    </div>
  );
}
