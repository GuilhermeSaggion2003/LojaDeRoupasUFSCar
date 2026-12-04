import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export type StatusTone = 'ok' | 'atencao' | 'erro' | 'neutro'

const TONES: Record<StatusTone, string> = {
  ok: 'bg-ok-fundo text-ok-texto',
  atencao: 'bg-atencao-fundo text-atencao-texto',
  erro: 'bg-erro-fundo text-erro-texto',
  neutro: 'bg-secondary text-secondary-foreground',
}

/**
 * Selo de status em pílula. Use só para o que pede atenção (estoque baixo,
 * esgotado, tipo de transação); o estado normal fica sem selo.
 */
export function StatusBadge({
  tone,
  children,
  className,
}: {
  tone: StatusTone
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex h-6 shrink-0 items-center rounded-full px-2.5 text-xs font-semibold whitespace-nowrap',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
