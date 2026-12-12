//check icon used in "Confirmar movimentação" button
export function CheckIcon({ className = "h-4 w-4" }: {className?: string }) {
    return( 
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <path d="M20 6 9 17l-5-5" />
        </svg>
    )
}