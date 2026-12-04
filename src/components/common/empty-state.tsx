import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type Props = {
  title: string
  description: ReactNode
  /** Próximo passo sugerido (botão). */
  action?: ReactNode
  tone?: 'neutral' | 'error'
}

/**
 * Estado vazio ou de erro dentro de um painel: diz o que aconteceu e o que
 * fazer, alinhado à esquerda como o restante da tela.
 */
export function EmptyState({ title, description, action, tone = 'neutral' }: Props) {
  return (
    <div
      role={tone === 'error' ? 'alert' : undefined}
      className={cn(
        'flex flex-col items-start gap-4 rounded-painel border bg-card px-6 py-10 sm:px-8',
        tone === 'error' ? 'border-erro/40' : 'border-border',
      )}
    >
      <div className="flex max-w-prose flex-col gap-1.5">
        <p className={cn('text-lg font-bold', tone === 'error' ? 'text-erro-texto' : 'text-foreground')}>
          {title}
        </p>
        <p className="text-sm text-pretty text-muted-foreground md:text-base">{description}</p>
      </div>
      {action}
    </div>
  )
}
