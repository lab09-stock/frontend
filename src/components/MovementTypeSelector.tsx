import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import type { MovementType } from "../types/movement";

type MovementTypeSelectorProps = {
  value: MovementType;
  onChange: (type: MovementType) => void;
};

const options = [
  {
    value: "in",
    label: "Entrada",
    description: "Adicionar itens ao estoque",
    icon: ArrowDownLeft,
  },
  {
    value: "out",
    label: "Saída",
    description: "Baixar itens do estoque",
    icon: ArrowUpRight,
  },
] as const;

export function MovementTypeSelector({
  value,
  onChange,
}: MovementTypeSelectorProps) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium text-gray-900">
        Tipo de movimentação
      </legend>

      <div className="grid gap-4 sm:grid-cols-2">
        {options.map(({ value: type, label, description, icon: Icon }) => {
          const selected = type === value;

          return (
            <button
              key={type}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(type)}
              className={`flex items-center gap-4 rounded-xl p-4 text-left transition-colors ${
                selected
                  ? "bg-blue-700 text-white"
                  : "bg-gray-100 text-gray-900 hover:bg-gray-200"
              }`}
            >
              <span
                className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${
                  selected ? "bg-white/20" : "bg-gray-200"
                }`}
              >
                <Icon size={20} />
              </span>
              <span>
                <span className="block text-sm font-semibold">{label}</span>
                <span className={`block text-xs ${selected ? "" : "text-gray-600"}`}>
                  {description}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
