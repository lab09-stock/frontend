//describe the props that the button component can receive 
import type { ButtonHTMLAttributes, ReactNode } from "react"; 

// describe the props that the button component can receive:
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    // choose the variant of the button
    variant?: "primary" | "secondary" | "gradient";
    //icon -> node react element 
    icon?: ReactNode;
};

//saves buttons visual styles in a constant object
const buttonStyles = {
    //dark blue background used in "Cadastar Produto" button
    primary: "rounded-lg px-4 py-2 bg-blue-700 text-white hover:bg-blue-800",
    //light gray background used in "Cancelar" button
    secondary: "rounded-lg px-4 py-2 bg-gray-100 text-gray-900 hover:bg-gray-200",
    //gradient purple to blue with blue shadow background used in "login" button
    gradient: "rounded-xl px-6 py-3 bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 hover:from-blue-700 hover:to-indigo-700",
};

// component button. recieves props in ButtonProps.
export function Button({
    variant = "primary", //default variant
    icon, //icon prop
    className = "", //extra className prop to allow for additional styling
    children, //text inside the button
    ...props // rest: onClick, type, disable etc.
}: ButtonProps) {
    return (
        <button
         type="button"
        // combine defined classes, visual and extras
        className={`inline-flex items-center justify-center gap-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${buttonStyles[variant]} ${className}`}
        {...props} //passes down all other props to the button element
    >
        {children}
        {icon}

    </button>
    );
}  