//arrow pointin right icon 
export function ArrowRightIcon({ className = "h-4 w-4" }:{className?: string }) {
    return (
        <svg 
           viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor" //uses same color as text from button 
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={className}
              aria-hidden="true" //reader will ignore this icon, as it is decorative and not informative
        >
            <path d="M5 12h14" /> {/* horizontal line of the arrow */}
            <path d="m13 6 6 6-6 6" /> {/* arrowhead */}

        </svg>
    );
}