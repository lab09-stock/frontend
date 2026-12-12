import { useId } from "react";
import type { InputHTMLAttributes } from "react"; 

// describe the props that the input component can receive:
type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    label?: string; 
    error?: string;
};

const baseStyles =  "w-full rounded-lg px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50";
const normalStyles = "bg-gray-100 border border-transparent focus:border-blue-600";
const errorStyles = "bg-red-50 border border-red-600"; 

export function Input({
    label, // optional label for the input
    error, // optional error message for the input
    className = "", // extra className prop to allow for additional styling
    id, // optional id for the input
    required, // optional required prop for the input
    ...props // rest: type, placeholder, value, onChange etc.
}: InputProps) {
    const generatedId = useId(); 
    const inputId = id ?? generatedId; 

    return (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label htmlFor={inputId} className="text-sm font-medium text-gray-900">
                    {label}
                    {required && <span className="text-red-600">*</span>}
                </label>
            )}

            <input
                id={inputId}
                required={required}
                //warn user message error 
                aria-invalid={error ? true : undefined}
                className={`${baseStyles} ${error ? errorStyles : normalStyles} ${className}`}
                {...props} //passes down all other props to the input element
            />

            {error && <span className="text-sm text-red-600">{error}</span>}
        </div>
    );
}