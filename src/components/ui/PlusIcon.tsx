//icon + used in "Cadastrar Produto" and "Nova Movimentação"
export function PlusIcon({ className = "h-4 w-4" }: {className?: string }) {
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
            <path d="M12 5v14" /> {/* vertical line of the plus */}
            <path d="M5 12h14" /> {/* horizontal line of the plus */}

        </svg>
    )
}