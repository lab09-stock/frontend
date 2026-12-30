import { Info } from "lucide-react";

export function BestPracticesCard() {
  return (
    <div className="rounded-2xl bg-gray-100 p-6">
      <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold">
        <Info size={18} className="text-blue-700" />
        Boas práticas
      </h2>
      <p className="text-xs leading-relaxed text-gray-600">
        Movimentações de saída são validadas automaticamente contra o saldo
        disponível para evitar estoque negativo.
      </p>
    </div>
  );
}
