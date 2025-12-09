import { ReactNode } from 'react'
import styles from '@/styles/Badge.module.css'

/**
 * Tipos de variantes disponibles para el Badge
 * - status: Para estados de tickets (open, in_progress, resolved, closed)
 * - priority: Para prioridades (low, medium, high)
 */
type BadgeVariant =
    | 'open'
    | 'in_progress'
    | 'resolved'
    | 'closed'
    | 'low'
    | 'medium'
    | 'high'

interface BadgeProps {
    children: ReactNode
    variant: BadgeVariant
    className?: string
}

/**
 * Componente Badge
 * Muestra etiquetas visuales para estados y prioridades
 * Útil para identificación rápida en listados de tickets
 */
export default function Badge({
    children,
    variant,
    className = '',
}: BadgeProps) {
    const badgeClasses = [
        styles.badge,
        styles[variant],
        className
    ].filter(Boolean).join(' ')

    return (
        <span className={badgeClasses}>
            {children}
        </span>
    )
}

