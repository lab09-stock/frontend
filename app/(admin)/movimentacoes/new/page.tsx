"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LoadFeedback } from "@/src/components/LoadFeedback";
import { NewMovement } from "@/src/components/NewMovement";
import { useLoad } from "@/src/hooks/useLoad";
import { listActiveProducts } from "@/src/services/products";

export default function NewMovementPage() {
  const { data: products, error, reload } = useLoad(listActiveProducts);

  function renderContent() {
    if (!products) {
      return <LoadFeedback text="Carregando produtos..." error={error} onRetry={reload} />;
    }

    if (products.length === 0) {
      return (
        <p className="text-sm text-gray-600">
          Nenhum produto ativo.{" "}
          <Link href="/products/new" className="font-medium text-blue-700">
            Cadastre um produto
          </Link>{" "}
          para registrar movimentações.
        </p>
      );
    }

    return <NewMovement products={products} />;
  }

  return (
    <div className="flex flex-col gap-6">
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

      {renderContent()}
    </div>
  );
}
