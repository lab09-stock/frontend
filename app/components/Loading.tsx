type LoadingProps = {
    text?: string; 
    className?: string; 
}

const containerStyles = "flex flex-col items-center justify-center gap-3"
const spinnerStyles = "h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700";

export function Loading({
    text, 
    className = "",
}: LoadingProps) {
    return (
        <div className={`${containerStyles} ${className}`}>
            {/* Spinner */}
            <div className={spinnerStyles}></div>
            {/* Optional text */}
            {text && <p className="text-sm text-gray-600">{text}</p>}
        </div>
    );
}