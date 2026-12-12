import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  options: {
    label: string;
    value: string;
  }[];
};

export function Select({ options, className = "", ...props }: SelectProps) {
  return (
    <div className="relative w-full">
      <select
        className={`w-full appearance-none rounded-lg border border-gray-200 bg-gray-100 px-3 py-2 pr-9 text-sm text-gray-700 outline-none transition-colors focus:border-blue-600 ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
      />
    </div>
  );
}
