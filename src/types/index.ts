import React from 'react'

export interface Project {
    id: string
    title: string
    description: string
    technologies: string[]
    images?: string[]
    liveUrl?: string
    repoUrl?: string
    demoNote?: string
    featured: boolean
    status: 'En vivo' | 'En desarrollo'
}

export interface ContactForm {
    name: string
    email: string
    message: string
}

interface ButtonBaseProps {
    children: React.ReactNode
    variant?: 'primary' | 'secondary' | 'danger'
    size?: 'sm' | 'md' | 'lg'
}

/** Con `href` o `to` se renderiza como enlace; sin ellos, como botón. */
export type ButtonProps = ButtonBaseProps &
    (
        | { href: string; download?: string; to?: never; onClick?: never; disabled?: never; type?: never }
        | { to: string; href?: never; download?: never; onClick?: never; disabled?: never; type?: never }
        | { href?: never; to?: never; download?: never; onClick?: () => void; disabled?: boolean; type?: 'button' | 'submit' | 'reset' }
    )
