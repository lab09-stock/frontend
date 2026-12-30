import Link from "next/link";
import { ArrowRightIcon } from "./ui/ArrowRightIcon";
import { Badge } from "./ui/Badge";
import { WideCard } from "./ui/WideCard";
import { formatDateTime } from "../lib/format";
import type { Movement } from "../types/movement";

const typeConfig = {
  in: { label: "Entrada", tone: "info", sign: "+" },
  out: { label: "Saída", tone: "warning", sign: "-" },
} as const;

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

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm whitespace-nowrap">
          <thead>
            <tr className="bg-gray-100 text-xs font-semibold uppercase text-gray-600">
              <th className="rounded-l-lg px-2 py-3 text-left">Produto</th>
              <th className="px-2 py-3 text-left">Tipo</th>
              <th className="px-2 py-3 text-right">Qtd</th>
              <th className="rounded-r-lg px-2 py-3 text-left">Data</th>
            </tr>
          </thead>

          <tbody>
            {movements.map((movement) => {
              const { label, tone, sign } = typeConfig[movement.type];

              return (
                <tr key={movement.id}>
                  <td className="max-w-28 truncate px-2 py-3 text-xs font-medium">
                    {movement.productName}
                  </td>
                  <td className="px-2 py-3">
                    <Badge tone={tone} dot text={label} />
                  </td>
                  <td className="px-2 py-3 text-right font-semibold">
                    {sign}
                    {movement.quantity}
                  </td>
                  <td className="px-2 py-3 text-xs text-gray-600">
                    {formatDateTime(movement.date)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </WideCard>
  );
}
