"use client";

import type { FormEvent } from "react";
import { CircleCheck, Search } from "lucide-react";
import { MovementTypeSelector } from "./MovementTypeSelector";
import { QuickReasonPicker } from "./QuickReasonPicker";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Select } from "./ui/Select";
import { Textarea } from "./ui/Textarea";
import { WideCard } from "./ui/WideCard";
import type { MovementType } from "../types/movement";
import type { Product } from "../types/product";

export type MovementDraft = {
  productId: string;
  type: MovementType;
  quantity: string;
  reason: string;
  note: string;
};

type MovementFormProps = {
  products: Product[];
  draft: MovementDraft;
  error: string;
  saving: boolean;
  onChange: (changes: Partial<MovementDraft>) => void;
  onSubmit: () => void;
  onCancel: () => void;
};

export function MovementForm({
  products,
  draft,
  error,
  saving,
  onChange,
  onSubmit,
  onCancel,
}: MovementFormProps) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <WideCard>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        <Select
          label="Produto"
          icon={<Search size={16} />}
          className="py-3"
          value={draft.productId}
          onChange={(e) => onChange({ productId: e.target.value })}
          options={products.map((product) => ({
            label: `${product.name} (${product.sku})`,
            value: product.id,
          }))}
        />

        <MovementTypeSelector
          value={draft.type}
          onChange={(type) => onChange({ type })}
        />

        <div className="grid items-start gap-4 sm:grid-cols-2">
          <Input
            label="Quantidade"
            type="number"
            min={1}
            suffix="unidades"
            className="py-3 font-semibold"
            value={draft.quantity}
            error={error}
            onChange={(e) => onChange({ quantity: e.target.value })}
          />
          <QuickReasonPicker
            value={draft.reason}
            onChange={(reason) => onChange({ reason })}
          />
        </div>

        <Textarea
          label={
            <>
              Observação <span className="font-normal text-gray-600">(opcional)</span>
            </>
          }
          rows={3}
          placeholder="Ex: Nota fiscal #4590, lote recebido no galpão B..."
          value={draft.note}
          onChange={(e) => onChange({ note: e.target.value })}
        />

        <div className="flex justify-end gap-4 pt-2">
          <Button
            variant="secondary"
            className="px-6 py-3"
            disabled={saving}
            onClick={onCancel}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            className="px-6 py-3"
            disabled={saving}
            icon={<CircleCheck size={18} />}
          >
            {saving ? "Registrando..." : "Confirmar movimentação"}
          </Button>
        </div>
      </form>
    </WideCard>
  );
}
