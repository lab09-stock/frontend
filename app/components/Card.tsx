import type { HTMLAttributes } from "react"

type CardProps = HTMLAttributes<HTMLDivElement>;

const cardStyles = "rounded-xl bg-white p-6 shadow-sm";

export function Card({
    className = "",
    children, 
    ...props 
}: CardProps) {
    return (
        <div className={`${cardStyles} ${className}`} {...props}>
            {children}
        </div>
    );
}