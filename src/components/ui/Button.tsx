import React from "react"

interface ButtonProps {
    href: string,
    ariaLabel: string,
    children: React.ReactNode
    variant?: "primary" | "outline"
}

export default function Button({ href, ariaLabel, variant, children }: ButtonProps) {
    return (
        <a href={href} aria-label={`Aller à la page ${ariaLabel}`}
            className="inline-block self-start px-6 py-3 bg-gold text-black font-semibold rounded-full hover:bg-white/90 transition-colors">
            {children}
        </a>
    )
}
