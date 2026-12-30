import { Badge } from "./ui/Badge";
import { formatDateTime, formatNumber } from "../lib/format";
import type { Movement } from "../types/movement";

const typeConfig = {
  in: { label: "Entrada", tone: "info", sign: "+" },
  out: { label: "Saída", tone: "warning", sign: "-" },
} as const;

type MovementsTableProps = {
  movements: Movement[];
  detailed?: boolean; // mostra SKU, motivo e observação
};

export function MovementsTable({ movements, detailed = false }: MovementsTableProps) {
  if (movements.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-gray-500">
        Nenhuma movimentação registrada.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm whitespace-nowrap">
        <thead>
          <tr className="bg-gray-100 text-xs font-semibold uppercase text-gray-600">
            <th className="rounded-l-lg px-2 py-3 text-left">Produto</th>
            <th className="px-2 py-3 text-left">Tipo</th>
            <th className="px-2 py-3 text-right">Qtd</th>
            {detailed && <th className="px-6 py-3 text-left">Motivo</th>}
            <th className="rounded-r-lg px-2 py-3 text-left">Data</th>
          </tr>
        </thead>

        <tbody>
          {movements.map((movement) => {
            const { label, tone, sign } = typeConfig[movement.type];

            return (
              <tr key={movement.id}>
                <td
                  className={`truncate px-2 py-3 text-xs font-medium ${detailed ? "max-w-72" : "max-w-28"}`}
                >
                  {movement.productName}
                  {detailed && (
                    <span className="block font-normal text-gray-600">
                      {movement.productSku}
                    </span>
                  )}
                </td>
                <td className="px-2 py-3">
                  <Badge tone={tone} dot text={label} />
                </td>
                <td className="px-2 py-3 text-right font-semibold">
                  {sign}
                  {formatNumber(movement.quantity)}
                </td>
                {detailed && (
                  <td className="max-w-80 px-6 py-3 text-xs whitespace-normal break-words">
                    {movement.reason ?? "—"}
                    {movement.note && (
                      <span className="block text-gray-600">{movement.note}</span>
                    )}
                  </td>
                )}
                <td className="px-2 py-3 text-xs text-gray-600">
                  {formatDateTime(movement.date)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
