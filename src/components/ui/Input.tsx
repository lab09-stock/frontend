import { useId, type ReactNode } from "react";
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  message?: string;
  icon?: ReactNode;
  suffix?: string;
};

const baseStyles =
  "w-full rounded-lg px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const normalStyles =
  "bg-gray-100 border border-transparent focus:border-blue-600";
const errorStyles = "bg-red-50 border border-red-600";

export function Input({
  label,
  error,
  message,
  icon,
  suffix,
  className = "",
  id,
  required,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-gray-900">
          {label}
          {required && <span className="text-red-600"> *</span>}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}

        <input
          id={inputId}
          required={required}
          aria-invalid={error ? true : undefined}
          className={`${baseStyles} ${icon ? "pl-9" : ""} ${suffix ? "pr-20" : ""} ${error ? errorStyles : normalStyles} ${className}`}
          {...props}
        />

        {suffix && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-600">
            {suffix}
          </span>
        )}
      </div>

      {error && <span className="text-sm text-red-600">{error}</span>}
      {!error && message && (
        <span className="text-xs text-gray-500">{message}</span>
      )}
    </div>
  );
}
