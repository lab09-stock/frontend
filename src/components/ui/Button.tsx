import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "gradient";
  icon?: ReactNode;
};

const buttonStyles = {
  primary: "rounded-lg px-5 py-2.5 bg-blue-700 text-white hover:bg-blue-800",
  secondary:
    "rounded-lg px-5 py-2.5 bg-gray-100 text-gray-900 hover:bg-gray-200",
  gradient:
    "rounded-xl px-6 py-3 bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 hover:from-blue-700 hover:to-indigo-700",
};

export function Button({
  variant = "primary",
  icon,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${buttonStyles[variant]} ${className}`}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
