const reasons = [
  "Compra de fornecedor",
  "Venda / Pedido",
  "Ajuste de inventário",
];

type QuickReasonPickerProps = {
  value: string;
  onChange: (reason: string) => void;
};

export function QuickReasonPicker({ value, onChange }: QuickReasonPickerProps) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium text-gray-900">
        Motivo rápido
      </legend>

      <div className="flex flex-wrap gap-2">
        {reasons.map((reason) => {
          const selected = reason === value;

          return (
            <button
              key={reason}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(selected ? "" : reason)}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                selected
                  ? "bg-blue-100 text-blue-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {reason}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
