import React from "react"

type ButtonVariant = "primary" | "primary-outline" | "neutral-outline" | "cta" | "cta-outline"

interface ButtonProps {
    href: string,
    ariaLabel: string,
    textColor?: string,
    children: React.ReactNode
    variant?: ButtonVariant
}

const variantStyles : Record<ButtonVariant, string> = {
    primary: "bg-gold text-snow hover:bg-gold-dark",
    "primary-outline": "border border-2 border-gold text-gold hover:bg-gold/10",
    "neutral-outline": "border border-2 border-white text-white hover:bg-white/10",
    cta: "bg-pink text-snow hover:bg-pink-dark",
    "cta-outline": "border border-2 border-pink hover:bg-pink/10"
}

export default function Button({ href, ariaLabel, variant, textColor, children }: ButtonProps) {
    return (
        <a href={href} aria-label={`Aller à la page ${ariaLabel}`}
            className={`flex w-max items-center gap-2 px-6 py-3 rounded-full transition-colors ${variantStyles[variant ?? "primary"]} ${textColor}`}>
            {children}
        </a>
    )
}
