import { Archive } from "lucide-react";
import { WideCard } from "./ui/WideCard";
import { formatNumber } from "../lib/format";
import type { Product } from "../types/product";

type CurrentStockPanelProps = {
  product: Product;
  nextStock: number;
};

export function CurrentStockPanel({
  product,
  nextStock,
}: CurrentStockPanelProps) {
  // A barra compara o saldo com o maior valor entre estoque atual, saldo e mínimo
  const scale = Math.max(product.stock, nextStock, product.minStock, 1);
  const percent = (Math.max(nextStock, 0) / scale) * 100;

  return (
    <WideCard className="relative flex flex-col gap-4 overflow-hidden">
      <div className="absolute -right-4 -top-4 flex size-20 items-center justify-center rounded-full bg-blue-50 text-blue-700">
        <Archive size={20} />
      </div>

      <div className="pr-10">
        <p className="mb-3 text-xs font-semibold uppercase text-gray-600">
          Exibição do estoque atual
        </p>
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <p className="text-xs text-gray-600">
          {product.sku} • {product.category.name}
        </p>
      </div>

      <div className="rounded-xl bg-blue-50 p-4 text-blue-700">
        <p className="text-sm">Estoque atual:</p>
        <p className="text-2xl font-bold">
          {formatNumber(product.stock)} unidades
        </p>
      </div>

      <div>
        <div className="mb-1.5 flex justify-between gap-2 text-xs">
          <span className="text-gray-600">Saldo após movimentação</span>
          <strong className={nextStock < 0 ? "text-red-600" : ""}>
            {formatNumber(nextStock)} unidades
          </strong>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-blue-700 transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </WideCard>
  );
}
