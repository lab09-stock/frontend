import type { ReactNode } from "react";
import { Eye, Pencil, Ban, RotateCcw } from "lucide-react";

type ProductTableRowProps = {
  icon: ReactNode;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  minimumStock: number;
  status: "normal" | "low" | "zero" | "inactive";
  onView?: () => void;
  onEdit?: () => void;
  onDeactivate?: () => void;
};

const statusStyles = {
  normal: {
    label: "Normal",
    className: "bg-blue-100 text-blue-700",
    dot: "bg-blue-600",
  },
  low: {
    label: "Estoq. baixo",
    className: "bg-orange-100 text-orange-800",
    dot: "bg-orange-700",
  },
  zero: {
    label: "Zerado",
    className: "bg-red-100 text-red-700",
    dot: "bg-red-600",
  },
  inactive: {
    label: "Desativado",
    className: "bg-gray-200 text-gray-700",
    dot: "bg-gray-500",
  },
};

export function ProductTableRow({
  icon,
  name,
  sku,
  category,
  quantity,
  minimumStock,
  status,
  onView,
  onEdit,
  onDeactivate,
}: ProductTableRowProps) {
  const currentStatus = statusStyles[status];

  return (
    <tr className="border-b border-gray-100 transition-colors hover:bg-gray-50">
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
            {icon}
          </div>

          <span className="text-sm font-medium text-gray-900">{name}</span>
        </div>
      </td>

      <td className="px-3 py-4 text-sm text-gray-600">{sku}</td>

      <td className="px-3 py-4 text-sm text-gray-600">{category}</td>

      <td
        className={`px-3 py-4 text-center text-sm font-semibold ${
          status === "low"
            ? "text-orange-700"
            : status === "zero"
              ? "text-red-600"
              : "text-gray-900"
        }`}
      >
        {quantity}
      </td>

      <td className="px-3 py-4 text-center text-sm text-gray-600">
        {minimumStock}
      </td>

      <td className="px-3 py-4">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${currentStatus.className}`}
        >
          <span className={`h-2 w-2 rounded-full ${currentStatus.dot}`} />
          {currentStatus.label}
        </span>
      </td>

      <td className="px-5 py-4">
        <div className="flex items-center justify-center gap-3 text-gray-600">
          <button
            type="button"
            onClick={onView}
            aria-label="Visualizar produto"
            className="transition-colors hover:text-blue-600"
          >
            <Eye size={19} />
          </button>

          <button
            type="button"
            onClick={onEdit}
            disabled={!onEdit}
            aria-label="Editar produto"
            className="transition-colors hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Pencil size={19} />
          </button>

          <button
            type="button"
            onClick={onDeactivate}
            aria-label={
              status === "inactive" ? "Reativar produto" : "Desativar produto"
            }
            className="transition-colors hover:text-red-600"
          >
            {status === "inactive" ? <RotateCcw size={19} /> : <Ban size={19} />}
          </button>
        </div>
      </td>
    </tr>
  );
}
