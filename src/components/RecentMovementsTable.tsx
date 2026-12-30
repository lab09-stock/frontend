import Link from "next/link";
import { MovementsTable } from "./MovementsTable";
import { ArrowRightIcon } from "./ui/ArrowRightIcon";
import { WideCard } from "./ui/WideCard";
import type { Movement } from "../types/movement";

export function RecentMovementsTable({ movements }: { movements: Movement[] }) {
  return (
    <WideCard className="flex min-w-0 flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Últimas movimentações</h2>
          <p className="text-sm text-gray-600">Registros recentes no estoque</p>
        </div>

        <Link
          href="/movimentacoes"
          className="flex shrink-0 items-center gap-1 pt-2 text-xs font-medium text-blue-700 hover:text-blue-800"
        >
          Ver todas
          <ArrowRightIcon />
        </Link>
      </div>

      <MovementsTable movements={movements} />
    </WideCard>
  );
}
