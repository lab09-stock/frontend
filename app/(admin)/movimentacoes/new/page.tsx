import Link from "next/link";
import { ChevronRight, Clock } from "lucide-react";
import { NewMovement } from "@/src/components/NewMovement";
import type { StockProduct } from "@/src/types/movement";

const products: StockProduct[] = [
  { id: "1", name: "Teclado Mecânico Keychron K2", sku: "SKU-1042", category: "Periféricos", stock: 48, capacity: 100 },
  { id: "2", name: "Mouse Óptico Pro", sku: "SKU-1043", category: "Periféricos", stock: 32, capacity: 80 },
  { id: "3", name: 'Monitor 27" IPS 4K', sku: "SKU-2010", category: "Eletrônicos", stock: 14, capacity: 40 },
  { id: "4", name: "Cabo USB-C 2m", sku: "SKU-3001", category: "Acessórios", stock: 210, capacity: 300 },
];

export default function NewMovementPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <nav className="flex items-center gap-1.5 text-xs text-gray-600">
            <Link href="/movimentacoes" className="hover:text-blue-700">
              Movimentações
            </Link>
            <ChevronRight size={14} />
            <span className="font-semibold text-gray-900">Nova movimentação</span>
          </nav>
          <h1 className="mt-1 text-3xl font-bold">Registrar movimentação</h1>
        </div>

        <p className="flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
          <Clock size={14} />
          Hoje, 14:32
        </p>
      </div>

      <NewMovement products={products} />
    </div>
  );
}
