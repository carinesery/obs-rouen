import React from "react";

interface SectionTitleProps {
    children: React.ReactNode
}

export default function SectionTitle ({children}: SectionTitleProps) {
    return(
        <h2>{children}</h2>
    )
}