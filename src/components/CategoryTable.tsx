import { Pencil, Shapes, Trash2 } from "lucide-react";
import type { Category } from "../types/category";

type CategoryTableProps = {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
};

export function CategoryTable({ categories, onEdit, onDelete }: CategoryTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-sm">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 text-xs font-semibold uppercase tracking-wide text-gray-600">
            <th className="px-5 py-3.5 text-left">Nome da categoria</th>
            <th className="w-32 px-5 py-3.5 text-center">Ações</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((category) => (
            <tr
              key={category.id}
              className="border-b border-gray-100 transition-colors hover:bg-gray-50"
            >
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
                    <Shapes size={21} />
                  </div>
                  <span className="text-sm font-medium break-words text-gray-900">
                    {category.name}
                  </span>
                </div>
              </td>

              <td className="px-5 py-4">
                <div className="flex items-center justify-center gap-3 text-gray-600">
                  <button
                    type="button"
                    onClick={() => onEdit(category)}
                    aria-label={`Editar ${category.name}`}
                    className="transition-colors hover:text-blue-600"
                  >
                    <Pencil size={19} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(category)}
                    aria-label={`Excluir ${category.name}`}
                    className="transition-colors hover:text-red-600"
                  >
                    <Trash2 size={19} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
