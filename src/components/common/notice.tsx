import type { ReactNode } from 'react'
// O ✓ marca o resultado de uma ação concluída. avoid-ai-design-ignore: I3
import { AlertCircle, Check, Info } from 'lucide-react'
import { cn } from '../../lib/utils'

export type NoticeTone = 'success' | 'error' | 'info'

const TONES: Record<NoticeTone, { className: string; icon: typeof Check }> = {
  success: { className: 'bg-ok-fundo text-ok-texto', icon: Check },
  error: { className: 'bg-erro-fundo text-erro-texto', icon: AlertCircle },
  info: { className: 'bg-secondary text-secondary-foreground', icon: Info },
}

/**
 * Aviso em linha (resultado de uma ação, erro de carregamento, informação).
 * Erros usam role="alert"; os demais, role="status".
 */
export function Notice({
  tone,
  children,
  className,
}: {
  tone: NoticeTone
  children: ReactNode
  className?: string
}) {
  const { className: toneClass, icon: Icon } = TONES[tone]
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn('flex items-start gap-2.5 rounded-campo px-4 py-3 text-sm font-medium', toneClass, className)}
    >
      <Icon className="mt-px size-4 shrink-0" aria-hidden="true" />
      <div className="min-w-0 break-words">{children}</div>
    </div>
  )
}
